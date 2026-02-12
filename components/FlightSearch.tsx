'use client';

import { useState } from 'react';
import { getConfig } from '@/lib/config';

const config = getConfig();

interface FlightSearchProps {
  onSearch?: (searchData: any) => void;
}

export default function FlightSearch({ onSearch }: FlightSearchProps) {
  const [tripType, setTripType] = useState('roundtrip');
  const [departureCity, setDepartureCity] = useState('');
  const [arrivalCity, setArrivalCity] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState({
    adults: 1,
    children: 0,
    infants: 0
  });
  const [travelClass, setTravelClass] = useState('economy');
  const [showPassengers, setShowPassengers] = useState(false);

  const handleSearch = () => {
    const searchData = {
      tripType,
      departureCity,
      arrivalCity,
      departureDate,
      returnDate: tripType === 'roundtrip' ? returnDate : null,
      passengers,
      travelClass,
    };
    
    if (onSearch) {
      onSearch(searchData);
    } else {
      console.log('Search data:', searchData);
      alert('Flight search functionality will be implemented with your flight API integration.');
    }
  };

  const totalPassengers = passengers.adults + passengers.children + passengers.infants;

  return (
    <div className="relative">
      {/* Main Container */}
      <div className="relative bg-white rounded-2xl sm:rounded-[2rem] shadow-2xl shadow-black/20 overflow-hidden max-w-6xl mx-auto">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-4 sm:px-6 md:px-8 py-6 sm:py-8">
          {/* Decorative elements */}
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/5 via-transparent to-yellow-400/5"></div>
          <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-yellow-400/30 to-transparent"></div>
          <div className="absolute top-0 right-1/4 w-1 h-full bg-gradient-to-b from-yellow-400/30 to-transparent"></div>
          
          <div className="relative text-center">
            <div className="inline-flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <div className="w-6 sm:w-8 h-px bg-yellow-400"></div>
              <span className="text-yellow-400 text-xs sm:text-sm font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase">Connecting You to the World</span>
              <div className="w-6 sm:w-8 h-px bg-yellow-400"></div>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">Flight Search</h2>
            <p className="text-gray-300 text-xs sm:text-sm">Discover your next extraordinary journey</p>
          </div>
        </div>

        {/* Form Content */}
        <div className="p-4 sm:p-6 md:p-8 space-y-6 sm:space-y-8">
          {/* Trip Type Selection */}
          <div className="flex justify-center">
            <div className="inline-flex flex-col sm:flex-row bg-gray-100 rounded-xl sm:rounded-2xl p-1.5 sm:p-2 w-full sm:w-auto">
              {[
                { value: 'roundtrip', label: 'Round Trip', icon: '⇄' },
                { value: 'oneway', label: 'One Way', icon: '→' },
                { value: 'multicity', label: 'Multi City', icon: '✈' }
              ].map((option) => (
                <label key={option.value} className="relative cursor-pointer flex-1 sm:flex-none">
                  <input
                    type="radio"
                    name="tripType"
                    value={option.value}
                    checked={tripType === option.value}
                    onChange={(e) => setTripType(e.target.value)}
                    className="sr-only"
                  />
                  <div className={`flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl font-medium transition-all duration-300 ${
                    tripType === option.value
                      ? 'bg-white shadow-lg text-slate-800 transform scale-105'
                      : 'text-gray-600 hover:text-slate-800'
                  }`}>
                    <span className="text-base sm:text-lg">{option.icon}</span>
                    <span className="text-sm sm:text-base">{option.label}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Search Fields Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* From */}
            <div className="group">
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                From
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Departure city"
                  value={departureCity}
                  onChange={(e) => setDepartureCity(e.target.value)}
                  className="w-full h-12 sm:h-14 px-4 bg-white border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 outline-none transition-colors text-gray-800 placeholder:text-gray-400 font-medium text-sm sm:text-base"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-yellow-400 transition-colors">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* To */}
            <div className="group">
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                To
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Destination city"
                  value={arrivalCity}
                  onChange={(e) => setArrivalCity(e.target.value)}
                  className="w-full h-12 sm:h-14 px-4 bg-white border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 outline-none transition-colors text-gray-800 placeholder:text-gray-400 font-medium text-sm sm:text-base"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-yellow-400 transition-colors">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Departure Date */}
            <div className="group">
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                Departure
              </label>
              <input
                type="date"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full h-12 sm:h-14 px-4 bg-white border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 outline-none transition-colors text-gray-800 font-medium text-sm sm:text-base"
              />
            </div>

            {/* Return Date */}
            {tripType === 'roundtrip' ? (
              <div className="group">
                <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                  Return
                </label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  min={departureDate || new Date().toISOString().split('T')[0]}
                  className="w-full h-12 sm:h-14 px-4 bg-white border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 outline-none transition-colors text-gray-800 font-medium text-sm sm:text-base"
                />
              </div>
            ) : (
              <div></div>
            )}
          </div>

          {/* Passengers and Class Row */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            {/* Passengers */}
            <div className="flex-1">
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                Passengers
              </label>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowPassengers(!showPassengers)}
                  className="w-full h-12 sm:h-14 px-4 bg-white border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 outline-none transition-colors text-gray-800 font-medium flex items-center justify-between hover:border-gray-300 text-sm sm:text-base touch-manipulation"
                >
                  <span>{totalPassengers} {totalPassengers === 1 ? 'Passenger' : 'Passengers'}</span>
                  <svg className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform ${showPassengers ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Passenger Dropdown */}
                {showPassengers && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border-2 border-gray-100 z-30 p-6 animate-in slide-in-from-top-2 duration-200">
                    <div className="space-y-4">
                      {[
                        { key: 'adults', label: 'Adults', sublabel: '12+ years', min: 1 },
                        { key: 'children', label: 'Children', sublabel: '2-11 years', min: 0 },
                        { key: 'infants', label: 'Infants', sublabel: '0-2 years', min: 0 }
                      ].map(({ key, label, sublabel, min }) => (
                        <div key={key} className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-gray-800">{label}</div>
                            <div className="text-sm text-gray-500">{sublabel}</div>
                          </div>
                          <div className="flex items-center gap-4">
                            <button
                              type="button"
                              onClick={() => setPassengers(p => ({ ...p, [key]: Math.max(min, p[key as keyof typeof p] - 1) }))}
                              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-yellow-400 transition-colors flex items-center justify-center text-gray-600 hover:text-white"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                              </svg>
                            </button>
                            <span className="w-8 text-center font-bold text-gray-800">{passengers[key as keyof typeof passengers]}</span>
                            <button
                              type="button"
                              onClick={() => setPassengers(p => ({ ...p, [key]: p[key as keyof typeof p] + 1 }))}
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
                      onClick={() => setShowPassengers(false)}
                      className="w-full mt-6 bg-slate-800 hover:bg-yellow-400 text-white font-bold py-3 rounded-xl transition-colors"
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Class */}
            <div className="flex-1">
              <label className="block text-xs sm:text-sm font-semibold text-gray-700 mb-2 uppercase tracking-wide">
                Class
              </label>
              <div className="relative">
                <select
                  value={travelClass}
                  onChange={(e) => setTravelClass(e.target.value)}
                  className="w-full h-12 sm:h-14 px-4 pr-12 bg-white border-2 border-gray-200 rounded-xl focus:border-yellow-400 focus:ring-0 outline-none transition-colors text-gray-800 font-medium appearance-none cursor-pointer text-sm sm:text-base"
                >
                  <option value="economy">🎫 Economy</option>
                  <option value="premium">🎯 Premium Economy</option>
                  <option value="business">💼 Business class</option>
                  <option value="first">✈️ First class</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Search Button */}
          <div className="pt-4 text-center">
            <button
              onClick={handleSearch}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white font-bold px-8 sm:px-12 py-4 sm:py-5 rounded-xl sm:rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl shadow-yellow-400/25 text-base sm:text-lg tracking-wide touch-manipulation"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              SEARCH FLIGHTS
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <p className="text-center text-gray-500 text-xs sm:text-sm mt-3 px-4">
              ✨ Best prices guaranteed • 🛡️ Flexible booking • 24/7 Support
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}