# Stripe payments: configuration, rollout, and operations

## Architecture and scope

AeroBooking uses Next.js App Router, Firebase Authentication/Firestore, and Stripe Checkout Sessions with the **Payment Element** (`ui_mode: elements`). Official `stripe`, `@stripe/stripe-js`, and `@stripe/react-stripe-js` SDKs handle payments; Firebase Admin is server-only. Next.js and compatible transitive packages were security-updated. A scoped `@firebase/firestore` override pins `@grpc/grpc-js` 1.14.7 because Firebase pins an older vulnerable 1.x version; remove the override when upstream resolves it. SDK/API versions are locked by `package-lock.json`; configure Stripe's snapshot webhook destination to the API version used by the installed Stripe SDK.

The original hotel booking modal only displayed an alert, and the login page was a placeholder. The modal now creates a server-owned booking and opens `/checkout/[id]`. Login/account creation uses Firebase email/password authentication and returns to the saved booking draft. No existing legacy booking documents are rewritten. Flights have no real supplier/booking API in this repository and are outside this hotel checkout integration.

The server reads `leisure_hotels`, validates dates/room occupancy and prices, calculates integer USD cents, reserves room inventory for each night, and freezes the total on a booking. Client amounts are ignored. Prices, ownership, status, and inventory cannot be written by clients. A deterministic booking ID prevents duplicate identical requests across tabs. One stable idempotency key creates each Checkout Session. Card declines retry within the same session; a replacement session is permitted only after Stripe verifies the previous session is expired, or atomically cancels a failed delayed-payment intent (maximum five attempts). A completed/processing session is never replaced.

The browser never confirms a reservation. The webhook verifies raw bytes and retrieves current Stripe objects rather than trusting potentially stale event payloads. Amount, currency, live/test mode, booking metadata, attempt, session and intent IDs are checked. Event deduplication, payment audit record, inventory release and booking status commit in one Firestore transaction. Success/refund states cannot be downgraded by a delayed event. Partial refunds preserve a confirmed booking; full refunds cancel it and release inventory. Refunds are initiated by authorized Stripe Dashboard operators; there is deliberately no public refund endpoint.

## Environment

Copy `.env.example` to `.env.local`. Configure the existing public Firebase values and enable **Email/Password** authentication. Use an isolated Firebase staging project with a Stripe sandbox.

Required Stripe settings:

- `STRIPE_PUBLISHABLE_KEY`: sandbox `pk_test_…`; returned only to the authenticated booking owner.
- `STRIPE_SECRET_KEY`: matching sandbox `sk_test_…`; server only.
- `STRIPE_WEBHOOK_SECRET`: `whsec_…` from the exact destination/CLI listener.
- `STRIPE_CURRENCY=usd`: the existing catalog is USD. Other currencies are rejected intentionally; do not relabel USD prices as another currency.
- `APP_URL`: `http://localhost:3000` locally, `https://aerobooking.in` for the specified deployment.
- `STRIPE_ALLOW_LIVE_PAYMENTS=false`: live keys fail closed unless a deployment explicitly opts in. **Do not change this for development/testing.** No live transactions were executed during implementation.

Firebase Admin requires `FIREBASE_ADMIN_PROJECT_ID`, `FIREBASE_ADMIN_CLIENT_EMAIL`, and `FIREBASE_ADMIN_PRIVATE_KEY` (escaped newlines supported), or Application Default Credentials/workload identity. Use the same project as the frontend. Restrict service-account access and store credentials in the hosting platform's secret store. Never commit credential files. The SDK is initialized lazily, so builds do not connect to Stripe or Firestore.

## Backward-compatible Firestore migration / rollout order

Firestore is schemaless: no SQL migration or destructive backfill is required. New documents are created lazily. Keep existing collections/data.

