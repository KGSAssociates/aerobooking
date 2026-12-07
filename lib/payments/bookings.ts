import 'server-only';
import type Stripe from 'stripe';
import { createHash } from 'node:crypto';
import { Booking, BookingInput, HotelPrice, PaymentError, quote } from './model';
import { database, stripe, appOrigin } from './server';
import { inventoryChange } from './inventory';

export const bookingCollection = 'stripe_bookings';
export function bookingRef(id: string) {
  if (!/^[a-f0-9]{40}$/.test(id)) throw new PaymentError('Booking not found.', 404);
  return database().db.collection(bookingCollection).doc(id);
}
export async function ownedBooking(id: string, uid: string) {
  const snap = await bookingRef(id).get();
  const booking = snap.data() as Booking | undefined;
  if (!booking || booking.userId !== uid) throw new PaymentError('Booking not found.', 404);
  return booking;
}
export async function createBooking(input: BookingInput, uid: string) {
  // Stable across network retries and browser tabs; guest data never leaves our database in metadata.
  const id = createHash('sha256').update(JSON.stringify([uid, input])).digest('hex').slice(0, 40);
  const ref = bookingRef(id);
  const { db } = database();
  await db.runTransaction(async tx => {
    const existing = await tx.get(ref);
    if (existing.exists) return;
    const hotel = await tx.get(db.collection('leisure_hotels').doc(input.hotelId));
    if (!hotel.exists) throw new PaymentError('Hotel not found.', 404);
    const now = Date.now();
    const pricing = quote(input, hotel.data() as HotelPrice, (process.env.STRIPE_CURRENCY || 'usd').toLowerCase(), now);
    const limitRef = db.collection('stripe_rate_limits').doc(uid);
    const limit = (await tx.get(limitRef)).data();
    const count = limit && now - limit.startedAt < 3600000 ? limit.count : 0;
    if (count >= 10) throw new PaymentError('Too many new bookings. Please try again later.', 429);
    const capacity = (hotel.data() as HotelPrice).roomTypes.find(r => r.id === input.roomId)!.totalRooms;
    const reserve = await inventoryChange(tx, input, input.rooms, capacity);
    const booking: Booking = {
      ...input, ...pricing, id, reference: `AB-${id.slice(0, 12).toUpperCase()}`, userId: uid,
      status: 'awaiting_payment', paymentStatus: 'pending', attempt: 1, attemptStartedAt: now,
      sessionId: null, paymentIntentId: null, transactionReference: null, refundAmount: 0,
      failureReason: null, createdAt: now, updatedAt: now, paidAt: null, refundedAt: null,
      cancelledAt: null, expiredAt: null, failedAt: null, cancelRequested: false, inventoryHeld: true,
    };
    reserve();
    tx.create(ref, booking);
    tx.set(limitRef, { count: count + 1, startedAt: count ? limit!.startedAt : now });
  });
  return id;
}

