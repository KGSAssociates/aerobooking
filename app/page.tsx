'use client';

import { useRouter } from 'next/navigation';
import FlightSearch from "@/components/FlightSearch";
import { getConfig } from "@/lib/config";

const config = getConfig();

export default function Home() {
  const router = useRouter();
  return (
    <div className="min-h-screen">
      {/* Hero Section - Elegant Design */}
      <section 
        className="relative min-h-[8vh] flex items-center justify-center bg-cover bg-center bg-no-repeat py-6 sm:py-8 md:py-12"
        style={{ 
          backgroundImage: `linear-gradient(rgba(26, 26, 46, 0.7), rgba(22, 33, 62, 0.8)), url(${config.style.backgroundImages.homePage})`
        }}
      >
        {/* Elegant overlay pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.3) 0%, transparent 50%),
                             radial-gradient(circle at 80% 20%, rgba(212, 175, 55, 0.2) 0%, transparent 50%),
                             radial-gradient(circle at 20% 80%, rgba(212, 175, 55, 0.2) 0%, transparent 50%)`
          }}></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center text-white mb-6 sm:mb-8 animate-fade-in">
            <div className="mb-4 sm:mb-6">
              {/* <span className="inline-block px-6 py-3 bg-white/20 border border-yellow-400/50 rounded-full text-yellow-400 text-sm font-bold tracking-widest uppercase mb-8 backdrop-blur-sm">
                ✈️ Luxury Travel Experience
              </span> */}
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif font-bold mb-4 sm:mb-6 leading-tight text-white px-2">
              Elevate Your <span className="bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent">Journey</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 max-w-3xl mx-auto font-light text-gray-200 leading-relaxed px-4">
              Book flights and hotels easily and comfortably. From great seats to luxury stays, your journey starts here.
            </p>
          </div>
          
          {/* Tab Navigation */}
          <div className="flex justify-center mb-4 sm:mb-6 animate-fade-in px-2">
            <div className="inline-flex bg-white/10 backdrop-blur-lg rounded-xl sm:rounded-2xl p-1 sm:p-1.5 border border-white/30 shadow-2xl w-full sm:w-auto max-w-md">
              <button
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 sm:gap-2.5 px-6 sm:px-10 py-3 sm:py-3.5 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm transition-all duration-300 bg-gradient-to-r from-yellow-400 to-yellow-500 text-slate-900 shadow-lg hover:shadow-xl hover:from-yellow-300 hover:to-yellow-400 touch-manipulation"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                </svg>
                <span>Flights</span>
              </button>
              <button
                onClick={() => router.push('/hotel')}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 sm:gap-2.5 px-6 sm:px-10 py-3 sm:py-3.5 rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm transition-all duration-300 text-gray-200 hover:text-white hover:bg-white/10 touch-manipulation"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3L2 9v12h20V9L12 3zm6 16h-3v-5H9v5H6v-9l6-4.5 6 4.5v9z"/>
                </svg>
                <span>Hotels</span>
              </button>
            </div>
          </div>

          {/* Flight Search Component */}
          <div className="animate-slide-up">
            <FlightSearch />
          </div>


        </div>

        {/* Floating elements for luxury feel */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-luxury-light">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16 md:mb-20">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4 sm:mb-6">
              Luxury Travel Services
            </h2>
            <div className="w-16 sm:w-24 h-1 bg-yellow-600 mx-auto mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto font-light px-4">
              Curated exclusively for discerning travelers who appreciate the finest in aviation excellence
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-12">
            {[
              {
                icon: (
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ),
                title: "First Class Excellence",
                description: "Access to first-class and business class seats with priority booking and exclusive airline partnerships."
              },
              {
                icon: (
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                ),
                title: "Concierge Service",
                description: "Dedicated personal travel concierge available 24/7 for bookings, changes, and exclusive travel arrangements."
              },
              {
                icon: (
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                ),
                title: "Exclusive Access",
                description: "Private jet charters, VIP airport lounges, and access to invitation-only travel experiences worldwide."
              }
            ].map((service, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
                  <div className="text-yellow-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Flight Offers */}
      <section className="py-12 sm:py-16 md:py-24 bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16 md:mb-20">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 sm:mb-6">
              Curated Routes
            </h2>
            <div className="w-16 sm:w-24 h-1 bg-yellow-400 mx-auto mb-4 sm:mb-6"></div>
            <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto font-light px-4">
              Handpicked destinations and exclusive deals for the sophisticated traveler
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              { from: "New York", to: "London", price: "2,850", originalPrice: "3,200", discount: "First Class", class: "Business" },
              { from: "Dubai", to: "Tokyo", price: "1,950", originalPrice: "2,400", discount: "Exclusive", class: "First" },
              { from: "Paris", to: "Singapore", price: "3,200", originalPrice: "3,800", discount: "Luxury", class: "First" },
              { from: "Sydney", to: "Los Angeles", price: "2,100", originalPrice: "2,650", discount: "Business", class: "Business" },
              { from: "London", to: "Dubai", price: "1,750", originalPrice: "2,200", discount: "Special", class: "Business" },
              { from: "Miami", to: "Rome", price: "2,950", originalPrice: "3,500", discount: "First Class", class: "First" },
            ].map((offer, index) => (
              <div key={index} className="group">
                <div className="bg-white/95 backdrop-blur-md rounded-2xl p-8 hover:transform hover:scale-105 transition-all duration-500 border border-white/20">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-serif font-bold mb-2 text-gray-900">
                        {offer.from} → {offer.to}
                      </h3>
                      <span className="text-yellow-600 text-sm font-medium tracking-wide uppercase">
                        {offer.class} Class
                      </span>
                    </div>
                    <span className="bg-yellow-500 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                      {offer.discount}
                    </span>
                  </div>
                  
                  <div className="mb-6">
                    <p className="text-gray-500 text-sm line-through mb-1">
                      ${offer.originalPrice}
                    </p>
                    <p className="text-3xl font-bold text-yellow-600 mb-2">
                      ${offer.price}
                    </p>
                    <p className="text-gray-600 text-sm">per person</p>
                  </div>
                  
                  <button className="w-full bg-yellow-500 hover:bg-yellow-400 text-gray-900 py-3 px-6 rounded-xl font-semibold tracking-wide transition-all duration-300 hover:shadow-lg">
                    Reserve Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16 md:mb-20">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4 sm:mb-6">
              What Our Elite Clients Say
            </h2>
            <div className="w-16 sm:w-24 h-1 bg-yellow-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            {[
              {
                quote: "AeroBooking transformed my business travel. The attention to detail and exceptional service is unmatched.",
                author: "James Richardson",
                title: "CEO, Global Ventures",
                rating: 5
              },
              {
                quote: "From booking to boarding, every aspect was seamless. True luxury travel at its finest.",
                author: "Isabella Chen",
                title: "Luxury Travel Blogger",
                rating: 5
              },
              {
                quote: "The concierge service exceeded all expectations. They made the impossible, possible.",
                author: "Marcus Thompson",
                title: "Investment Director",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 shadow-lg">
                <div className="flex text-yellow-500 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                    </svg>
                  ))}
                </div>
                <blockquote className="text-gray-700 text-lg font-light leading-relaxed mb-6 italic">
                  "{testimonial.quote}"
                </blockquote>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.author}</div>
                  <div className="text-gray-500 text-sm">{testimonial.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
