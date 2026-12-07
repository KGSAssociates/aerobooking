/* eslint-disable @typescript-eslint/no-require-imports */
const { test, beforeEach } = require('node:test');
const assert = require('node:assert/strict');
const Stripe = require('stripe');
const model = require('../.payment-test-build/model');
const server = require('../.payment-test-build/server');
const bookings = require('../.payment-test-build/bookings');
const { processWebhook } = require('../.payment-test-build/webhooks');
const { inventoryChange } = require('../.payment-test-build/inventory');
const realStripe = server.stripe;
const input = { hotelId: 'hotel', roomId: 'suite', checkIn: '2099-01-01', checkOut: '2099-01-03', adults: 2, children: 0, rooms: 1, guestName: 'Test Guest', guestEmail: 'guest@example.com', guestPhone: '+1234567890', specialRequests: '' };
const hotel = { name: 'Test Hotel', currency: 'USD', status: 'Active', stripePaymentsEnabled: true, paymentFeeMinor: 500, roomTypes: [{ id: 'suite', name: 'Suite', basePrice: 100, totalRooms: 2, capacity: 2 }] };
let records, session, createCalls, createKeys, auth, serial;
function reference(path) { return { path, async get() { return snapshot(path); } }; }
function snapshot(path) { return { exists: records.has(path), data: () => structuredClone(records.get(path)) }; }
const db = {
  collection(name) { return { doc(id) { return reference(`${name}/${id}`); } }; },
  runTransaction(fn) {
    // Serializable test adapter with atomic rollback and Firestore's read-before-write constraint.
    const result = serial.then(async () => {
      const pending = [];
      const tx = {
        async get(ref) { assert.equal(pending.length, 0, 'Reads must precede writes'); return snapshot(ref.path); },
        set(ref, value, options) { pending.push(() => records.set(ref.path, options?.merge ? { ...records.get(ref.path), ...structuredClone(value) } : structuredClone(value))); },
        update(ref, value) { assert.ok(records.has(ref.path)); pending.push(() => records.set(ref.path, { ...records.get(ref.path), ...structuredClone(value) })); },
        create(ref, value) { assert.ok(!records.has(ref.path)); pending.push(() => records.set(ref.path, structuredClone(value))); },
      };
      const result = await fn(tx);
      pending.forEach(write => write());
      return result;
    });
    serial = result.catch(() => {});
    return result;
  },
};
const api = {
  checkout: { sessions: {
    async retrieve() { return structuredClone(session); },
    async list() { return { data: session ? [structuredClone(session)] : [] }; },
    async create(params, options) {
      createCalls++;
      if (!createKeys.has(options.idempotencyKey)) {
        session = { id: `cs_test_${createKeys.size + 1}`, client_secret: 'test_client_secret', client_reference_id: params.client_reference_id, metadata: params.metadata, amount_total: params.line_items.reduce((n, l) => n + l.price_data.unit_amount * l.quantity, 0), currency: 'usd', payment_status: 'unpaid', status: 'open', livemode: false, created: 1, payment_intent: null };
        createKeys.set(options.idempotencyKey, structuredClone(session));
      }
      return structuredClone(createKeys.get(options.idempotencyKey));
    },
    async expire() { session.status = 'expired'; return session; },
  } },
  paymentIntents: { async retrieve() { return structuredClone(session.payment_intent); }, async cancel() { session.payment_intent.status = 'canceled'; return structuredClone(session.payment_intent); } },
};
beforeEach(() => {
  records = new Map([['leisure_hotels/hotel', structuredClone(hotel)]]);
  serial = Promise.resolve(); session = null; createCalls = 0; createKeys = new Map();
  auth = { async verifyIdToken(token, revoked) { assert.equal(revoked, true); if (token !== 'valid') throw new Error('invalid'); return { uid: 'owner' }; } };
  server.database = () => ({ db, auth }); server.stripe = () => api;
  process.env.STRIPE_SECRET_KEY = 'sk_test_fake'; process.env.STRIPE_PUBLISHABLE_KEY = 'pk_test_fake';
  process.env.STRIPE_CURRENCY = 'usd'; process.env.APP_URL = 'http://localhost:3000';
});
async function setup() {
  const id = await bookings.createBooking(model.parseInput(input), 'owner');
  await bookings.paymentSession(id, 'owner');
  return id;
}
function paid(id) {
  session.status = 'complete'; session.payment_status = 'paid';
  session.payment_intent = { id: 'pi_test', metadata: { bookingId: id, attempt: session.metadata.attempt }, amount: 20500, amount_received: 20500, currency: 'usd', status: 'succeeded', latest_charge: { id: 'ch_test', amount_refunded: 0 } };
}
function event(id, type = 'checkout.session.completed') {
  const object = type === 'charge.refunded' ? { payment_intent: 'pi_test' } : type.startsWith('payment_intent.') ? { id: 'pi_test' } : structuredClone(session);
  return { id, type, livemode: false, created: 1, data: { object } };
}
function booking(id) { return records.get(`stripe_bookings/${id}`); }

