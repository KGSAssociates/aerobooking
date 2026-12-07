import { authenticate, failure, response, readJson } from '@/lib/payments/server';
import { cancelPayment, paymentSession } from '@/lib/payments/bookings';
export const runtime = 'nodejs';
export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await authenticate(request);
    const body = await readJson(request);
    const result = await paymentSession((await context.params).id, user.uid, !!body && typeof body === 'object' && 'retry' in body && body.retry === true);
    return response({ ...result, publishableKey: process.env.STRIPE_PUBLISHABLE_KEY });
  } catch (error) { return failure(error); }
}
export async function DELETE(request: Request, context: { params: Promise<{ id: string }> }) {
  try {
    const user = await authenticate(request);
    await cancelPayment((await context.params).id, user.uid);
    return response({ pending: true });
  } catch (error) { return failure(error); }
}
