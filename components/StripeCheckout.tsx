'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { loadStripe } from '@stripe/stripe-js';
import { CheckoutElementsProvider, PaymentElement, useCheckoutElements } from '@stripe/react-stripe-js/checkout';
import type { Booking } from '@/lib/payments/model';
import { paymentRequest } from '@/lib/payments/client';
import { auth } from '@/lib/firebase';

type SessionResponse = { booking: Booking; clientSecret: string | null; publishableKey: string };
const money = (amount: number, currency: string) => new Intl.NumberFormat('en-US', { style: 'currency', currency, currencyDisplay: 'code' }).format(amount / 100);
const messages = {
  pending: ['Your journey starts here', 'Review your stay and complete your secure payment.'],
  succeeded: ['Your booking is confirmed', 'Payment verified. Keep your booking reference for your stay.'],
  failed: ['Let’s try that again', 'Your booking details are saved. Check your payment details or choose another method.'],
  cancelled: ['Payment cancelled', 'Your booking has not been confirmed. You can return to payment when you are ready.'],
  expired: ['Your payment session expired', 'Your booking details are saved. Start a new payment session to continue.'],
  refunded: ['Payment refunded', 'Your payment has been fully refunded and this booking is cancelled. Your bank determines when the credit appears.'],
};

function PaymentForm({ booking, onProcessing, busy, setBusy }: { booking: Booking; onProcessing: () => void; busy: boolean; setBusy: (v: boolean) => void }) {
  const result = useCheckoutElements();
  const lock = useRef(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (lock.current || busy || result.type !== 'success' || !ready) return;
    lock.current = true;
    setBusy(true);
    setError('');
    try {
      const confirmation = await result.checkout.confirm({ redirect: 'if_required' });
      if (confirmation.type === 'error') setError(confirmation.error.message || 'Please check your payment details.');
      else onProcessing(); // A frontend response only starts verification, never confirms a booking.
    } catch { setError('Unable to submit payment. Please check your connection and retry.'); }
    finally { lock.current = false; setBusy(false); }
  }
  if (result.type === 'error') return <p role="alert">Payment form unavailable. Refresh this page to retry.</p>;
  return <form onSubmit={submit} className="space-y-6" aria-busy={busy}>
    <div>
      <h2 className="text-xl font-semibold mb-2">Payment details</h2>
      <p className="text-sm opacity-70 mb-6">Choose your preferred payment method below.</p>
      {!ready && <p role="status" className="py-4">Loading secure payment methods…</p>}
      <PaymentElement options={{ layout: 'accordion' }} onReady={() => setReady(true)} onLoadError={() => setError('Payment methods could not load. Check your connection and refresh.')} />
    </div>
    {error && <p role="alert" className="rounded-xl border border-red-300 p-4 text-sm">{error}</p>}
    <button disabled={busy || !ready || result.type !== 'success'} className="payment-primary w-full" type="submit">
      {busy ? 'Processing securely…' : `Pay Securely · ${money(booking.amount, booking.currency)}`}
    </button>
    <p className="text-xs text-center opacity-70">Secure payment powered by Stripe. Card details are encrypted and handled by Stripe.</p>
    <p className="text-xs text-center opacity-70">By paying, you agree to our <Link className="underline" href="/terms">terms</Link> and <Link className="underline" href="/policy">privacy policy</Link>.</p>
  </form>;
}

