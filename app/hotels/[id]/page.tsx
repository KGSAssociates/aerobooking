'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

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

  useEffect(() => {
    if (hotelId) {
      fetchHotel();
    }
  }, [hotelId]);

  const fetchHotel = async () => {
    try {
      const hotelDoc = await getDoc(doc(db, 'leisure_hotels', hotelId));
      if (hotelDoc.exists()) {
        setHotel({
          id: hotelDoc.id,
          ...hotelDoc.data()
        } as Hotel);
      } else {
        console.error('Hotel not found');
      }
    } catch (error) {
      console.error('Error fetching hotel:', error);
    } finally {
      setIsLoading(false);
    }
  };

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
    if (!guestName || !guestEmail || !guestPhone || !checkInDate || !checkOutDate) {
      alert('Please fill in all required fields');
      return;
    }

    // Here you would typically save the booking to Firestore
    // For now, we'll just show a success message
    alert(`Booking request submitted successfully!\n\nWe'll contact you at ${guestEmail} to confirm your reservation.`);
    setShowBookingModal(false);
    
    // Reset form
    setGuestName('');
    setGuestEmail('');
    setGuestPhone('');
    setSpecialRequests('');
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
          <p className="text-gray-600 mb-8">The hotel you're looking for doesn't exist.</p>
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

  const allAmenities = [
    ...(hotel.facilities?.general || []),
    ...(hotel.facilities?.foodLeisure || []),
    ...(hotel.facilities?.businessFamily || [])
  ];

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
                  {hotel.starRating && (
                    <div className="flex items-center gap-1 sm:gap-1.5 bg-white/95 backdrop-blur-md px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-full shadow-xl border border-yellow-200/50">
                      {[...Array(hotel.starRating)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="ml-1 sm:ml-2 text-xs sm:text-sm font-bold text-slate-700">{hotel.starRating} Star</span>
                    </div>
                  )}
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
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            {/* Description */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 md:p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">About This Property</h2>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-3 sm:mb-4">{hotel.shortDescription}</p>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">{hotel.detailedDescription}</p>
            </div>

            {/* Facilities */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 md:p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">Facilities & Amenities</h2>
              
              {hotel.facilities?.general && hotel.facilities.general.length > 0 && (
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">General Facilities</h3>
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
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Food & Leisure</h3>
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
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-3">Business & Family</h3>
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

            {/* Room Types */}
            <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 md:p-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">Available Rooms</h2>
              <div className="space-y-3 sm:space-y-4">
                {hotel.roomTypes && hotel.roomTypes.map((room) => (
                  <div 
                    key={room.id} 
                    className="border border-gray-200 rounded-xl p-4 sm:p-6 hover:border-yellow-300 hover:shadow-md transition-all"
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex-1">
                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">{room.name}</h3>
                        <div className="flex flex-wrap gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600 mb-3">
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
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 pt-3 border-t border-gray-100">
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
                ))}
              </div>
            </div>

            {/* Policies */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Policies & Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Check-in / Check-out
                  </h3>
                  <p className="text-gray-600">Check-in: {hotel.checkInTime || 'Not specified'}</p>
                  <p className="text-gray-600">Check-out: {hotel.checkOutTime || 'Not specified'}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Payment Modes
                  </h3>
                  <p className="text-gray-600">{hotel.paymentModes && hotel.paymentModes.length > 0 ? hotel.paymentModes.join(', ') : 'Not specified'}</p>
                </div>
                <div className="md:col-span-2">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Cancellation Policy
                  </h3>
                  <p className="text-gray-600">{hotel.cancellationPolicy || 'Not specified'}</p>
                </div>
                <div className="md:col-span-2">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2 flex items-center gap-2">
                    <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                    Child Policy
                  </h3>
                  <p className="text-gray-600">{hotel.childPolicyPricing || 'Not specified'}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Booking Widget */}
              <div className="bg-gradient-to-br from-yellow-50 via-white to-yellow-100 rounded-2xl shadow-lg p-6 border-2 border-yellow-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Book Your Stay</h3>
                
                {/* Check-in Date */}
                <div className="mb-4">
                  <label className="block text-sm font-bold text-gray-800 mb-2">Check-in Date</label>
                  <input
                    type="date"
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    min={getTodayDate()}
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900 font-medium"
                  />
                  {!checkInDate && (
                    <p className="text-xs text-gray-600 mt-1">Select your arrival date</p>
                  )}
                </div>

                {/* Check-out Date */}
                <div className="mb-4">
                  <label className="block text-sm font-bold text-gray-800 mb-2">Check-out Date</label>
                  <input
                    type="date"
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    min={checkInDate || getTomorrowDate()}
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900 font-medium"
                  />
                  {!checkOutDate && (
                    <p className="text-xs text-gray-600 mt-1">Select your departure date</p>
                  )}
                </div>

                {/* Guests */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-800 mb-2">Adults</label>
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
                  <div>
                    <label className="block text-sm font-bold text-gray-800 mb-2">Children</label>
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
                </div>

                {/* Rooms */}
                <div className="mb-4">
                  <label className="block text-sm font-bold text-gray-800 mb-2">Number of Rooms</label>
                  <select
                    value={rooms}
                    onChange={(e) => setRooms(parseInt(e.target.value))}
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 text-gray-900 font-medium"
                  >
                    {[1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>{num}</option>
                    ))}
                  </select>
                </div>

                {/* Price Summary */}
                {checkInDate && checkOutDate && calculateNights() > 0 && (
                  <div className="bg-white rounded-xl p-4 mb-4 border border-yellow-200">
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>{calculateNights()} {calculateNights() === 1 ? 'night' : 'nights'}</span>
                      <span>{rooms} {rooms === 1 ? 'room' : 'rooms'}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 mb-2">
                      <span>Guests</span>
                      <span>{adults} adults, {children} children</span>
                    </div>
                  </div>
                )}

                <p className="text-xs text-gray-500 text-center mb-4">
                  Select a room below and click "Book Now" to proceed
                </p>
              </div>

              {/* Contact Information */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Address</p>
                    <p className="text-gray-800 font-medium">{hotel.address}</p>
                    <p className="text-gray-800">{hotel.city}, {hotel.state}</p>
                    <p className="text-gray-800">{hotel.country}</p>
                  </div>
                  {hotel.nearbyLandmarks && (
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Nearby Landmarks</p>
                      <p className="text-gray-800">{hotel.nearbyLandmarks}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Phone</p>
                    <p className="text-gray-800 font-medium">{hotel.phoneNumbers}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Email</p>
                    <p className="text-yellow-600 font-medium">{hotel.email}</p>
                  </div>
                  {hotel.website && (
                    <div>
                      <p className="text-sm text-gray-500 mb-1">Website</p>
                      <a href={hotel.website} target="_blank" rel="noopener noreferrer" className="text-yellow-600 hover:underline">
                        Visit Website →
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* Booking CTA */}
              <div className="bg-gradient-to-br from-yellow-500 via-yellow-600 to-yellow-500 rounded-2xl shadow-lg p-6 text-slate-900">
                <h3 className="text-2xl font-bold mb-3">Ready to Book?</h3>
                <p className="mb-6 text-slate-800">Contact us for the best rates and availability</p>
                <a 
                  href={`mailto:${hotel.email}?subject=Booking Inquiry for ${hotel.name}`}
                  className="block w-full bg-slate-900 text-yellow-400 text-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Contact Hotel
                </a>
                <a 
                  href={`tel:${hotel.phoneNumbers}`}
                  className="block w-full bg-white/90 backdrop-blur-sm text-slate-900 text-center px-6 py-3 rounded-xl font-semibold transition-all duration-300 mt-3 hover:bg-white"
                >
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Booking Modal */}
      {showBookingModal && selectedRoom && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-yellow-500 via-yellow-600 to-yellow-500 text-slate-900 p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Complete Your Booking</h2>
                <button
                  onClick={() => setShowBookingModal(false)}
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
                      <span className="text-lg font-bold text-gray-900">Total Price:</span>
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
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 placeholder-gray-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 placeholder-gray-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    placeholder="+1 234 567 8900"
                    className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 placeholder-gray-600"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    value={specialRequests}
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
                  <li>• Payment: We'll contact you to arrange payment</li>
                </ul>
              </div>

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
                  className="flex-1 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Confirm Booking
                </button>
              </div>

              <p className="text-xs text-gray-500 text-center mt-4">
                By clicking "Confirm Booking", you agree to our terms and conditions
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
