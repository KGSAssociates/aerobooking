import Checkout from '@/components/StripeCheckout';
export const metadata = { title: 'Secure checkout | AeroBooking', robots: { index: false, follow: false } };
export default async function CheckoutPage({ params }: { params: Promise<{ id: string }> }) {
  return <Checkout bookingId={(await params).id} />;
}
