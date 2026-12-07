export type PaymentStatus = 'pending' | 'succeeded' | 'failed' | 'cancelled' | 'expired' | 'refunded';
export interface BookingInput {
  hotelId: string; roomId: string; checkIn: string; checkOut: string;
  adults: number; children: number; rooms: number;
  guestName: string; guestEmail: string; guestPhone: string; specialRequests: string;
}
export interface Booking extends BookingInput {
  id: string; reference: string; userId: string; hotelName: string; roomName: string;
  nights: number; unitAmount: number; subtotal: number; fees: number; amount: number; currency: string;
  status: 'awaiting_payment' | 'confirmed' | 'cancelled'; paymentStatus: PaymentStatus;
  attempt: number; attemptStartedAt: number; sessionId: string | null; paymentIntentId: string | null;
  transactionReference: string | null; refundAmount: number; failureReason: string | null;
  createdAt: number; updatedAt: number; paidAt: number | null; refundedAt: number | null;
  cancelledAt: number | null; expiredAt: number | null; failedAt: number | null;
  cancelRequested: boolean; inventoryHeld: boolean;
}
export class PaymentError extends Error {
  constructor(message: string, public status = 400) { super(message); }
}
export function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new PaymentError(message);
}
export function parseInput(value: unknown): BookingInput {
  assert(value && typeof value === 'object', 'Invalid booking details.');
  const v = value as Record<string, unknown>;
  const text = (key: string, max: number) => {
    assert(typeof v[key] === 'string' && v[key].length <= max, `Invalid ${key}.`);
    return (v[key] as string).trim();
  };
  const integer = (key: string, min: number, max: number) => {
    assert(Number.isInteger(v[key]) && Number(v[key]) >= min && Number(v[key]) <= max, `Invalid ${key}.`);
    return Number(v[key]);
  };
  const input = {
    hotelId: text('hotelId', 128), roomId: text('roomId', 128), checkIn: text('checkIn', 10), checkOut: text('checkOut', 10),
    adults: integer('adults', 1, 40), children: integer('children', 0, 40), rooms: integer('rooms', 1, 10),
    guestName: text('guestName', 120), guestEmail: text('guestEmail', 254), guestPhone: text('guestPhone', 40),
    specialRequests: text('specialRequests', 2000),
  };
  assert(/^[\w-]+$/.test(input.hotelId) && /^[\w-]+$/.test(input.roomId), 'Invalid hotel or room.');
  assert(input.guestName.length > 1 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.guestEmail) && /^[+\d ()-]{6,40}$/.test(input.guestPhone), 'Enter valid guest contact details.');
  for (const date of [input.checkIn, input.checkOut]) {
    assert(/^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date, 'Invalid stay dates.');
  }
  return input;
}
export interface HotelPrice {
  name: string; currency: string; status: string; stripePaymentsEnabled?: boolean;
  paymentFeeMinor?: number; // Explicit, inclusive total of all taxes/service fees per booking.
  roomTypes: { id: string; name: string; basePrice: number; totalRooms: number; maxAdults?: number; maxChildren?: number; capacity?: number }[];
}
export function quote(input: BookingInput, hotel: HotelPrice, currency: string, now = Date.now()) {
  assert(hotel.stripePaymentsEnabled === true && hotel.status.toLowerCase() === 'active', 'Online payment is not available for this hotel.');
  // The existing catalog is USD. Reject unsupported currencies instead of silently mispricing zero/three-decimal currencies.
  assert(currency === 'usd' && hotel.currency.toLowerCase() === currency, 'Hotel currency is not supported for online payment.');
  const room = hotel.roomTypes.find(r => r.id === input.roomId);
  assert(room, 'This room is no longer available.');
  const nights = (Date.parse(input.checkOut) - Date.parse(input.checkIn)) / 86400000;
  assert(input.checkIn >= new Date(now).toISOString().slice(0, 10) && nights >= 1 && nights <= 30, 'Choose a future stay of 1–30 nights.');
  assert(Number.isSafeInteger(room.totalRooms) && input.rooms <= room.totalRooms, 'Requested room count exceeds hotel capacity.');
  const capacity = room.maxAdults ?? room.capacity;
  assert(capacity && input.adults <= capacity * input.rooms, 'Too many adults for these rooms.');
  assert(input.children <= (room.maxChildren ?? 0) * input.rooms, 'Too many children for these rooms.');
  const unitAmount = Math.round(room.basePrice * 100);
  assert(Number.isSafeInteger(unitAmount) && unitAmount > 0 && Math.abs(unitAmount / 100 - room.basePrice) < 0.000001, 'Room price needs review.');
  const fees = hotel.paymentFeeMinor;
  assert(Number.isSafeInteger(fees) && Number(fees) >= 0, 'Hotel taxes and fees need review before payment.');
  const subtotal = unitAmount * nights * input.rooms;
  const amount = subtotal + Number(fees);
  assert(Number.isSafeInteger(amount) && amount >= 50 && amount <= 99999999, 'Booking total is outside supported limits.');
  return { hotelName: hotel.name, roomName: room.name, nights, unitAmount, subtotal, fees: Number(fees), amount, currency };
}
export function nextPaymentStatus(previous: PaymentStatus, incoming: PaymentStatus, refund: number, amount: number): PaymentStatus {
  if (refund >= amount || previous === 'refunded') return 'refunded';
  if (previous === 'succeeded' || incoming === 'succeeded') return 'succeeded';
  if (previous === 'cancelled' || previous === 'expired') return previous;
  return incoming;
}