export async function paymentSession(id: string, uid: string, retry = false) {
  const api = stripe();
  const ref = bookingRef(id);
  let booking = await ownedBooking(id, uid);
  if (retry) {
    // Only a definitively unpayable previous attempt can be replaced.
    if (!booking.sessionId) throw new PaymentError('Please resume this payment first.', 409);
    const oldSession = await api.checkout.sessions.retrieve(booking.sessionId, { expand: ['payment_intent'] });
    let retryable = oldSession.status === 'expired';
    // Failed delayed methods leave a completed Session that cannot be reopened.
    // Cancel its failed intent atomically before allowing any replacement charge.
    const oldIntent = typeof oldSession.payment_intent === 'object' ? oldSession.payment_intent : null;
    if (oldSession.status === 'complete' && oldSession.payment_status === 'unpaid' && oldIntent) {
      if (oldIntent.status === 'requires_payment_method' && oldIntent.last_payment_error) {
        const cancelled = await api.paymentIntents.cancel(oldIntent.id, {}, { idempotencyKey: `booking:${id}:failed-intent:${booking.attempt}` });
        retryable = cancelled.status === 'canceled';
      } else retryable = oldIntent.status === 'canceled';
    }
    if (!retryable) throw new PaymentError('This payment can still be completed or is processing.', 409);
    await database().db.runTransaction(async tx => {
      const current = (await tx.get(ref)).data() as Booking;
      if (current.attempt !== booking.attempt) return; // Concurrent retry already won.
      if (['succeeded', 'refunded'].includes(current.paymentStatus)) throw new PaymentError('This booking has already been paid.', 409);
      if (current.attempt >= 5) throw new PaymentError('Please contact support to retry this booking.', 409);
      const hotel = (await tx.get(database().db.collection('leisure_hotels').doc(current.hotelId))).data() as HotelPrice;
      const pricing = quote(current, hotel, current.currency);
      if (pricing.amount !== current.amount) throw new PaymentError('The hotel price has changed. Please contact support before retrying.', 409);
      const reserve = current.inventoryHeld ? null : await inventoryChange(tx, current, current.rooms, hotel.roomTypes.find(r => r.id === current.roomId)!.totalRooms);
      reserve?.();
      tx.update(ref, { inventoryHeld: true, attempt: current.attempt + 1, attemptStartedAt: Date.now(), sessionId: null,
        paymentIntentId: null, paymentStatus: 'pending', status: 'awaiting_payment', cancelRequested: false, failureReason: null, updatedAt: Date.now() });
    });
    booking = await ownedBooking(id, uid);
  }
  if (['succeeded', 'refunded'].includes(booking.paymentStatus) || booking.cancelRequested) return { booking, clientSecret: null };
  let session: Stripe.Checkout.Session;
  if (booking.sessionId) {
    session = await api.checkout.sessions.retrieve(booking.sessionId);
  } else {
    // Fail closed beyond the creation window; never reuse a pruned Stripe idempotency key.
    if (Date.now() - booking.attemptStartedAt > 20 * 60000) throw new PaymentError('Payment setup timed out. Please contact support with your booking reference.', 409);
    const metadata = { bookingId: id, attempt: String(booking.attempt) };
    session = await api.checkout.sessions.create({
      ui_mode: 'elements', mode: 'payment', client_reference_id: id, metadata,
      customer_email: booking.guestEmail,
      payment_intent_data: { metadata },
      return_url: `${appOrigin()}/checkout/${id}?returned=1`,
      expires_at: Math.floor(booking.attemptStartedAt / 1000) + 3600,
      line_items: [
        { price_data: { currency: booking.currency, unit_amount: booking.unitAmount, product_data: { name: `${booking.hotelName} · ${booking.roomName}` } }, quantity: booking.nights * booking.rooms },
        ...(booking.fees ? [{ price_data: { currency: booking.currency, unit_amount: booking.fees, product_data: { name: 'Taxes and service fees' } }, quantity: 1 }] : []),
      ],
    }, { idempotencyKey: `booking:${id}:session:${booking.attempt}` });
    await database().db.runTransaction(async tx => {
      const current = (await tx.get(ref)).data() as Booking;
      if (current.attempt !== booking.attempt || (current.sessionId && current.sessionId !== session.id)) throw new PaymentError('Payment session changed. Please refresh.', 409);
      tx.update(ref, { sessionId: session.id, updatedAt: Date.now() });
    });
  }
  booking = await ownedBooking(id, uid);
  return { booking, clientSecret: session.status === 'open' && !booking.cancelRequested ? session.client_secret : null };
}
export async function cancelPayment(id: string, uid: string) {
  const booking = await ownedBooking(id, uid);
  if (!booking.sessionId) throw new PaymentError('Resume payment before cancelling.', 409);
  const api = stripe();
  // Expire at Stripe first. This atomically races confirmation; we never mark an already-paid booking cancelled.
  const session = await api.checkout.sessions.retrieve(booking.sessionId);
  if (session.status === 'complete') throw new PaymentError('Payment is processing or completed and cannot be cancelled here.', 409);
  await database().db.runTransaction(async tx => {
    const current = (await tx.get(bookingRef(id))).data() as Booking;
    if (current.attempt !== booking.attempt || ['succeeded', 'refunded'].includes(current.paymentStatus)) throw new PaymentError('Payment changed. Please refresh.', 409);
    tx.update(bookingRef(id), { cancelRequested: true });
  });
  try {
    if (session.status === 'open') await api.checkout.sessions.expire(session.id, {}, { idempotencyKey: `booking:${id}:cancel:${booking.attempt}` });
  } catch (error) {
    // A failed cancellation must not strand the customer behind a local cancel flag.
    await database().db.runTransaction(async tx => {
      const current = (await tx.get(bookingRef(id))).data() as Booking;
      if (current.attempt === booking.attempt && ['pending', 'failed'].includes(current.paymentStatus)) tx.update(bookingRef(id), { cancelRequested: false });
    });
    throw error;
  }
  // The signed expiration webhook is the only writer of terminal payment/booking status.
}
