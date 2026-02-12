'use client';

import { useState } from 'react';

interface HotelSearchProps {
  onSearch?: (searchData: any) => void;
}

export default function HotelSearch({ onSearch }: HotelSearchProps) {
  const [destination, setDestination] = useState('');
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [guests, setGuests] = useState({
    adults: 2,
    children: 0,
    rooms: 1
  });
  const [showGuests, setShowGuests] = useState(false);

  const handleSearch = () => {
    const searchData = {
      destination,
      checkInDate,
      checkOutDate,
      guests,
    };
    
    if (onSearch) {
      onSearch(searchData);
    } else {
      console.log('Hotel search data:', searchData);
      alert('Hotel search functionality will be implemented with your hotel API integration.');
    }
  };

  const totalGuests = guests.adults + guests.children;

  return (
    <div className="relative">
      {/* Main Container */}
      <div className="relative bg-white rounded-[2rem] shadow-2xl shadow-black/20 overflow-hidden max-w-6xl mx-auto">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-8 py-8">
          {/* Decorative elements */}
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/5 via-transparent to-yellow-400/5"></div>
          <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-yellow-400/30 to-transparent"></div>
          <div className="absolute top-0 right-1/4 w-1 h-full bg-gradient-to-b from-yellow-400/30 to-transparent"></div>
          
          <div className="relative text-center">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-yellow-400"></div>
              <span className="text-yellow-400 text-sm font-bold tracking-[0.2em] uppercase">Find Your Perfect Stay</span>
              <div className="w-8 h-px bg-yellow-400"></div>
            </div>
            <h2 className="text-4xl font-bold text-white mb-2">Hotel Search</h2>
            <p className="text-gray-300 text-sm">Discover amazing hotels worldwide</p>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-8 space-y-8">
          {/* Search Fields Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Destination */}
            <div className="group lg:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                Destination
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Where are you going?"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full h-14 px-4 bg-white border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 outline-none transition-colors text-gray-800 placeholder:text-gray-400 font-medium"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-yellow-400 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Check-in Date */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                Check-in
              </label>
              <input
                type="date"
                value={checkInDate}
                onChange={(e) => setCheckInDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full h-14 px-4 bg-white border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 outline-none transition-colors text-gray-800 font-medium"
              />
            </div>

            {/* Check-out Date */}
            <div className="group">
              <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                Check-out
              </label>
              <input
                type="date"
                value={checkOutDate}
                onChange={(e) => setCheckOutDate(e.target.value)}
                min={checkInDate || new Date().toISOString().split('T')[0]}
                className="w-full h-14 px-4 bg-white border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 outline-none transition-colors text-gray-800 font-medium"
              />
            </div>
          </div>

          {/* Guests and Rooms Row */}
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Guests */}
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                Guests & Rooms
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowGuests(!showGuests)}
                  className="w-full h-14 px-4 bg-white border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 outline-none transition-colors text-gray-800 font-medium flex items-center justify-between hover:border-gray-300"
                >
                  <span>{totalGuests} {totalGuests === 1 ? 'Guest' : 'Guests'}, {guests.rooms} {guests.rooms === 1 ? 'Room' : 'Rooms'}</span>
                  <svg className={`w-5 h-5 transition-transform ${showGuests ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Guest Dropdown */}
                {showGuests && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border-2 border-gray-100 z-30 p-6 animate-in slide-in-from-top-2 duration-200">
                    <div className="space-y-4">
                      {[
                        { key: 'adults', label: 'Adults', sublabel: '18+ years', min: 1 },
                        { key: 'children', label: 'Children', sublabel: '0-17 years', min: 0 },
                        { key: 'rooms', label: 'Rooms', sublabel: '', min: 1 }
                      ].map(({ key, label, sublabel, min }) => (
                        <div key={key} className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-gray-800">{label}</div>
                            {sublabel && <div className="text-sm text-gray-500">{sublabel}</div>}
                          </div>
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => setGuests(g => ({ ...g, [key]: Math.max(min, g[key as keyof typeof g] - 1) }))}
                              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-yellow-400 transition-colors flex items-center justify-center text-gray-600 hover:text-white"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                              </svg>
                            </button>
                            <span className="w-8 text-center font-bold text-gray-800">{guests[key as keyof typeof guests]}</span>
                            <button
                              type="button"
                              onClick={() => setGuests(g => ({ ...g, [key]: g[key as keyof typeof g] + 1 }))}
                              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-yellow-400 transition-colors flex items-center justify-center text-gray-600 hover:text-white"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowGuests(false)}
                      className="w-full mt-6 bg-slate-800 hover:bg-yellow-400 text-white font-bold py-3 rounded-xl transition-colors"
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Search Button */}
          <div className="pt-4 text-center">
            <button
              onClick={handleSearch}
              className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white font-bold px-12 py-5 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-yellow-400/25 text-lg tracking-wide"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              SEARCH HOTELS
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <p className="text-center text-gray-500 text-sm mt-3">
              ✨ Best rates guaranteed • 🛡️ Free cancellation • 24/7 Support
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