export default function StripeCheckout({ bookingId }: { bookingId: string }) {
  const [booking, setBooking] = useState<Booking | null>(null);
  const [session, setSession] = useState<SessionResponse | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [dark, setDark] = useState(false);
  const [slow, setSlow] = useState(false);
  const actionLock = useRef(false);
  const publishableKey = session?.publishableKey;
  const stripePromise = useMemo(() => publishableKey ? loadStripe(publishableKey) : null, [publishableKey]);
  const options = useMemo(() => ({
    clientSecret: session?.clientSecret || '',
    elementsOptions: { appearance: {
      theme: dark ? 'night' as const : 'stripe' as const,
      variables: { colorPrimary: '#b38b20', colorBackground: dark ? '#171722' : '#ffffff', colorText: dark ? '#ededed' : '#1a1a2e', colorDanger: dark ? '#fca5a5' : '#b91c1c', fontFamily: 'Inter, Arial, sans-serif', borderRadius: '12px', spacingUnit: '4px' },
      rules: { '.Input': { boxShadow: 'none', border: `1px solid ${dark ? '#454550' : '#d1d5db'}` }, '.Input:focus': { borderColor: '#b38b20', boxShadow: '0 0 0 1px #b38b20' }, '.Label': { fontWeight: '500' } },
    } },
  }), [session?.clientSecret, dark]);

  const refresh = useCallback(async () => {
    const data = await paymentRequest<{ booking: Booking }>(`/api/bookings/${bookingId}`);
    setBooking(data.booking);
    return data.booking;
  }, [bookingId]);
  const load = useCallback(async (retry = false) => {
    if (actionLock.current) return;
    actionLock.current = true;
    setLoading(true); setError(''); setSlow(false);
    try {
      const current = await refresh();
      if (retry || ['pending', 'failed'].includes(current.paymentStatus)) {
        const data = await paymentRequest<SessionResponse>(`/api/bookings/${bookingId}/payment`, { method: 'POST', body: JSON.stringify({ retry }) });
        setSession(data); setBooking(data.booking);
        setProcessing(!data.clientSecret);
      } else { setSession(null); setProcessing(false); }
    } catch (e) { setError(e instanceof Error ? e.message : 'Unable to load your booking.'); }
    finally { setLoading(false); actionLock.current = false; }
  }, [bookingId, refresh]);
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => setDark(media.matches);
    let active = true;
    media.addEventListener('change', update);
    void auth.authStateReady().then(() => { if (active) { update(); void load(); } });
    return () => { active = false; media.removeEventListener('change', update); };
  }, [load]);
  const pollingStatus = booking?.paymentStatus;
  const pollingAttempt = booking?.attempt;
  useEffect(() => {
    if (!pollingStatus || !['pending', 'failed'].includes(pollingStatus)) return;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    const start = Date.now();
    async function poll() {
      if (stopped) return;
      try { await refresh(); } catch { /* Keep the last verified state; manual refresh remains available. */ }
      if (Date.now() - start > 120000) { setSlow(true); return; }
      if (!stopped) timer = setTimeout(poll, 3000);
    }
    timer = setTimeout(poll, 3000);
    return () => { stopped = true; clearTimeout(timer); };
  }, [pollingStatus, pollingAttempt, processing, refresh]);
  async function cancel() {
    if (actionLock.current || busy) return;
    actionLock.current = true; setBusy(true); setError('');
    try {
      await paymentRequest(`/api/bookings/${bookingId}/payment`, { method: 'DELETE' });
      setSession(null); setProcessing(true); await refresh();
    } catch (e) { setError(e instanceof Error ? e.message : 'Unable to cancel.'); }
    finally { actionLock.current = false; setBusy(false); }
  }
  const status = booking?.paymentStatus || 'pending';
  const isProcessing = processing && status === 'pending';
  const copy = isProcessing ? ['Verifying your payment', 'We are waiting for secure confirmation. Please do not make another payment. You can safely return to this page later.'] : messages[status];
  return <div className="payment-page min-h-[75vh] px-4 py-10 sm:py-14">
    <div className="max-w-6xl mx-auto">
      <Link href="/hotels" className="text-sm underline underline-offset-4">← Explore hotels</Link>
      <p className="mt-8 text-xs uppercase tracking-[0.2em] text-luxury-gold font-semibold">AeroBooking · Secure checkout</p>
      <div aria-live="polite" className="mt-3 mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl">{copy[0]}</h1>
        <p className="opacity-70 mt-3 max-w-2xl">{copy[1]}</p>
      </div>
      {error && <div role="alert" className="payment-card p-5 mb-6 border-red-300"><p>{error}</p>
        <div className="mt-3 flex flex-wrap gap-5"><button className="underline" onClick={() => void load()}>Try again</button><Link className="underline" href={`/login?returnTo=${encodeURIComponent(`/checkout/${bookingId}`)}`}>Sign in</Link></div>
      </div>}
      {loading && <p role="status" className="mb-6">Preparing your secure checkout…</p>}
      {booking && <div className="grid lg:grid-cols-[1.2fr_1fr] gap-6 lg:gap-10 items-start">
        <section className="payment-card p-6 sm:p-8" aria-label="Payment">
          {!loading && session?.clientSecret && stripePromise && !isProcessing && ['pending', 'failed'].includes(status) ? <>
            <CheckoutElementsProvider key={session.clientSecret} stripe={stripePromise} options={options}>
              <PaymentForm booking={booking} onProcessing={() => { setProcessing(true); void refresh().catch(() => setError('Unable to refresh status. Please check again shortly.')); }} busy={busy} setBusy={setBusy} />
            </CheckoutElementsProvider>
            <button disabled={busy} onClick={() => void cancel()} className="mt-5 text-sm underline disabled:opacity-50">Cancel payment</button>
          </> : <div className="space-y-5" role="status">
            <h2 className="text-xl font-semibold">{status === 'succeeded' ? 'Thank you for choosing AeroBooking' : isProcessing ? 'Secure verification in progress' : 'Payment status'}</h2>
            <p>Booking reference <strong className="block tracking-wider mt-1">{booking.reference}</strong></p>
            {status === 'succeeded' && <p>Your stay at {booking.hotelName} is confirmed for {booking.checkIn} to {booking.checkOut}.</p>}
            {(['expired', 'cancelled'].includes(status) || (status === 'failed' && !session?.clientSecret)) && <button disabled={loading || busy} className="payment-primary w-full" onClick={() => void load(true)}>Return to secure payment</button>}
            {slow && <p className="text-sm">Confirmation is taking longer than usual. Keep this reference and check again shortly, or <Link href="/contact" className="underline">contact us</Link>.</p>}
            {isProcessing && <button className="underline" onClick={() => { void refresh().catch(() => setError('Unable to refresh. Please retry.')); }}>Check payment status</button>}
          </div>}
        </section>
        <aside className="payment-card p-6 sm:p-8" aria-label="Booking summary">
          <h2 className="text-xl font-semibold mb-5">Your stay</h2>
          <h3 className="font-serif text-2xl">{booking.hotelName}</h3>
          <p className="opacity-70 mt-1">{booking.roomName}</p>
          <dl className="payment-details mt-6 space-y-3 text-sm">
            <div><dt>Booking reference</dt><dd className="font-medium break-all">{booking.reference}</dd></div>
            <div><dt>Check-in</dt><dd>{booking.checkIn}</dd></div><div><dt>Check-out</dt><dd>{booking.checkOut}</dd></div>
            <div><dt>Guests</dt><dd>{booking.adults} adults{booking.children > 0 ? `, ${booking.children} children` : ''}</dd></div>
            <div><dt>Stay</dt><dd>{booking.nights} nights · {booking.rooms} rooms</dd></div>
          </dl>
          <div className="payment-divider my-6" />
          <h3 className="font-semibold">Lead guest</h3><p className="mt-2">{booking.guestName}</p><p className="text-sm opacity-70 break-all">{booking.guestEmail}</p><p className="text-sm opacity-70">{booking.guestPhone}</p>
          {booking.specialRequests && <p className="text-sm mt-3 whitespace-pre-wrap">Request: {booking.specialRequests}</p>}
          <div className="payment-divider my-6" />
          <dl className="payment-details text-sm space-y-3">
            <div><dt>{money(booking.unitAmount, booking.currency)} × {booking.nights} nights × {booking.rooms} rooms</dt><dd>{money(booking.subtotal, booking.currency)}</dd></div>
            <div><dt>Taxes and service fees</dt><dd>{booking.fees ? money(booking.fees, booking.currency) : 'Included'}</dd></div>
            <div className="text-lg font-semibold pt-3"><dt>Total</dt><dd>{money(booking.amount, booking.currency)}</dd></div>
            {booking.refundAmount > 0 && <div><dt>Refunded</dt><dd>{money(booking.refundAmount, booking.currency)}</dd></div>}
          </dl>
          <p className="text-xs opacity-60 mt-5">Prices verified by AeroBooking. No additional payment fees.</p>
        </aside>
      </div>}
    </div>
  </div>;
}