test('server quote ignores submitted total and rejects invalid dates, capacity, precision, currency and unreviewed fees', () => {
  assert.equal(model.quote(model.parseInput({ ...input, amount: 1 }), hotel, 'usd').amount, 20500);
  assert.throws(() => model.parseInput({ ...input, checkIn: '2099-02-30' }));
  for (const patch of [{ checkOut: input.checkIn }, { rooms: 3 }, { adults: 3 }, { children: 1 }]) assert.throws(() => model.quote({ ...input, ...patch }, hotel, 'usd'));
  for (const patch of [{ paymentFeeMinor: undefined }, { stripePaymentsEnabled: false }, { currency: 'JPY' }, { roomTypes: [{ ...hotel.roomTypes[0], basePrice: 1.001 }] }]) assert.throws(() => model.quote(input, { ...hotel, ...patch }, 'usd'));
});
test('authentication rejects missing, invalid and revoked tokens', async () => {
  await assert.rejects(server.authenticate(new Request('http://localhost'), auth.verifyIdToken));
  await assert.rejects(server.authenticate(new Request('http://localhost', { headers: { authorization: 'Bearer invalid' } }), auth.verifyIdToken));
  assert.equal((await server.authenticate(new Request('http://localhost', { headers: { authorization: 'Bearer valid' } }), auth.verifyIdToken)).uid, 'owner');
});
test('duplicate booking creation and concurrent payment setup reuse one booking and Stripe idempotency key', async () => {
  const ids = await Promise.all([bookings.createBooking(input, 'owner'), bookings.createBooking(input, 'owner')]);
  assert.equal(ids[0], ids[1]);
  await Promise.all(ids.map(id => bookings.paymentSession(id, 'owner')));
  assert.equal(createKeys.size, 1);
  assert.equal(records.get('stripe_inventory/5:hotel_5:suite_2099-01-01').reserved, 1);
  await assert.rejects(bookings.ownedBooking(ids[0], 'intruder'), { status: 404 });
  await assert.rejects(bookings.paymentSession(ids[0], 'intruder'), { status: 404 });
  await assert.rejects(bookings.cancelPayment(ids[0], 'intruder'), { status: 404 });
});
test('capacity reservations prevent overselling and roll back the entire booking', async () => {
  await bookings.createBooking(input, 'owner');
  await bookings.createBooking(input, 'second');
  await assert.rejects(bookings.createBooking(input, 'third'), { status: 409 });
  assert.equal([...records.keys()].filter(k => k.startsWith('stripe_bookings/')).length, 2);
  assert.equal(records.get('stripe_inventory/5:hotel_5:suite_2099-01-01').reserved, 2);
});
test('completed checkout with unpaid asynchronous payment stays pending; succeeded intent confirms transactionally', async () => {
  const id = await setup(); session.status = 'complete';
  await processWebhook(event('evt_pending'));
  assert.equal(booking(id).status, 'awaiting_payment');
  paid(id);
  await processWebhook(event('evt_success', 'payment_intent.succeeded'));
  assert.equal(booking(id).status, 'confirmed');
  assert.equal(records.get(`stripe_payments/${id}_1`).stripePaymentIntentId, 'pi_test');
  assert.ok(booking(id).paidAt);
});
test('duplicate webhook deliveries are deduplicated, and stale failures cannot reverse success', async () => {
  const id = await setup(); paid(id);
  const success = event('evt_success');
  await Promise.all([processWebhook(success), processWebhook(success)]);
  const timestamp = booking(id).updatedAt;
  await processWebhook(success);
  assert.equal(booking(id).updatedAt, timestamp);
  await processWebhook(event('evt_stale', 'checkout.session.async_payment_failed'));
  assert.equal(booking(id).paymentStatus, 'succeeded');
  assert.equal([...records.keys()].filter(k => k.startsWith('stripe_events/')).length, 2);
});
test('decline remains retryable without a new payment session; 3DS pending never confirms', async () => {
  const id = await setup();
  session.payment_intent = { id: 'pi_test', metadata: { bookingId: id, attempt: '1' }, amount: 20500, amount_received: 0, currency: 'usd', status: 'requires_payment_method', last_payment_error: { code: 'card_declined' }, latest_charge: null };
  await processWebhook(event('evt_declined', 'payment_intent.payment_failed'));
  assert.equal(booking(id).paymentStatus, 'failed');
  await bookings.paymentSession(id, 'owner'); assert.equal(createKeys.size, 1);
  session.payment_intent.status = 'requires_action';
  await processWebhook(event('evt_auth', 'checkout.session.completed'));
  assert.equal(booking(id).status, 'awaiting_payment');
  paid(id); await processWebhook(event('evt_async_success', 'checkout.session.async_payment_succeeded'));
  assert.equal(booking(id).status, 'confirmed');
});
test('cancel expires at Stripe; signed expiry releases inventory once; retry reserves again', async () => {
  const id = await setup(); await bookings.cancelPayment(id, 'owner');
  assert.equal(booking(id).paymentStatus, 'pending');
  await processWebhook(event('evt_expire', 'checkout.session.expired'));
  await processWebhook(event('evt_expire2', 'checkout.session.expired'));
  assert.equal(booking(id).paymentStatus, 'cancelled');
  assert.equal(records.get('stripe_inventory/5:hotel_5:suite_2099-01-01').reserved, 0);
  await bookings.paymentSession(id, 'owner', true);
  assert.equal(booking(id).attempt, 2); assert.equal(createKeys.size, 2);
  assert.equal(records.get('stripe_inventory/5:hotel_5:suite_2099-01-01').reserved, 1);
});
test('natural expiration and canceled intents are supported', async () => {
  const id = await setup(); session.status = 'expired';
  await processWebhook(event('evt_expired', 'checkout.session.expired'));
  assert.equal(booking(id).paymentStatus, 'expired');
  await bookings.paymentSession(id, 'owner', true);
  session.payment_intent = { id: 'pi_test', metadata: { bookingId: id, attempt: '2' }, amount: 20500, amount_received: 0, currency: 'usd', status: 'canceled', latest_charge: null };
  await processWebhook(event('evt_cancelled', 'payment_intent.canceled'));
  assert.equal(booking(id).paymentStatus, 'cancelled');
});
test('partial refund retains confirmation; full refund cancels and old success cannot undo refund', async () => {
  const id = await setup(); paid(id);
  session.payment_intent.latest_charge.amount_refunded = 500;
  await processWebhook(event('evt_partial', 'charge.refunded'));
  assert.equal(booking(id).refundAmount, 500); assert.equal(booking(id).status, 'confirmed');
  session.payment_intent.latest_charge.amount_refunded = 20500;
  await processWebhook(event('evt_full', 'charge.refunded'));
  await processWebhook(event('evt_late_success', 'payment_intent.succeeded'));
  assert.equal(booking(id).paymentStatus, 'refunded'); assert.equal(booking(id).status, 'cancelled');
  assert.equal(records.get('stripe_inventory/5:hotel_5:suite_2099-01-01').reserved, 0);
});
test('amount mismatch and currency mismatch roll back event marker and all status updates', async () => {
  const id = await setup(); paid(id); session.amount_total = 1;
  await assert.rejects(processWebhook(event('evt_invalid')));
  assert.equal(booking(id).paymentStatus, 'pending'); assert.equal(records.has('stripe_events/evt_invalid'), false);
  session.amount_total = 20500; session.currency = 'eur';
  await assert.rejects(processWebhook(event('evt_currency')));
});
test('a completed payment cannot create a retry session or be cancelled', async () => {
  const id = await setup(); paid(id);
  await assert.rejects(bookings.paymentSession(id, 'owner', true), { status: 409 });
  await assert.rejects(bookings.cancelPayment(id, 'owner'), { status: 409 });
  assert.equal(createKeys.size, 1);
});
test('stale idempotency keys fail closed rather than create another session', async () => {
  const id = await bookings.createBooking(input, 'owner');
  booking(id).attemptStartedAt = Date.now() - 25 * 3600000;
  await assert.rejects(bookings.paymentSession(id, 'owner'), { status: 409 });
  assert.equal(createCalls, 0);
});
test('signed raw bytes verify; tampering, wrong secrets and old signatures are rejected', () => {
  const sdk = new Stripe('sk_test_fake'); const secret = 'whsec_test';
  const payload = JSON.stringify({ id: 'evt_test', object: 'event', type: 'checkout.session.completed' });
  const signature = sdk.webhooks.generateTestHeaderString({ payload, secret });
  assert.equal(sdk.webhooks.constructEvent(Buffer.from(payload), signature, secret).id, 'evt_test');
  assert.throws(() => sdk.webhooks.constructEvent(payload + ' ', signature, secret));
  assert.throws(() => sdk.webhooks.constructEvent(payload, signature, 'whsec_wrong'));
  const old = sdk.webhooks.generateTestHeaderString({ payload, secret, timestamp: 1 });
  assert.throws(() => sdk.webhooks.constructEvent(payload, old, secret));
});
test('live keys fail closed by default and mixed key modes are rejected', () => {
  process.env.STRIPE_SECRET_KEY = 'sk_live_fake'; process.env.STRIPE_PUBLISHABLE_KEY = 'pk_live_fake'; delete process.env.STRIPE_ALLOW_LIVE_PAYMENTS;
  assert.throws(() => realStripe(), /disabled/);
  process.env.STRIPE_PUBLISHABLE_KEY = 'pk_test_fake';
  assert.throws(() => realStripe(), /configured/);
});
test('inventory cannot underflow on an inconsistent release', async () => {
  await assert.rejects(db.runTransaction(async tx => { const write = await inventoryChange(tx, input, -1); write(); }));
  assert.equal(records.has('stripe_inventory/5:hotel_5:suite_2099-01-01'), false);
});