1. Export/backup Firestore and rehearse the rule changes in a staging project.
2. **Provision trusted Firebase Auth custom claims** for existing staff (`role: admin` or `role: superadmin`) using a privileged Admin SDK environment. Review staff identities independently; do not automatically trust self-editable profile `role` fields. Preserve other custom claims. Staff must refresh their ID token/sign in again. Existing profile documents can remain unchanged for display.
3. Deploy `firestore.rules` before enabling checkout. Previously public catalog writes are now restricted to staff claims. Existing rules which call `isAdmin()` also use these claims; perform step 2 first to preserve staff access. All new payment collections deny direct client reads/writes and are accessed through the backend.
4. For each reviewed `leisure_hotels` record, set `paymentFeeMinor` to an integer **inclusive total of taxes/service fees per booking** (0 only when all charges are already included). Resolve the existing free-text `taxesServiceCharges` with the hotel; the code cannot infer percentages or per-person charges from prose. If fees depend on dates or occupancy and cannot be represented by this field, leave online payment disabled until a validated pricing adapter exists.
5. Verify `currency: USD`, `status: Active`, valid room `basePrice`, `totalRooms`, `maxAdults`/`capacity` and `maxChildren` (missing child capacity means no children). `totalRooms` must represent inventory allocated to this online channel. Seed `stripe_inventory` counters for already-committed nights if this allocation includes existing reservations. Other sales channels must share inventory or use separate allocations; this repository has no external hotel inventory synchronization.
6. Set `stripePaymentsEnabled: true` only after the above reviews and sandbox acceptance tests. Unreviewed hotels fail closed. This is an explicit additive migration; existing hotel records are not silently enabled.
7. Configure the webhook, deploy the app and run the sandbox test matrix below. Do not enable live payments as part of this task.

Collections:

| Collection | Key | Contents |
| --- | --- | --- |
| `stripe_bookings` | deterministic 40-character hash | Booking reference/owner, guest and stay details, immutable minor-unit price breakdown, booking/payment status, attempt, Checkout Session/Payment Intent/charge IDs, refund amount, safe failure reason, timestamps, inventory hold/cancel flags |
| `stripe_payments` | `{bookingId}_{attempt}` | Webhook-verified payment audit, amount/currency, Stripe IDs, refund/status/failure details, Stripe creation/update time and last event ID |
| `stripe_events` | Stripe event ID | Deduplication marker, event type, booking ID and processing timestamp; no raw card/event payload |
| `stripe_inventory` | `{hotelId.length}:{hotelId}_{roomId.length}:{roomId}_{YYYY-MM-DD}` | Held/confirmed room count for each night |
| `stripe_rate_limits` | Firebase UID | Booking creation counter (10 new bookings/hour/user) |

No composite indexes or automatic TTL policies are required. Retain deduplication/payment records according to your accounting policy; do not delete event IDs while replay is possible. Only Stripe-confirmed expiry/cancellation/full refund releases inventory. Delayed bank payments retain their allocation until resolved.

## API endpoints

All booking endpoints require `Authorization: Bearer <Firebase ID token>`, validate ownership, and return `Cache-Control: no-store`. Revoked tokens are rejected. No cookies authorize payment mutations.

| Endpoint | Purpose |
| --- | --- |
| `POST /api/bookings` | Validate hotel/room/stay/contact details, calculate price and reserve inventory; return stable booking ID |
| `GET /api/bookings/[id]` | Read verified booking/payment status and summary for the owner |
| `POST /api/bookings/[id]/payment` | Resume/create one Checkout Session; body `{}` or `{ "retry": true }` after expiration or terminal delayed-payment failure |
| `DELETE /api/bookings/[id]/payment` | Expire an unpaid Stripe session; final state comes from the signed webhook |
| `POST /api/stripe/webhook` | Raw-body Stripe signature verification and transactional reconciliation; no Firebase authentication |

Create a Stripe **snapshot** webhook destination at:

`https://aerobooking.in/api/stripe/webhook`

Subscribe to:

- `payment_intent.succeeded`
- `payment_intent.payment_failed`
- `payment_intent.canceled`
- `payment_intent.processing` (additional pending-state update)
- `checkout.session.completed`
- `checkout.session.expired`
- `checkout.session.async_payment_succeeded`
- `checkout.session.async_payment_failed`
- `charge.refunded`

For local sandbox testing:

```sh
stripe listen --forward-to localhost:3000/api/stripe/webhook
npm run dev
```

Copy the CLI listener's signing secret into the local environment. A deployed destination has a different secret. Configure desired payment methods in the sandbox Dashboard; the Payment Element displays supported methods dynamically. Register payment domains for methods that require them. Use HTTPS for deployed payment pages. If adding a CSP, follow Stripe's published frame/script/connect requirements; do not block Stripe's hosted iframes.

## Tests and acceptance checklist

```sh
npm ci
npm test
npx tsc --noEmit
npm run lint
npm run build
```

