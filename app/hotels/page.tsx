'use client';

import { useEffect, useState, useMemo, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { collection, getDocsFromServer, query, where } from 'firebase/firestore';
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

function HotelsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('location') || '');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(searchParams.get('country') || '');
  const [selectedStarRating, setSelectedStarRating] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 0, max: null as number | null });
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('name');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'countries' | 'hotels'>(searchParams.get('country') || searchParams.get('location') ? 'hotels' : 'countries');
  const [expandedAmenities, setExpandedAmenities] = useState<Set<string>>(new Set());
  const [expandedRoomTypes, setExpandedRoomTypes] = useState<Set<string>>(new Set());
  
  const availableAmenities = ['Free Wi-Fi', 'Parking', 'Swimming Pool', 'Gym / Fitness Center', 'Restaurant', 'Room Service', 'Spa / Wellness', 'Conference / Meeting Rooms'];
  
  const availableCountries = [
    'Sri Lanka',
    'India',
    'Maldives',
    'United Arab Emirates',
    'Seychelles',
    'United States',
    'United Kingdom',
    'Singapore',
    'Thailand',
    'Vietnam',
    'Turkey',
    'Kenya',
    'Uganda',
    'Tanzania',
    'Germany',
    'France',
    'Italy',
    'Switzerland'
  ];

  const countryFlags: { [key: string]: string } = {
    'Sri Lanka': '🇱🇰',
    'India': '🇮🇳',
    'Maldives': '🇲🇻',
    'United Arab Emirates': '🇦🇪',
    'Seychelles': '🇸🇨',
    'United States': '🇺🇸',
    'United Kingdom': '🇬🇧',
    'Singapore': '🇸🇬',
    'Thailand': '🇹🇭',
    'Vietnam': '🇻🇳',
    'Turkey': '🇹🇷',
    'Kenya': '🇰🇪',
    'Uganda': '🇺🇬',
    'Tanzania': '🇹🇿',
    'Germany': '🇩🇪',
    'France': '🇫🇷',
    'Italy': '🇮🇹',
    'Switzerland': '🇨🇭'
  };

  useEffect(() => {
    let active = true;
    const hotelsQuery = query(
      collection(db, 'leisure_hotels'),
      // KGS uses status for publication; verified is only an optional badge.
      where('status', '==', 'Active')
    );
    // An unavailable server must not look like a successful empty-cache result.
    void getDocsFromServer(hotelsQuery).then(snapshot => {
      if (!active) return;
      setHotels(snapshot.docs.map(document => ({ ...document.data(), id: document.id } as Hotel)));
    }).catch(() => {
      if (active) setLoadError('We could not load the hotels. Check your connection and try again.');
    }).finally(() => {
      if (active) setIsLoading(false);
    });
    return () => { active = false; };
  }, [loadAttempt]);

  const retryHotels = () => {
    setLoadError('');
    setIsLoading(true);
    setLoadAttempt(attempt => attempt + 1);
  };

  const filteredHotels = useMemo(() => {
    let filtered = [...hotels];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(hotel =>
        hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hotel.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hotel.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (hotel.shortDescription && hotel.shortDescription.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // City filter
    if (selectedCity) {
      filtered = filtered.filter(hotel => hotel.city === selectedCity);
    }

    // Country filter
    if (selectedCountry) {
      filtered = filtered.filter(hotel => hotel.country === selectedCountry);
    }

    // Star rating filter
    if (selectedStarRating) {
      filtered = filtered.filter(hotel => hotel.starRating.toString() === selectedStarRating);
    }

    // No implicit budget: only filter prices when the customer chooses a maximum.
    filtered = filtered.filter(hotel => {
      if (priceRange.max === null) return true;
      if (!hotel.roomTypes || hotel.roomTypes.length === 0) return true;
      const minPrice = Math.min(...hotel.roomTypes.map(rt => rt.basePrice));
      return minPrice >= priceRange.min && minPrice <= priceRange.max;
    });

    // Amenities filter
    if (selectedAmenities.length > 0) {
      filtered = filtered.filter(hotel => {
        const allHotelAmenities = [
          ...(hotel.facilities?.general || []),
          ...(hotel.facilities?.foodLeisure || []),
          ...(hotel.facilities?.businessFamily || [])
        ];
        return selectedAmenities.some(amenity => allHotelAmenities.includes(amenity));
      });
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          const aMinPrice = a.roomTypes?.length > 0 ? Math.min(...a.roomTypes.map(rt => rt.basePrice)) : 0;
          const bMinPrice = b.roomTypes?.length > 0 ? Math.min(...b.roomTypes.map(rt => rt.basePrice)) : 0;
          return aMinPrice - bMinPrice;
        case 'price-high':
          const aMaxPrice = a.roomTypes?.length > 0 ? Math.max(...a.roomTypes.map(rt => rt.basePrice)) : 0;
          const bMaxPrice = b.roomTypes?.length > 0 ? Math.max(...b.roomTypes.map(rt => rt.basePrice)) : 0;
          return bMaxPrice - aMaxPrice;
        case 'rating':
          return b.starRating - a.starRating;
        case 'featured':
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        default:
          return 0;
      }
    });

    return filtered;
  }, [hotels, searchTerm, selectedCity, selectedCountry, selectedStarRating, priceRange, selectedAmenities, sortBy]);

  const getUniqueValues = (field: keyof Hotel) => {
    return [...new Set(hotels.map(hotel => hotel[field as keyof Hotel] as string).filter(Boolean))];
  };

  const getUniqueCities = () => {
    // If country is selected, only show cities from that country
    const filteredByCountry = selectedCountry 
      ? hotels.filter(hotel => hotel.country === selectedCountry)
      : hotels;
    return [...new Set(filteredByCountry.map(hotel => hotel.city).filter(Boolean))];
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  const clearFilters = () => {
    const countryFromUrl = searchParams.get('country');
    setSearchTerm('');
    setSelectedCity('');
    // Don't clear country if it came from URL parameter
    if (!countryFromUrl) {
      setSelectedCountry('');
    }
    setSelectedStarRating('');
    setPriceRange({ min: 0, max: null });
    setSelectedAmenities([]);
    setSortBy('name');
  };

  const getPriceRange = (hotel: Hotel) => {
    if (!hotel.roomTypes || hotel.roomTypes.length === 0) return 'Price on request';
    const prices = hotel.roomTypes
      .map(rt => Number(rt.basePrice || 0))
      .filter(p => !isNaN(p) && p > 0);
    if (prices.length === 0) return 'Price on request';
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const currency = 'USD'; // Always display USD
    return minPrice === maxPrice
      ? `${currency} ${Math.round(minPrice)}`
      : `${currency} ${Math.round(minPrice)} - ${Math.round(maxPrice)}`;
  };

  const handleCountryClick = (country: string) => {
    setSelectedCountry(country);
    setViewMode('hotels');
  };

  const handleBackToCountries = () => {
    router.push('/');
  };

  const getHotelCountByCountry = (country: string) => {
    return hotels.filter(hotel => hotel.country === country).length;
  };

  const toggleAmenitiesExpanded = (hotelId: string) => {
    setExpandedAmenities(prev => {
      const newSet = new Set(prev);
      if (newSet.has(hotelId)) {
        newSet.delete(hotelId);
      } else {
        newSet.add(hotelId);
      }
      return newSet;
    });
  };

  const toggleRoomTypesExpanded = (hotelId: string) => {
    setExpandedRoomTypes(prev => {
      const newSet = new Set(prev);
      if (newSet.has(hotelId)) {
        newSet.delete(hotelId);
      } else {
        newSet.add(hotelId);
      }
      return newSet;
    });
  };

  const handleExploreProperty = (hotelId: string) => {
    // Navigate to hotel detail page
    router.push(`/hotels/${hotelId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-6 sm:py-8">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(212, 175, 55, 0.2) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(212, 175, 55, 0.2) 0%, transparent 50%)`
          }}></div>
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          {/* <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => viewMode === 'countries' ? router.push('/') : handleBackToCountries()}
              className="text-yellow-400 hover:text-yellow-300 font-semibold flex items-center gap-2 text-sm sm:text-base transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>{viewMode === 'countries' ? 'Back to Home' : 'Back to Countries'}</span>
            </button>
          </div> */}
          
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight">
              <span className="text-white">{viewMode === 'countries' ? 'Explore' : 'Hotels in'} </span>
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">
                {viewMode === 'countries' ? 'Destinations' : selectedCountry}
              </span>
            </h1>
          </div>
          
          {viewMode === 'hotels' && (
            <div className="max-w-3xl mx-auto mt-4 sm:mt-6">
              <div className="relative">
                <div className="relative bg-white rounded-xl sm:rounded-2xl shadow-xl">
                  <div className="flex items-center p-2">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search hotels, cities..."
                      className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-transparent border-0 focus:outline-none focus:ring-0 placeholder-gray-500 text-gray-900 font-medium"
                    />
                    <button className="bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 p-2.5 sm:p-3 rounded-lg sm:rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg mr-2 touch-manipulation">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Countries View */}
      {viewMode === 'countries' && (
        <main className="mx-auto max-w-7xl px-6 pt-4 pb-4">
          {/* <div className="mb-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
                Select Your Destination
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Choose from our curated list of destinations around the world
            </p>
          </div> */}
          {isLoading ? (
            <div className="flex justify-center items-center py-32">
              <div className="relative">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600"></div>
                <div className="absolute inset-0 animate-ping rounded-full h-16 w-16 border-2 border-blue-400 opacity-20"></div>
              </div>
            </div>
          ) : loadError ? null : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9 gap-3 sm:gap-4">
              {[...new Set([...availableCountries, ...hotels.map(hotel => hotel.country).filter(Boolean)])].map((country) => {
                const hotelCount = getHotelCountByCountry(country);
                return (
                  <div
                    key={country}
                    onClick={() => hotelCount > 0 && handleCountryClick(country)}
                    className={`group relative bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden ${
                      hotelCount === 0 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:-translate-y-1'
                    }`}
                  >
                    <div className="relative h-32 overflow-hidden bg-gradient-to-br from-blue-500 via-indigo-600 to-blue-700">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                      <div className="absolute inset-0 flex flex-col items-center justify-center px-2">
                        <div className="emoji-flag text-3xl mb-1.5 transform group-hover:scale-110 transition-transform duration-300" style={{ fontFamily: 'Arial, Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif' }}>{countryFlags[country] || '🌍'}</div>
                        <h3 className="text-sm font-bold text-white tracking-wide text-center">{country}</h3>
                      </div>
                      {hotelCount > 0 && (
                        <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
                          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </main>
      )}

      {loadError && <div role="alert" className="mx-auto max-w-7xl px-4 sm:px-6 py-8">
        <div className="rounded-xl border border-yellow-200 bg-yellow-50 p-6 text-gray-900">
          <h2 className="text-lg font-semibold">Hotels could not be loaded</h2>
          <p className="mt-2">{loadError}</p>
          <button onClick={retryHotels} className="mt-4 rounded-xl bg-primary px-5 py-3 font-semibold text-white">Try again</button>
        </div>
      </div>}

      {/* Filters Section */}
      {viewMode === 'hotels' && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-4 sm:pt-6">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center justify-center gap-3 bg-gradient-to-r from-yellow-50 to-yellow-100 border-2 border-yellow-200 rounded-xl px-6 py-3 hover:from-yellow-100 hover:to-yellow-200 hover:border-yellow-300 transition-all duration-300 shadow-md hover:shadow-lg touch-manipulation group"
          >
            <svg className="w-5 h-5 text-yellow-600 group-hover:text-yellow-700 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
            </svg>
            <span className="font-semibold text-yellow-800">Filters & Sort</span>
            <svg className={`w-4 h-4 text-yellow-600 transition-transform duration-300 ${showFilters ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <div className="bg-gradient-to-r from-slate-100 to-slate-50 border border-slate-200 rounded-xl px-5 py-3 shadow-md">
              <p className="text-slate-700 font-semibold text-center sm:text-left text-sm sm:text-base flex items-center justify-center sm:justify-start gap-2">
                <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6" />
                </svg>
                <span className="text-yellow-700 font-bold">{filteredHotels.length}</span>
                <span>{filteredHotels.length === 1 ? 'hotel' : 'hotels'} found</span>
              </p>
            </div>
            <div className="relative group">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border-2 border-yellow-200 rounded-xl pl-12 pr-10 py-3 text-sm sm:text-base text-slate-700 font-semibold focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-yellow-300"
              >
                <option value="name">Sort by Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Star Rating</option>
                <option value="featured">Featured First</option>
              </select>
              <svg className="w-5 h-5 text-yellow-600 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
              </svg>
              <svg className="w-4 h-4 text-yellow-600 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {showFilters && (
          <div className="bg-white/95 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-gray-200 p-4 sm:p-6 mb-4 sm:mb-6 shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {/* City Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2 text-gray-700 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                >
                  <option value="">All Cities</option>
                  {getUniqueCities().map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              {/* Country Filter - Only show if no country is selected via URL */}
              {!searchParams.get('country') && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Country</label>
                  <select
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2 text-gray-700 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                  >
                    <option value="">All Countries</option>
                    {getUniqueValues('country').map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                </div>
              )}

              {/* Star Rating Filter */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Star Rating</label>
                <select
                  value={selectedStarRating}
                  onChange={(e) => setSelectedStarRating(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2 text-gray-700 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                >
                  <option value="">All Ratings</option>
                  <option value="5">5 Stars</option>
                  <option value="4">4 Stars</option>
                  <option value="3">3 Stars</option>
                  <option value="2">2 Stars</option>
                  <option value="1">1 Star</option>
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Max Price: {priceRange.max === null ? 'Any price' : `$${priceRange.max}`}
                </label>
                <input
                  type="range"
                  min="0"
                  max="1000"
                  value={priceRange.max ?? 1000}
                  onChange={(e) => { const value = Number(e.target.value); setPriceRange({ ...priceRange, max: value === 1000 ? null : value }); }}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>$0</span>
                  <span>Any price</span>
                </div>
              </div>
            </div>

            {/* Amenities Filter */}
            <div className="mt-4 sm:mt-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2 sm:mb-3">Amenities</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
                {availableAmenities.map(amenity => (
                  <label key={amenity} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedAmenities.includes(amenity)}
                      onChange={() => toggleAmenity(amenity)}
                      className="rounded border-gray-300 text-yellow-600 focus:ring-yellow-500 mr-2"
                    />
                    <span className="text-sm text-gray-700 font-medium">{amenity}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Clear Filters */}
            <div className="mt-4 sm:mt-6 flex justify-stretch sm:justify-end">
              <button
                onClick={clearFilters}
                className="w-full sm:w-auto bg-gradient-to-r from-gray-500 to-gray-600 hover:from-gray-600 hover:to-gray-700 text-white px-6 py-2.5 rounded-xl font-semibold transition-all duration-300 shadow-lg touch-manipulation"
              >
                Clear All Filters
              </button>
            </div>
          </div>
        )}
      </section>
      )}

      {/* Hotels Section */}
      {viewMode === 'hotels' && !loadError && (
        <main className="mx-auto max-w-7xl px-4 sm:px-6 pt-3 sm:pt-4 pb-4">
        <div className="mb-8 text-center">
          {/* <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-900 bg-clip-text text-transparent">
              {searchTerm || selectedCity || selectedCountry || selectedStarRating || selectedAmenities.length > 0 ? '' : 'All Properties'}
            </span>
          </h2> */}
          {/* <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            {filteredHotels.length === hotels.length 
              ? `Browse all ${hotels.length} properties`
              : `Showing ${filteredHotels.length} of ${hotels.length} properties`
            }
          </p> */}
        </div>
        {isLoading ? (
          <div className="flex justify-center items-center py-32">
            <div className="relative">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-yellow-200 border-t-yellow-600"></div>
              <div className="absolute inset-0 animate-ping rounded-full h-16 w-16 border-2 border-yellow-400 opacity-20"></div>
            </div>
          </div>
        ) : (
          <>
            {filteredHotels.length === 0 ? (
              <div className="text-center py-32">
                <div className="text-gray-400 mb-6">
                  <svg className="w-20 h-20 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-700 mb-3">No hotels found</h3>
                <p className="text-gray-500 mb-8">Try adjusting your search or explore our complete collection</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
                {filteredHotels.map((hotel) => {
                  const allAmenities = [
                    ...(hotel.facilities?.general || []),
                    ...(hotel.facilities?.foodLeisure || []),
                    ...(hotel.facilities?.businessFamily || [])
                  ];
                  const isAmenitiesExpanded = expandedAmenities.has(hotel.id);
                  const isRoomTypesExpanded = expandedRoomTypes.has(hotel.id);
                  
                  return (
                    <div
                      key={hotel.id}
                      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden cursor-pointer transform hover:-translate-y-2"
                    >
                      {/* Hotel Image */}
                      <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                        <img 
                          src="/360-3608307_placeholder-hotel-house.png" 
                          alt={hotel.name}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent">
                          {hotel.featured && (
                            <div className="absolute top-4 left-4">
                              <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-lg">
                                ✨ FEATURED
                              </div>
                            </div>
                          )}
                          {hotel.starRating && (
                            <div className="absolute bottom-4 left-4">
                              <div className="flex items-center gap-1 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-xl shadow-lg">
                                {[...Array(hotel.starRating)].map((_, i) => (
                                  <svg key={i} className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                  </svg>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="p-4 sm:p-6 md:p-8">
                        <div className="mb-6">
                          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-yellow-600 transition-colors leading-tight">
                            {hotel.name}
                          </h3>
                          {hotel.brand && (
                            <p className="text-yellow-600 text-sm font-semibold tracking-wide">{hotel.brand}</p>
                          )}
                        </div>
                        <div className="space-y-3 mb-6">
                          <div className="flex items-center text-gray-600">
                            <div className="w-5 h-5 mr-3 text-yellow-500">
                              <svg fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                              </svg>
                            </div>
                            <span className="text-sm font-medium">{hotel.city}, {hotel.country}</span>
                          </div>
                          <div className="flex items-center text-gray-600">
                            <div className="w-5 h-5 mr-3 text-yellow-500">
                              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                            </div>
                            <span className="text-sm font-semibold text-yellow-600">{getPriceRange(hotel)} / night</span>
                          </div>
                        </div>
                        
                        {allAmenities.length > 0 && (
                          <div className="mb-6">
                            <div className="flex flex-wrap gap-2">
                              {(isAmenitiesExpanded ? allAmenities : allAmenities.slice(0, 3)).map((facility, idx) => (
                                <span
                                  key={idx}
                                  className="text-xs bg-gradient-to-r from-yellow-50 to-yellow-100 text-yellow-800 px-3 py-1 rounded-full font-medium border border-yellow-200"
                                >
                                  {facility}
                                </span>
                              ))}
                              {allAmenities.length > 3 && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleAmenitiesExpanded(hotel.id);
                                  }}
                                  className="text-xs text-yellow-600 font-medium hover:text-yellow-800 hover:underline"
                                >
                                  {isAmenitiesExpanded 
                                    ? 'Show less' 
                                    : `+${allAmenities.length - 3} more amenities`
                                  }
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                        
                        {hotel.roomTypes && hotel.roomTypes.length > 0 && (
                          <div className="mb-6">
                            <p className="text-sm font-semibold text-gray-700 mb-2">Available Rooms:</p>
                            <div className="space-y-1">
                              {(isRoomTypesExpanded ? hotel.roomTypes : hotel.roomTypes.slice(0, 2)).map(room => (
                                <div key={room.id} className="flex justify-between text-sm">
                                  <span className="text-gray-700">{room.name}</span>
                                  <span className="text-yellow-600 font-semibold">USD {room.basePrice}</span>
                                </div>
                              ))}
                              {hotel.roomTypes.length > 2 && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    toggleRoomTypesExpanded(hotel.id);
                                  }}
                                  className="text-xs text-yellow-600 font-medium hover:text-yellow-800 hover:underline"
                                >
                                  {isRoomTypesExpanded 
                                    ? 'Show less' 
                                    : `+${hotel.roomTypes.length - 2} more room types`
                                  }
                                </button>
                              )}
                            </div>
                          </div>
                        )}
                        
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleExploreProperty(hotel.id);
                          }}
                          className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-slate-900 px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                        >
                          Explore Property →
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>
      )}
    </div>
  );
}

function HotelsRoute() {
  const searchParams = useSearchParams();
  return <HotelsPageContent key={searchParams.toString()} />;
}

export default function HotelsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50 flex items-center justify-center">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-yellow-200 border-t-yellow-600"></div>
          <div className="absolute inset-0 animate-ping rounded-full h-16 w-16 border-2 border-yellow-400 opacity-20"></div>
        </div>
      </div>
    }>
      <HotelsRoute />
    </Suspense>
  );
}