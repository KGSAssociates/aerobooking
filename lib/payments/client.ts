'use client';
import { auth } from '@/lib/firebase';
export async function paymentRequest<T>(url: string, init?: RequestInit): Promise<T> {
  await auth.authStateReady();
  if (!auth.currentUser) throw new Error('Please sign in to continue with your booking.');
  const token = await auth.currentUser.getIdToken();
  const result = await fetch(url, { ...init, cache: 'no-store', headers: { 'Content-Type': 'application/json', ...init?.headers, Authorization: `Bearer ${token}` } });
  const body = await result.json();
  if (!result.ok) throw new Error(body.error || 'Unable to load payment. Please try again.');
  return body as T;
}
