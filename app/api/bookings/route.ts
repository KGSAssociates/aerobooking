import { authenticate, failure, response, stripe, readJson } from '@/lib/payments/server';
import { parseInput } from '@/lib/payments/model';
import { createBooking, paymentSession } from '@/lib/payments/bookings';
export const runtime = 'nodejs';
export async function POST(request: Request) {
  try {
    const user = await authenticate(request);
    stripe();
    const input = parseInput(await readJson(request));
    const id = await createBooking(input, user.uid);
    // Back the inventory hold with an expiring Stripe Session before handing off to the browser.
    await paymentSession(id, user.uid);
    return response({ id }, 201);
  } catch (error) { return failure(error); }
}
