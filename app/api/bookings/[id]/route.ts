import { authenticate, failure, response } from '@/lib/payments/server';
import { ownedBooking } from '@/lib/payments/bookings';
export const runtime = 'nodejs';
export async function GET(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await authenticate(request);
    return response({ booking: await ownedBooking((await context.params).id, user.uid) });
  } catch (error) { return failure(error); }
}
