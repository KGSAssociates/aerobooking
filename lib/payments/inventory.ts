import 'server-only';
import type { Transaction, DocumentReference } from 'firebase-admin/firestore';
import type { BookingInput } from './model';
import { PaymentError } from './model';
import { database } from './server';

// All Stripe holds and confirmed stays share these per-night counters. Holds are
// released only after Stripe confirms expiry/cancellation/full refund, never by a browser timer.
export async function inventoryChange(tx: Transaction, input: BookingInput, delta: number, capacity?: number) {
  const refs: DocumentReference[] = [];
  for (let day = Date.parse(input.checkIn); day < Date.parse(input.checkOut); day += 86400000) {
    const date = new Date(day).toISOString().slice(0, 10);
    refs.push(database().db.collection('stripe_inventory').doc(`${input.hotelId.length}:${input.hotelId}_${input.roomId.length}:${input.roomId}_${date}`));
  }
  const snapshots = await Promise.all(refs.map(ref => tx.get(ref)));
  const updates = snapshots.map((snap, index) => {
    const next = Number(snap.data()?.reserved ?? 0) + delta;
    if (next < 0) throw new Error('Inventory counter requires reconciliation');
    if (capacity !== undefined && next > capacity) throw new PaymentError('These rooms are no longer available for all selected nights.', 409);
    return { ref: refs[index], reserved: next };
  });
  // Caller invokes only after all transaction reads have finished.
  return () => updates.forEach(({ ref, reserved }) => tx.set(ref, { reserved }));
}
