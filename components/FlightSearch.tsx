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
  const [travelClass, setTravelClass] = useState('business');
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
    <div className="bg-white/95 backdrop-blur-md rounded-3xl p-8 max-w-6xl mx-auto shadow-xl border border-white/20">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-2">
          Premium Flight Search
        </h2>
        <div className="w-16 h-0.5 bg-yellow-600 mx-auto"></div>
      </div>
      
      {/* Trip Type Selection */}
      <div className="flex flex-wrap justify-center gap-6 mb-8">
        {[
          { value: 'roundtrip', label: 'Round Trip' },
          { value: 'oneway', label: 'One Way' },
          { value: 'multicity', label: 'Multi City' }
        ].map((option) => (
          <label key={option.value} className="flex items-center group cursor-pointer">
            <input
              type="radio"
              name="tripType"
              value={option.value}
              checked={tripType === option.value}
              onChange={(e) => setTripType(e.target.value)}
              className="sr-only"
            />
            <div className={`relative flex items-center px-6 py-3 rounded-full border-2 transition-all duration-300 ${
              tripType === option.value
                ? 'border-yellow-500 bg-yellow-500 text-gray-900 shadow-lg'
                : 'border-gray-300 text-gray-700 hover:border-yellow-500/50 hover:bg-yellow-500/5'
            }`}>
              <span className="font-medium">{option.label}</span>
            </div>
          </label>
        ))}
      </div>

      {/* Search Form */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Departure City */}
        <div className="relative group">
          <label className="block text-sm font-medium text-gray-700 mb-2 transition-colors group-focus-within:text-yellow-600">
            Departing From
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Enter departure city"
              value={departureCity}
              onChange={(e) => setDepartureCity(e.target.value)}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 bg-white/80 backdrop-blur-sm text-gray-900 placeholder:text-gray-500"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="relative group">
          <label className="block text-sm font-medium text-gray-700 mb-2 transition-colors group-focus-within:text-yellow-600">
            Destination
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Enter destination city"
              value={arrivalCity}
              onChange={(e) => setArrivalCity(e.target.value)}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 bg-white/80 backdrop-blur-sm text-gray-900 placeholder:text-gray-500"
            />
            <div className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Departure Date */}
        <div className="relative group">
          <label className="block text-sm font-medium text-gray-700 mb-2 transition-colors group-focus-within:text-yellow-600">
            Departure
          </label>
          <input
            type="date"
            value={departureDate}
            onChange={(e) => setDepartureDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 bg-white/80 backdrop-blur-sm text-gray-900"
          />
        </div>

        {/* Return Date */}
        {tripType === 'roundtrip' && (
          <div className="relative group">
            <label className="block text-sm font-medium text-gray-700 mb-2 transition-colors group-focus-within:text-yellow-600">
              Return
            </label>
            <input
              type="date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              min={departureDate || new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 transition-all duration-300 bg-white/80 backdrop-blur-sm text-gray-900"
            />
          </div>
        )}

        {/* Passengers & Class */}
      <div className="lg:col-span-4 flex justify-center">
          <div className="grid grid-cols-2 gap-4 max-w-md w-full">

          {/* Passengers */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Travelers
            </label>
            <button
              type="button"
              onClick={() => setShowPassengers(!showPassengers)}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl text-left focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 bg-white/80 backdrop-blur-sm transition-all duration-300 hover:border-gray-300 text-gray-900"
            >
              <div className="flex justify-between items-center">
                <span className="text-gray-900">{totalPassengers} {totalPassengers === 1 ? 'Guest' : 'Guests'}</span>
                <svg className={`w-4 h-4 transition-transform text-gray-600 ${showPassengers ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>

            {/* Passengers Dropdown */}
            {showPassengers && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-md border-2 border-gray-200 rounded-xl shadow-luxury z-20 p-6">
                <div className="space-y-6">
                  {[
                    { key: 'adults', label: 'Adults', min: 1 },
                    { key: 'children', label: 'Children (2-11)', min: 0 },
                    { key: 'infants', label: 'Infants (0-2)', min: 0 }
                  ].map(({ key, label, min }) => (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">{label}</span>
                      <div className="flex items-center space-x-3">
                        <button
                          type="button"
                          onClick={() => setPassengers(p => ({ ...p, [key]: Math.max(min, p[key as keyof typeof p] - 1) }))}
                          className="w-10 h-10 rounded-full border-2 border-yellow-500/30 flex items-center justify-center hover:border-yellow-500 hover:bg-yellow-500/10 transition-all duration-200"
                        >
                          <svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                          </svg>
                        </button>
                        <span className="w-8 text-center font-semibold text-gray-900">{passengers[key as keyof typeof passengers]}</span>
                        <button
                          type="button"
                          onClick={() => setPassengers(p => ({ ...p, [key]: p[key as keyof typeof p] + 1 }))}
                          className="w-10 h-10 rounded-full border-2 border-yellow-500/30 flex items-center justify-center hover:border-yellow-500 hover:bg-yellow-500/10 transition-all duration-200"
                        >
                          <svg className="w-4 h-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                  className="w-full bg-yellow-500 hover:bg-yellow-400 text-gray-900 py-3 px-6 rounded-xl font-semibold mt-6 transition-all duration-300"
                >
                  Confirm
                </button>
              </div>
            )}
          </div>

          {/* Travel Class */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Class
            </label>
            <select
              value={travelClass}
              onChange={(e) => setTravelClass(e.target.value)}
              className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/20 bg-white/80 backdrop-blur-sm transition-all duration-300 appearance-none text-gray-900"
            >
              <option value="first">First Class</option>
              <option value="business">Business</option>
              <option value="premium">Premium Economy</option>
              <option value="economy">Economy</option>
            </select>
          </div>
        </div>
           </div>
      </div>

      {/* Search Button */}
      <div className="text-center">
        <button
          onClick={handleSearch}
          className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 px-12 py-4 rounded-2xl text-lg font-semibold tracking-wide inline-flex items-center gap-3 group transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
        >
          <span>Search Flights</span>
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>
    </div>
  );
}