import { stripe, response, failure, readBody } from '@/lib/payments/server';
import { processWebhook } from '@/lib/payments/webhooks';
export const runtime = 'nodejs';
export async function POST(request: Request) {
  const signature = request.headers.get('stripe-signature');
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) return response({ error: 'Webhook is not configured.' }, 503);
  if (!signature) return response({ error: 'Missing signature.' }, 400);
  let api;
  try { api = stripe(); } catch (error) { return failure(error); }
  // Never parse JSON before verification: Stripe signs the exact bytes.
  let raw;
  try { raw = await readBody(request, 1048576); } catch (error) { return failure(error); }
  let event;
  try { event = api.webhooks.constructEvent(raw, signature, secret); }
  catch { return response({ error: 'Invalid webhook signature.' }, 400); }
  try {
    await processWebhook(event);
    return response({ received: true });
  } catch (error) { return failure(error); } // Non-2xx causes Stripe to retry transient failures.
}
