'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '@/lib/firebase';
import { paymentRequest } from '@/lib/payments/client';

interface RoomType {
  id: string;
  name: string;
  roomSize: number;
  maxAdults: number;
  maxChildren: number;
  bedType: string;
  amenities: string[];
  basePrice: number;
  totalRooms: number;
}

interface Hotel {
  id: string;
  name: string;
  brand: string;
  hotelType: string;
  starRating: number;
  shortDescription: string;
  detailedDescription: string;
  address: string;
  city: string;
  state: string;
  country: string;
  nearbyLandmarks: string;
  contactPersonName: string;
  phoneNumbers: string;
  email: string;
  website: string;
  facilities: {
    general: string[];
    foodLeisure: string[];
    businessFamily: string[];
  };
  roomTypes: RoomType[];
  currency: string;
  extraBedPrice: number;
  childPolicyPricing: string;
  taxesServiceCharges: string;
  checkInTime: string;
  checkOutTime: string;
  cancellationPolicy: string;
  paymentModes: string[];
  commissionPercentage: number;
  featured: boolean;
  status: string;
  verified: boolean;
  createdBy: string;
  createdDate: string;
}

export default function HotelDetailPage() {
  const router = useRouter();
  const params = useParams();
  const hotelId = params.id as string;
  
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState<RoomType | null>(null);
  
  // Booking state
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [bookingError, setBookingError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const submissionLock = useRef(false);
  const modalRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!showBookingModal) return;
    const previous = document.activeElement as HTMLElement | null;
    modalRef.current?.focus();
    return () => previous?.focus();
  }, [showBookingModal]);

  useEffect(() => {
    let active = true;
    async function fetchHotel() {
      try {
        const hotelDoc = await getDoc(doc(db, 'leisure_hotels', hotelId));
        if (!active || !hotelDoc.exists()) return;
        const loadedHotel = { id: hotelDoc.id, ...hotelDoc.data() } as Hotel;
        setHotel(loadedHotel);
        const saved = sessionStorage.getItem(`booking-draft:${hotelId}`);
        if (saved) {
          try {
            const draft = JSON.parse(saved);
            setCheckInDate(draft.checkIn); setCheckOutDate(draft.checkOut);
            setAdults(draft.adults); setChildren(draft.children); setRooms(draft.rooms);
            setGuestName(draft.guestName); setGuestEmail(draft.guestEmail); setGuestPhone(draft.guestPhone);
            setSpecialRequests(draft.specialRequests);
            setSelectedRoom(loadedHotel.roomTypes.find(room => room.id === draft.roomId) || null);
            setShowBookingModal(true);
          } finally { sessionStorage.removeItem(`booking-draft:${hotelId}`); }
        }
      } catch { if (active) setBookingError('Unable to load hotel details. Please refresh.'); }
      finally { if (active) setIsLoading(false); }
    }
    if (hotelId) void fetchHotel();
    return () => { active = false; };
  }, [hotelId]);

  const calculateNights = () => {
    if (!checkInDate || !checkOutDate) return 0;
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const calculateTotalPrice = () => {
    if (!selectedRoom) return 0;
    const nights = calculateNights();
    return selectedRoom.basePrice * nights * rooms;
  };

  const handleBookNow = (room: RoomType) => {
    setSelectedRoom(room);
    setShowBookingModal(true);
  };

  const handleSubmitBooking = async () => {
    if (submissionLock.current || !selectedRoom) return;
    setBookingError('');
    if (!guestName || !guestEmail || !guestPhone || !checkInDate || !checkOutDate || checkOutDate <= checkInDate) {
      setBookingError('Enter your guest details and select a check-out date after check-in.');
      return;
    }
    submissionLock.current = true; setSubmitting(true);
    const input = { hotelId, roomId: selectedRoom.id, checkIn: checkInDate, checkOut: checkOutDate, adults, children, rooms, guestName, guestEmail, guestPhone, specialRequests };
    try {
      await auth.authStateReady();
      if (!auth.currentUser) {
        sessionStorage.setItem(`booking-draft:${hotelId}`, JSON.stringify(input));
        router.push(`/login?returnTo=${encodeURIComponent(`/hotels/${hotelId}`)}`);
        return;
      }
      const result = await paymentRequest<{ id: string }>('/api/bookings', { method: 'POST', body: JSON.stringify(input) });
      router.push(`/checkout/${result.id}`);
    } catch (error) { setBookingError(error instanceof Error ? error.message : 'Unable to prepare your booking. Please retry.'); }
    finally { submissionLock.current = false; setSubmitting(false); }
  };

  const getTodayDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50 flex items-center justify-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-yellow-200 border-t-yellow-600"></div>
          <div className="absolute inset-0 animate-ping rounded-full h-16 w-16 border-2 border-yellow-400 opacity-20"></div>
        </div>
      </div>
    );
  }

  if (!hotel) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Hotel Not Found</h1>
          <p className="text-gray-600 mb-8">The hotel you are looking for does not exist.</p>
          <button
            onClick={() => router.push('/hotels')}
            className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Back to Hotels
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50">
      {/* Hero Section with Hotel Image */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
        {/* Animated background patterns */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-yellow-500/30 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-transparent to-black/40"></div>
        
        {/* Decorative top border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-8 sm:py-10 md:py-12">
          <div className="flex flex-col items-start">
            {/* Hotel name with gradient */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-5 md:mb-6 leading-tight">
              <span className="bg-gradient-to-r from-white via-yellow-100 to-white bg-clip-text text-transparent drop-shadow-2xl">
                {hotel.name}
              </span>
            </h1>
            
            {/* Single row with Featured badge, Brand/Star rating, and Location */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {hotel.featured && (
                <span className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 text-slate-900 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wide shadow-2xl shadow-yellow-500/50 animate-pulse">
                  ✨ FEATURED PROPERTY
                </span>
              )}
              
              {/* Brand name and Star rating combined */}
              {(hotel.brand || hotel.starRating) && (
                <div className="flex items-center gap-2 sm:gap-3">
                  {hotel.brand && (
                    <div className="bg-gradient-to-r from-yellow-500/20 via-yellow-400/30 to-yellow-500/20 backdrop-blur-sm px-3 sm:px-6 py-1.5 sm:py-2.5 rounded-full border border-yellow-400/30">
                      <p className="text-base sm:text-lg font-bold bg-gradient-to-r from-yellow-300 to-yellow-100 bg-clip-text text-transparent">
                        {hotel.brand}
                      </p>
                    </div>
                  )}
                  {/* {hotel.starRating && (
                    <div className="flex items-center gap-1 sm:gap-1.5 bg-white/95 backdrop-blur-md px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full shadow-xl border border-yellow-200/50">
                      {[...Array(hotel.starRating)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="ml-1 sm:ml-2 text-xs sm:text-sm font-bold text-slate-700">{hotel.starRating} Star</span>
                    </div>
                  )} */}
                </div>
              )}
              
              {/* Location without label */}
              <div className="flex items-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-md px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full border border-white/20 shadow-xl">
                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
                  <svg className="w-3 h-3 sm:w-4 sm:h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-white text-sm sm:text-base font-bold">{hotel.city}, {hotel.country}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative bottom border */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-500 to-transparent"></div>
      </section>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 py-6 sm:py-8 md:py-12">
        {/* About This Property - Full Width */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-4 sm:p-6 md:p-8 mb-6 sm:mb-8 border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full"></div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">About This Property</h2>
          </div>
          <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-3 sm:mb-4 font-medium">{hotel.shortDescription}</p>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{hotel.detailedDescription}</p>
        </div>

        {/* Book Your Stay - Full Width */}
        <div className="relative bg-gradient-to-br from-yellow-50 via-white to-yellow-100 rounded-xl sm:rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 p-4 sm:p-5 md:p-6 mb-6 sm:mb-8 border-2 border-yellow-200 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-200/20 rounded-full blur-3xl"></div>
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-8 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full"></div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Book Your Stay</h2>
            </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {/* Check-in Date */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1.5">Check-in Date</label>
              <input
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                min={getTodayDate()}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900 font-medium"
                placeholder="yyyy-mm-dd"
              />
              {!checkInDate && (
                <p className="text-xs text-gray-600 mt-1">Select your arrival date</p>
              )}
            </div>

            {/* Check-out Date */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1.5">Check-out Date</label>
              <input
                type="date"
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                min={checkInDate || getTomorrowDate()}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900 font-medium"
                placeholder="yyyy-mm-dd"
              />
              {!checkOutDate && (
                <p className="text-xs text-gray-600 mt-1">Select your departure date</p>
              )}
            </div>

            {/* Adults */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1.5">Adults</label>
              <select
                value={adults}
                onChange={(e) => setAdults(parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900 font-medium"
              >
                {[1, 2, 3, 4, 5, 6].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>

            {/* Children */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1.5">Children</label>
              <select
                value={children}
                onChange={(e) => setChildren(parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900 font-medium"
              >
                {[0, 1, 2, 3, 4].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>

            {/* Number of Rooms */}
            <div>
              <label className="block text-sm font-bold text-gray-800 mb-1.5">Number of Rooms</label>
              <select
                value={rooms}
                onChange={(e) => setRooms(parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900 font-medium"
              >
                {[1, 2, 3, 4, 5].map(num => (
                  <option key={num} value={num}>{num}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Search Button */}
          <div className="mt-4">
            <button
              onClick={() => {
                if (checkInDate && checkOutDate && calculateNights() > 0) {
                  // Scroll to Available Rooms section
                  document.getElementById('available-rooms')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
              }}
              disabled={!checkInDate || !checkOutDate || calculateNights() <= 0}
              className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-gray-900 font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:from-yellow-400 disabled:hover:to-yellow-500"
            >
              Search Available Rooms
            </button>
          </div>

          {/* Price Summary */}
          {checkInDate && checkOutDate && calculateNights() > 0 && (
            <div className="bg-white rounded-xl p-3 mt-3 border border-yellow-200">
              <div className="flex justify-between text-sm text-gray-600 mb-1.5">
                <span>{calculateNights()} {calculateNights() === 1 ? 'night' : 'nights'}</span>
                <span>{rooms} {rooms === 1 ? 'room' : 'rooms'}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Guests</span>
                <span>{adults} adults, {children} children</span>
              </div>
            </div>
          )}
          </div>
        </div>

        {/* Available Rooms - Only show when booking details are entered */}
        {checkInDate && checkOutDate && (
          <div id="available-rooms" className="bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-4 sm:p-5 md:p-6 mb-6 sm:mb-8 border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-1 h-8 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full"></div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Available Rooms</h2>
            </div>
            <div className="space-y-2 sm:space-y-3">
              {hotel.roomTypes && hotel.roomTypes.map((room) => (
                <div 
                  key={room.id} 
                  className="relative border border-gray-200 rounded-xl p-3 sm:p-4 hover:border-yellow-400 hover:shadow-lg transition-all duration-300 bg-gradient-to-br from-white to-gray-50/50 group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-100/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                  <div className="flex flex-col gap-3">
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1.5">{room.name}</h3>
                      <div className="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600 mb-2">
                        <span className="flex items-center gap-1">
                          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                          </svg>
                          {room.roomSize || 'N/A'} sq ft
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          {room.maxAdults || 0} Adults, {room.maxChildren || 0} Children
                        </span>
                        <span className="flex items-center gap-1">
                          <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                          </svg>
                          {room.bedType}
                        </span>
                      </div>
                      {room.amenities && room.amenities.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                          {room.amenities.slice(0, 5).map((amenity, idx) => (
                            <span key={idx} className="text-xs bg-yellow-50 text-yellow-800 px-2 sm:px-3 py-1 rounded-full font-medium border border-yellow-200">
                              {amenity}
                            </span>
                          ))}
                          {room.amenities.length > 5 && (
                            <span className="text-xs text-yellow-600 font-medium">
                              +{room.amenities.length - 5} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-3 pt-2.5 border-t border-gray-100">
                      <div>
                        <p className="text-2xl sm:text-3xl font-bold text-yellow-600">USD {room.basePrice}</p>
                        <p className="text-xs sm:text-sm text-gray-500">per night</p>
                      </div>
                      <button
                        onClick={() => handleBookNow(room)}
                        className="w-full sm:w-auto bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 px-4 sm:px-6 py-2.5 sm:py-2 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg text-sm sm:text-base touch-manipulation"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Two Column Layout for Facilities and Additional Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 lg:items-stretch">
          {/* Facilities - Left Side (2/3 width) */}
          <div className="lg:col-span-2">
            {/* Facilities */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-4 sm:p-6 md:p-8 h-full border border-gray-100">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-1 h-8 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full"></div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Facilities & Amenities</h2>
              </div>
              
              {hotel.facilities?.general && hotel.facilities.general.length > 0 && (
                <div className="mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-gray-100 last:border-0">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                      </svg>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">General Facilities</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                    {hotel.facilities.general.map((facility, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-700 text-sm sm:text-base">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>{facility}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {hotel.facilities?.foodLeisure && hotel.facilities.foodLeisure.length > 0 && (
                <div className="mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-gray-100 last:border-0">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">Food & Leisure</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                    {hotel.facilities.foodLeisure.map((facility, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-700 text-sm sm:text-base">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>{facility}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {hotel.facilities?.businessFamily && hotel.facilities.businessFamily.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-6 h-6 bg-yellow-100 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                      </svg>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">Business & Family</h3>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                    {hotel.facilities.businessFamily.map((facility, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-gray-700 text-sm sm:text-base">
                        <svg className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>{facility}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar - Policies & Contact */}
          <div className="lg:col-span-1">
            {/* Policies */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-4 sm:p-6 md:p-8 h-full border border-gray-100">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-1 h-8 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full"></div>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">Policies</h2>
              </div>
              <div className="space-y-4">
                {/* Check-in / Check-out */}
                <div className="bg-gradient-to-br from-yellow-50/50 to-white rounded-xl p-4 border border-yellow-100 hover:border-yellow-200 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center shadow-md">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h4 className="text-base font-bold text-gray-900">Check-in / Check-out</h4>
                  </div>
                  <div className="ml-12 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-700">Check-in:</span>
                      <span className="text-sm text-gray-900 font-medium">{hotel.checkInTime || 'Not specified'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-gray-700">Check-out:</span>
                      <span className="text-sm text-gray-900 font-medium">{hotel.checkOutTime || 'Not specified'}</span>
                    </div>
                  </div>
                </div>

                {/* Payment Modes */}
                <div className="bg-gradient-to-br from-yellow-50/50 to-white rounded-xl p-4 border border-yellow-100 hover:border-yellow-200 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center shadow-md">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <h4 className="text-base font-bold text-gray-900">Payment Modes</h4>
                  </div>
                  <div className="ml-12">
                    <p className="text-sm text-gray-900 font-medium">{hotel.paymentModes && hotel.paymentModes.length > 0 ? hotel.paymentModes.join(', ') : 'Not specified'}</p>
                  </div>
                </div>

                {/* Cancellation Policy */}
                <div className="bg-gradient-to-br from-yellow-50/50 to-white rounded-xl p-4 border border-yellow-100 hover:border-yellow-200 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center shadow-md">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <h4 className="text-base font-bold text-gray-900">Cancellation Policy</h4>
                  </div>
                  <div className="ml-12">
                    <p className="text-sm text-gray-900 font-medium">{hotel.cancellationPolicy || 'Not specified'}</p>
                  </div>
                </div>

                {/* Child Policy */}
                <div className="bg-gradient-to-br from-yellow-50/50 to-white rounded-xl p-4 border border-yellow-100 hover:border-yellow-200 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg flex items-center justify-center shadow-md">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <h4 className="text-base font-bold text-gray-900">Child Policy</h4>
                  </div>
                  <div className="ml-12">
                    <p className="text-sm text-gray-900 font-medium">{hotel.childPolicyPricing || 'Not specified'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Booking Modal */}
      {showBookingModal && selectedRoom && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="booking-modal-title" tabIndex={-1}
            onKeyDown={(event) => {
              if (event.key === 'Escape' && !submitting) setShowBookingModal(false);
              if (event.key !== 'Tab') return;
              const nodes = modalRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled), input, textarea, a[href]');
              if (!nodes?.length) return;
              const first = nodes[0], last = nodes[nodes.length - 1];
              if (event.shiftKey && (document.activeElement === first || document.activeElement === modalRef.current)) { event.preventDefault(); last.focus(); }
              else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
            }} className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-500 text-slate-900 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 id="booking-modal-title" className="text-2xl font-bold">Complete Your Booking</h2>
                <button
                  onClick={() => setShowBookingModal(false)}
                  aria-label="Close booking details" disabled={submitting}
                  className="text-slate-900 hover:bg-white/30 rounded-full p-2 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6">
              {/* Booking Summary */}
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 mb-6 border border-yellow-200">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Booking Summary</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Hotel:</span>
                    <span className="font-semibold text-gray-900">{hotel.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Room Type:</span>
                    <span className="font-semibold text-gray-900">{selectedRoom.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Check-in:</span>
                    <span className="font-semibold text-gray-900">
                      {checkInDate ? new Date(checkInDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Not selected'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Check-out:</span>
                    <span className="font-semibold text-gray-900">
                      {checkOutDate ? new Date(checkOutDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Not selected'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Guests:</span>
                    <span className="font-semibold text-gray-900">{adults} Adults, {children} Children</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rooms:</span>
                    <span className="font-semibold text-gray-900">{rooms}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Nights:</span>
                    <span className="font-semibold text-gray-900">{calculateNights()}</span>
                  </div>
                  
                  <div className="border-t border-blue-300 pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900">Room subtotal:</span>
                      <span className="text-2xl font-bold text-blue-600">USD {calculateTotalPrice()}</span>
                    </div>
                    <p className="text-xs text-gray-500 text-right mt-1">
                      USD {selectedRoom.basePrice} × {calculateNights()} nights × {rooms} rooms
                    </p>
                  </div>
                </div>
              </div>

              {/* Guest Details Form */}
              <div className="space-y-4 mb-6">
                <h3 className="text-lg font-bold text-gray-900">Guest Details</h3>
                
                <div>
                  <label htmlFor="guestName" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="guestName" value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 placeholder-gray-600"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="guestEmail" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="guestEmail" value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 placeholder-gray-600"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="guestPhone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="guestPhone" value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="+1 234 567 8900"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 placeholder-gray-600"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="specialRequests" className="block text-sm font-semibold text-gray-700 mb-2">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    id="specialRequests" value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Any special requests or requirements..."
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 placeholder-gray-600"
                  />
                </div>
              </div>

              {/* Important Information */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
                <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  Important Information
                </h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Check-in time: {hotel.checkInTime}</li>
                  <li>• Check-out time: {hotel.checkOutTime}</li>
                  <li>• Cancellation Policy: {hotel.cancellationPolicy}</li>
                  <li>• Payment: Review the verified total on our secure checkout</li>
                </ul>
              </div>

              {bookingError && <p role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-red-800">{bookingError}</p>}
              {/* Action Buttons */}
              <div className="flex gap-4">
                <button
                  onClick={() => setShowBookingModal(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-xl font-semibold transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitBooking}
                  disabled={submitting}
                  className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  {submitting ? 'Preparing checkout…' : 'Continue to Payment'}
                </button>
              </div>

              <p className="text-xs text-gray-500 text-center mt-4">
                Your booking is confirmed only after secure payment verification.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
