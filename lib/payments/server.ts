import 'server-only';
import { applicationDefault, cert, getApps, initializeApp } from 'firebase-admin/app';
import { getAuth, type DecodedIdToken } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import Stripe from 'stripe';
import { PaymentError } from './model';

export function database() {
  const app = getApps().find(a => a.name === 'payments') ?? initializeApp({
    credential: process.env.FIREBASE_ADMIN_PRIVATE_KEY ? cert({
      projectId: process.env.FIREBASE_ADMIN_PROJECT_ID,
      clientEmail: process.env.FIREBASE_ADMIN_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_ADMIN_PRIVATE_KEY.replace(/\\n/g, '\n'),
    }) : applicationDefault(),
    projectId: process.env.FIREBASE_ADMIN_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  }, 'payments');
  return { db: getFirestore(app), auth: getAuth(app) };
}
let sdk: Stripe | undefined;
export function stripe() {
  const secret = process.env.STRIPE_SECRET_KEY;
  const publishable = process.env.STRIPE_PUBLISHABLE_KEY;
  if (!secret || !publishable || !/^sk_(test|live)_/.test(secret) || !/^pk_(test|live)_/.test(publishable) || secret.split('_')[1] !== publishable.split('_')[1]) {
    throw new PaymentError('Payments are not configured. Please contact AeroBooking.', 503);
  }
  if (secret.startsWith('sk_live_') && process.env.STRIPE_ALLOW_LIVE_PAYMENTS !== 'true') {
    throw new PaymentError('Live payments are disabled.', 503);
  }
  return sdk ??= new Stripe(secret, { maxNetworkRetries: 2, timeout: 15000 });
}
export function appOrigin() {
  if (process.env.NODE_ENV === 'production' && !process.env.APP_URL) throw new PaymentError('Payment return URL is not configured.', 503);
  const url = new URL(process.env.APP_URL || 'http://localhost:3000');
  if (url.protocol !== 'https:' && !['localhost', '127.0.0.1'].includes(url.hostname)) throw new PaymentError('Invalid payment return URL configuration.', 503);
  return url.origin;
}
export async function authenticate(request: Request, verifyToken: (token: string, checkRevoked: boolean) => Promise<DecodedIdToken> = (token, revoked) => database().auth.verifyIdToken(token, revoked)) {
  const token = request.headers.get('authorization')?.match(/^Bearer (.+)$/)?.[1];
  if (!token) throw new PaymentError('Please sign in to continue.', 401);
  try { return await verifyToken(token, true); }
  catch { throw new PaymentError('Your session expired. Please sign in again.', 401); }
}
export function response(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } });
}
export function failure(error: unknown) {
  if (error instanceof PaymentError) return response({ error: error.message }, error.status);
  // Never log request bodies, client secrets, Stripe errors, or guest details.
  console.error('Payment operation failed', { type: error instanceof Error ? error.name : 'UnknownError' });
  return response({ error: 'Unable to complete the payment operation. Please retry.' }, 503);
}

export async function readBody(request: Request, maxBytes: number): Promise<Buffer> {
  const reader = request.body?.getReader();
  if (!reader) throw new PaymentError('Request body is required.');
  const chunks: Uint8Array[] = [];
  let length = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > maxBytes) { await reader.cancel(); throw new PaymentError('Request body is too large.', 413); }
      chunks.push(value);
    }
  } finally { reader.releaseLock(); }
  return Buffer.concat(chunks);
}
export async function readJson(request: Request): Promise<unknown> {
  const body = await readBody(request, 16384);
  try { return JSON.parse(body.toString('utf8')); }
  catch { throw new PaymentError('Invalid request JSON.'); }
}