test('a failed delayed payment intent is canceled before creating a retry session', async () => {
  const id = await setup();
  session.status = 'complete';
  session.payment_intent = { id: 'pi_test', metadata: { bookingId: id, attempt: '1' }, amount: 20500, amount_received: 0, currency: 'usd', status: 'requires_payment_method', last_payment_error: { code: 'payment_failed' }, latest_charge: null };
  await processWebhook(event('evt_async_failed', 'checkout.session.async_payment_failed'));
  assert.equal(booking(id).paymentStatus, 'failed');
  await bookings.paymentSession(id, 'owner', true);
  assert.equal(booking(id).attempt, 2);
  assert.equal(createKeys.size, 2);
});
test('request readers reject oversized bodies and malformed JSON', async () => {
  await assert.rejects(server.readBody(new Request('http://localhost', { method: 'POST', body: '12345' }), 4), { status: 413 });
  await assert.rejects(server.readJson(new Request('http://localhost', { method: 'POST', body: '{' })), { status: 400 });
});

test('delayed events from an expired prior attempt cannot overwrite the active attempt', async () => {
  const id = await setup(); session.status = 'expired';
  const expired = structuredClone(session);
  await processWebhook(event('evt_old_expiry', 'checkout.session.expired'));
  await bookings.paymentSession(id, 'owner', true);
  const currentSession = structuredClone(session);
  const retrieve = api.checkout.sessions.retrieve;
  api.checkout.sessions.retrieve = async key => structuredClone(key === expired.id ? expired : currentSession);
  try {
    await processWebhook({ id: 'evt_delayed', type: 'checkout.session.expired', livemode: false, created: 1, data: { object: expired } });
    assert.equal(booking(id).attempt, 2);
    assert.equal(booking(id).sessionId, currentSession.id);
    assert.equal(booking(id).paymentStatus, 'pending');
    assert.equal(records.get('stripe_inventory/5:hotel_5:suite_2099-01-01').reserved, 1);
  } finally { api.checkout.sessions.retrieve = retrieve; }
});

test('transient cancellation errors do not leave a blocking cancel flag', async () => {
  const id = await setup(); const expire = api.checkout.sessions.expire;
  api.checkout.sessions.expire = async () => { throw new Error('network unavailable'); };
  try {
    await assert.rejects(bookings.cancelPayment(id, 'owner'));
    assert.equal(booking(id).cancelRequested, false);
    assert.equal(booking(id).paymentStatus, 'pending');
  } finally { api.checkout.sessions.expire = expire; }
});