`npm test` uses Node's built-in test runner, the real Stripe signature verifier, and isolated in-memory Stripe/Firestore adapters with atomic rollback/read-before-write checks. It performs no network requests or transactions. It tests price tampering, invalid dates/occupancy/currency, ownership, duplicate/concurrent creation, inventory capacity, pending/3DS states, success/failure, cancellation/expiry/retry, partial/full refunds, duplicate/out-of-order events, invalid signatures, amount mismatch, and live-mode safeguards. These tests do **not** replace the Firebase Emulator Suite and real Stripe sandbox/browser acceptance checks.

Before deployment, run the following against a sandbox-enabled hotel and staging Firebase project:

| Scenario | Test | Expected |
| --- | --- | --- |
| Success | `4242 4242 4242 4242`, future expiry, any CVC | One charge and webhook-confirmed booking |
| Decline | `4000 0000 0000 0002` | Helpful error; same booking/session can retry |
| 3D Secure | `4000 0025 0000 3155` | Authentication challenge; pending until signed success |
| Abandoned authentication | Cancel challenge | No booking confirmation; retry possible |
| Cancellation | Cancel payment button | Session expires; signed webhook cancels and releases hold |
| Expiry | Expire test session via Dashboard/CLI | Expired status; retry creates a new attempt only |
| Delayed method | Enable suitable sandbox payment method | Completed but unpaid session stays pending; async success/failure updates correctly |
| Refund | Partial/full test refund in Stripe Dashboard | Cumulative refund amount; full refund cancels, no double release |
| Replay | `stripe events resend evt_… --webhook-endpoint=we_…` | No duplicate booking/status/inventory side effect |
| Reordering | Replay failure/expiry after success/refund | Paid/refunded state remains intact |
| Isolation | Second user requests booking API; direct Firestore writes | 404/permission denied; no session secret exposed |
| Accessibility/mobile | Keyboard, screen reader, 375px and desktop, light/dark | Visible focus, readable errors, responsive summary/payment layout |

Use actual events attached to sessions created by this app. Generic `stripe trigger` fixtures do not contain its booking metadata and will be ignored. Never use live card details or live keys for these checks.

## Operations / recovery

Monitor webhook non-2xx responses, Stripe failed deliveries, stale pending bookings, and inventory holds. Error logs contain only the error class, not credentials, guest details or Stripe error payloads. Resend failed real events from Stripe Workbench after resolving outages; deduplication makes replay safe.

Sessions expire after one hour. Creation recovery reuses its idempotency key for at most 20 minutes, then fails closed to avoid Stripe's 24-hour idempotency retention boundary. If session creation succeeded but the database link was interrupted, its signed expiration/success webhook can still attach it via metadata. If no Stripe session was created, a stranded booking may hold inventory: a privileged operator must search Stripe by booking metadata, establish that no active/paid session exists, and transactionally cancel/release the orphan. Never simply delete a pending booking or decrement counters without reconciliation. If an obsolete attempt unexpectedly shows paid, processing fails for manual reconciliation rather than concealing a duplicate payment.

Retries preserve the original price only while the hotel configuration and amount still match; changed prices, exhausted retries, orphan creation timeouts, or dates in the past require support review. There is no supplier ticketing, hotel email delivery, dispute automation or external-channel inventory synchronization in this repository. Configure these operational dependencies separately before promising those services.

## References

- [Stripe Payment Element](https://docs.stripe.com/payments/payment-element)
- [Custom checkout with Checkout Sessions](https://docs.stripe.com/payments/quickstart)
- [Webhook signatures and delivery behavior](https://docs.stripe.com/webhooks)
- [Idempotent requests](https://docs.stripe.com/api/idempotent_requests)
- [Stripe sandbox test cards](https://docs.stripe.com/testing)

## Implementation verification

- Automated payment suite: **20/20 passing**, using isolated adapters and the real Stripe signature verifier.
- Production build (Next.js 16.5.0, including TypeScript): **passed**.
- ESLint for all changed application/payment/test files: **passed**.
- Full repository ESLint: **24 errors, 11 warnings** remain in unrelated existing code; the updated ESLint version also detects existing React hook issues.
- Dependency audit after security updates: **0 vulnerabilities reported**.
- Stripe sandbox transactions/3DS, live webhook delivery, Firestore emulator/rules tests, and visual browser QA: **not executed**. Local Stripe/Firebase Admin credentials and the in-app browser execution tool were unavailable. Complete the acceptance checklist before production rollout.
- No live transactions, deployment, rule publication, or remote database migrations were performed.
