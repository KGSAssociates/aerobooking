'use client';

import { useRouter } from 'next/navigation';
import { getConfig } from '@/lib/config';

const config = getConfig();

export default function HotelsWelcomePage() {
  const router = useRouter();

  const destinations = [
    { name: 'Sri Lanka', flag: '🇱🇰' },
    { name: 'India', flag: '🇮🇳' },
    { name: 'Maldives', flag: '🇲🇻' },
    { name: 'United Arab Emirates', flag: '🇦🇪' },
    { name: 'Seychelles', flag: '🇸🇨' },
    { name: 'United States', flag: '🇺🇸' },
    { name: 'United Kingdom', flag: '🇬🇧' },
    { name: 'Singapore', flag: '🇸🇬' },
    { name: 'Thailand', flag: '🇹🇭' },
    { name: 'Vietnam', flag: '🇻🇳' },
    { name: 'Turkey', flag: '🇹🇷' },
    { name: 'Kenya', flag: '🇰🇪' },
    { name: 'Uganda', flag: '🇺🇬' },
    { name: 'Tanzania', flag: '🇹🇿' },
    { name: 'Germany', flag: '🇩🇪' },
    { name: 'France', flag: '🇫🇷' },
    { name: 'Italy', flag: '🇮🇹' }
  ];

  const handleCountryClick = (country: string) => {
    router.push(`/hotels?country=${encodeURIComponent(country)}`);
  };

  return (
    <div className="min-h-screen">
      <section 
        className="relative min-h-[8vh] flex items-center justify-center bg-cover bg-center bg-no-repeat py-4"
        style={{ 
          backgroundImage: `linear-gradient(rgba(26, 26, 46, 0.7), rgba(22, 33, 62, 0.8)), url(/hotel.jpg)`
        }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(212, 175, 55, 0.2) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(212, 175, 55, 0.2) 0%, transparent 50%)`
          }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center text-white mb-8 animate-fade-in">
            <div className="mb-6">
            </div>
            <h1 className="text-3xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight text-white">
              Elevate Your <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">Journey</span>
            </h1>

            <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto font-light text-gray-200 leading-relaxed">
              Book flights and hotels easily and comfortably. From great seats to luxury stays, your journey starts here.
            </p>
          </div>
          
          {/* Tab Navigation */}
          <div className="flex justify-center mb-6 animate-fade-in">
            <div className="inline-flex bg-white/10 backdrop-blur-lg rounded-2xl p-1.5 border border-white/30 shadow-2xl">
              <button
                onClick={() => router.push('/')}
                className="flex items-center gap-2.5 px-10 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 text-gray-200 hover:text-white hover:bg-white/10"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                </svg>
                <span>Flights</span>
              </button>
              <button
                className="flex items-center gap-2.5 px-10 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 shadow-lg hover:shadow-xl hover:from-yellow-300 hover:to-yellow-400"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3L2 9v12h20V9L12 3zm6 16h-3v-5H9v5H6v-9l6-4.5 6 4.5v9z"/>
                </svg>
                <span>Hotels</span>
              </button>
            </div>
          </div>

          {/* Content for Hotels Tab */}
          <div className="animate-slide-up">
            <div className="relative bg-white rounded-[2rem] shadow-2xl shadow-black/20 overflow-hidden max-w-6xl mx-auto">
              <div className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 px-8 py-8">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/5 via-transparent to-yellow-400/5"></div>
                <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-yellow-400/30 to-transparent"></div>
                <div className="absolute top-0 right-1/4 w-1 h-full bg-gradient-to-b from-yellow-400/30 to-transparent"></div>
                
                <div className="relative text-center">
                  <div className="inline-flex items-center gap-3 mb-4">
                    <div className="w-8 h-px bg-yellow-400"></div>
                    <span className="text-yellow-400 text-sm font-bold tracking-[0.2em] uppercase">Discover Excellence</span>
                    <div className="w-8 h-px bg-yellow-400"></div>
                  </div>
                  <h2 className="text-4xl font-bold text-white mb-2">Hotel Destinations</h2>
                  <p className="text-gray-300 text-sm">Experience the world's finest accommodations</p>
                </div>
              </div>

              <div className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  {[
                    { icon: '🏨', number: '75+', label: 'Luxury Properties' },
                    { icon: '🌍', number: '17', label: 'Global Destinations' },
                    { icon: '⭐', number: '24/7', label: 'Concierge Service' }
                  ].map((stat, index) => (
                    <div key={index} className="bg-gradient-to-br from-slate-50 to-gray-100 border border-gray-200 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300">
                      <div className="text-4xl mb-3">{stat.icon}</div>
                      <div className="text-3xl font-bold text-yellow-600 mb-2">{stat.number}</div>
                      <div className="text-sm text-gray-700 font-semibold uppercase tracking-wide">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Select Your <span className="bg-gradient-to-r from-yellow-600 to-yellow-500 bg-clip-text text-transparent">Destination</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose from our curated list of destinations and discover the finest hotels around the world.
            </p>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-7 lg:grid-cols-9 gap-6 max-w-7xl mx-auto">
            {destinations.map((destination) => (
              <button
                key={destination.name}
                onClick={() => handleCountryClick(destination.name)}
                className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-2 border-2 border-gray-100 hover:border-yellow-400"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-700 to-slate-900 opacity-90 group-hover:opacity-100 transition-opacity"></div>
                
                <div className="relative p-6 flex flex-col items-center justify-center min-h-[140px]">
                  <div className="emoji-flag text-5xl mb-3 transform group-hover:scale-110 transition-transform duration-300" style={{ fontFamily: 'Arial, Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, sans-serif' }}>
                    {destination.flag}
                  </div>
                  <h3 className="text-sm font-bold text-white text-center leading-tight">
                    {destination.name}
                  </h3>
                  
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
