import 'server-only';
import Stripe from 'stripe';
import { Booking, PaymentStatus, nextPaymentStatus } from './model';
import { bookingRef } from './bookings';
import { database, stripe } from './server';
import { inventoryChange } from './inventory';

export const supportedEvents = new Set([
  'payment_intent.succeeded', 'payment_intent.payment_failed', 'payment_intent.canceled',
  'payment_intent.processing', 'checkout.session.completed', 'checkout.session.expired',
  'checkout.session.async_payment_succeeded', 'checkout.session.async_payment_failed', 'charge.refunded',
]);
const objectId = (value: string | { id: string } | null) => typeof value === 'string' ? value : value?.id;

export async function processWebhook(event: Stripe.Event) {
  if (!supportedEvents.has(event.type)) return;
  const api = stripe();
  if (event.livemode !== process.env.STRIPE_SECRET_KEY?.startsWith('sk_live_')) throw new Error('Webhook mode mismatch');
  let sessionId: string | undefined;
  let bookingId: string | undefined;
  if (event.type.startsWith('checkout.session.')) {
    const session = event.data.object as Stripe.Checkout.Session;
    sessionId = session.id;
    bookingId = session.metadata?.bookingId;
  } else {
    let intentId: string | undefined;
    if (event.type === 'charge.refunded') intentId = objectId((event.data.object as Stripe.Charge).payment_intent);
    else intentId = (event.data.object as Stripe.PaymentIntent).id;
    if (!intentId) return;
    const intent = await api.paymentIntents.retrieve(intentId);
    bookingId = intent.metadata.bookingId;
    if (!bookingId) return; // Other Stripe integrations on the same account.
    const sessions = await api.checkout.sessions.list({ payment_intent: intentId, limit: 1 });
    sessionId = sessions.data[0]?.id;
    if (!sessionId) throw new Error('Booking Checkout Session not available yet');
  }
  if (!bookingId || !sessionId) return;
  const ref = bookingRef(bookingId);
  const { db } = database();
  const eventRef = db.collection('stripe_events').doc(event.id);
  await db.runTransaction(async tx => {
    const [eventDoc, bookingDoc] = await Promise.all([tx.get(eventRef), tx.get(ref)]);
    if (eventDoc.exists) return;
    if (!bookingDoc.exists) throw new Error('Booking not available yet');
    const booking = bookingDoc.data() as Booking;
    // Retrieve inside each transaction attempt: delayed or reordered event payloads never drive state.
    const session = await api.checkout.sessions.retrieve(sessionId!, { expand: ['payment_intent.latest_charge'] });
    if (session.metadata?.bookingId !== booking.id || session.client_reference_id !== booking.id ||
      session.amount_total !== booking.amount || session.currency !== booking.currency || session.livemode !== event.livemode) {
      throw new Error('Payment does not match booking');
    }
    const attempt = Number(session.metadata.attempt);
    if (!Number.isInteger(attempt) || attempt < 1 || attempt > booking.attempt) throw new Error('Invalid payment attempt');
    if (attempt === booking.attempt && booking.sessionId && booking.sessionId !== session.id) throw new Error('Session does not match booking');
    const intent = typeof session.payment_intent === 'object' ? session.payment_intent : null;
    if (intent && (intent.metadata.bookingId !== booking.id || intent.metadata.attempt !== String(attempt) || intent.amount !== booking.amount || intent.currency !== booking.currency)) throw new Error('Payment intent does not match booking');
    const charge = intent && typeof intent.latest_charge === 'object' ? intent.latest_charge : null;
    const now = Date.now();
    let incoming: PaymentStatus = 'pending';
    if (session.status === 'expired') incoming = attempt === booking.attempt && booking.cancelRequested ? 'cancelled' : 'expired';
    if (intent?.status === 'canceled') incoming = 'cancelled';
    if (intent?.status === 'requires_payment_method' && intent.last_payment_error) incoming = 'failed';
    if (session.payment_status === 'paid' && intent?.status === 'succeeded' && intent.amount_received === booking.amount) incoming = 'succeeded';
    const refundAmount = Math.max(attempt === booking.attempt ? booking.refundAmount : 0, charge?.amount_refunded ?? 0);
    const status = nextPaymentStatus(attempt === booking.attempt ? booking.paymentStatus : 'pending', incoming, refundAmount, booking.amount);
    const failureReason = status === 'failed' ? 'Your payment was declined. Please check your details or try another payment method.' : null;
    const payment = {
      bookingId: booking.id, bookingReference: booking.reference, attempt,
      stripeCheckoutSessionId: session.id, stripePaymentIntentId: intent?.id ?? null,
      transactionReference: charge?.id ?? null, amount: booking.amount, currency: booking.currency,
      paymentStatus: status, refundAmount, failureReason, updatedAt: now, lastEventId: event.id,
      stripeCreatedAt: session.created * 1000,
    };
    const release = attempt === booking.attempt && booking.inventoryHeld && ['cancelled', 'expired', 'refunded'].includes(status);
    const releaseInventory = release ? await inventoryChange(tx, booking, -booking.rooms) : null;
    releaseInventory?.();
    tx.set(db.collection('stripe_payments').doc(`${booking.id}_${attempt}`), payment, { merge: true });
    if (attempt === booking.attempt) {
      tx.update(ref, {
        inventoryHeld: release ? false : booking.inventoryHeld,
        sessionId: session.id, paymentIntentId: intent?.id ?? booking.paymentIntentId,
        transactionReference: charge?.id ?? booking.transactionReference,
        paymentStatus: status, refundAmount, failureReason, updatedAt: now,
        status: status === 'succeeded' ? 'confirmed' : ['refunded', 'cancelled', 'expired'].includes(status) ? 'cancelled' : 'awaiting_payment',
        paidAt: booking.paidAt ?? (status === 'succeeded' || status === 'refunded' ? now : null),
        refundedAt: refundAmount > 0 ? (booking.refundedAt ?? now) : booking.refundedAt,
        failedAt: status === 'failed' ? now : booking.failedAt,
        expiredAt: status === 'expired' ? (booking.expiredAt ?? now) : booking.expiredAt,
        cancelledAt: status === 'cancelled' ? (booking.cancelledAt ?? now) : booking.cancelledAt,
      });
    } else if (status === 'succeeded' || status === 'refunded') {
      // An expired Session cannot subsequently charge; flag rather than silently accepting conflicting payments.
      throw new Error('Unexpected paid obsolete attempt; manual reconciliation required');
    }
    tx.create(eventRef, { type: event.type, bookingId: booking.id, created: event.created, processedAt: now });
  });
}
