'use client';

import { getConfig } from '@/lib/config';
import Link from 'next/link';
import Logo from './Logo';

const config = getConfig();

export default function Footer() {
  return (
    <footer className="bg-gray-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 20%, rgba(212, 175, 55, 0.3) 0%, transparent 50%),
                           radial-gradient(circle at 80% 80%, rgba(212, 175, 55, 0.2) 0%, transparent 50%)`
        }}></div>
      </div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              {/* Always show text logo for better visibility */}
              <div className="text-white">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="relative">
                      <svg className="w-10 h-10 text-yellow-500 drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                      </svg>
                      <div className="absolute inset-0 -z-10">
                        <svg className="w-10 h-10 text-yellow-400 opacity-30 blur-sm" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                        </svg>
                      </div>
                    </div>
                    <div className="absolute -top-1 -right-1">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-serif font-bold text-white text-3xl leading-tight tracking-wide">
                      {config.setup.companyName}
                    </span>
                    <span className="text-yellow-400 font-light uppercase tracking-[0.2em] text-xs">
                      Connecting You to the World
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 text-lg leading-relaxed max-w-md">
              {config.content.aboutUs.description}
            </p>
            <p className="text-gray-400">
              All rights reserved to {config.setup.companyName}
            </p>
          </div>

          {/* Our Services */}
          <div>
            <h6 className="font-serif font-semibold text-xl mb-6 text-white">Our Services</h6>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-gray-300 hover:text-yellow-400 transition-all duration-300 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-3 group-hover:bg-yellow-400"></span>
                  Flight Booking
                </Link>
              </li>
              <li>
                <Link href="/hotel" className="text-gray-300 hover:text-yellow-400 transition-all duration-300 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-3 group-hover:bg-yellow-400"></span>
                  Hotel Reservations
                </Link>
              </li>
              <li>
                <Link href="/" className="text-gray-300 hover:text-yellow-400 transition-all duration-300 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-3 group-hover:bg-yellow-400"></span>
                  First Class Booking
                </Link>
              </li>
              <li>
                <Link href="/" className="text-gray-300 hover:text-yellow-400 transition-all duration-300 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-3 group-hover:bg-yellow-400"></span>
                  Travel Packages
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h6 className="font-serif font-semibold text-xl mb-6 text-white">Company</h6>
            <ul className="space-y-4">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-yellow-400 transition-all duration-300 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-3 group-hover:bg-yellow-400"></span>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-yellow-400 transition-all duration-300 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-3 group-hover:bg-yellow-400"></span>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/policy" className="text-gray-300 hover:text-yellow-400 transition-all duration-300 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-3 group-hover:bg-yellow-400"></span>
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-300 hover:text-yellow-400 transition-all duration-300 flex items-center group">
                  <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full mr-3 group-hover:bg-yellow-400"></span>
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Information & Social Media */}
        <div className="border-t border-gray-700/50 mt-12 pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h6 className="font-serif font-semibold text-xl mb-6 text-white">Contact Information</h6>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <a href={`mailto:${config.content.contactUs.email}`} className="text-gray-300 hover:text-yellow-400 transition-colors duration-300">
                    {config.content.contactUs.email}
                  </a>
                </div>
                {config.content.contactUs.phone && (
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <a href={`tel:${config.content.contactUs.phone}`} className="text-gray-300 hover:text-yellow-400 transition-colors duration-300">
                      {config.content.contactUs.phone}
                    </a>
                  </div>
                )}
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center mt-1">
                    <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="text-gray-300">
                    <p className="font-medium">Business Hours</p>
                    <p className="text-sm">{config.content.contactUs.workingHours}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h6 className="font-serif font-semibold text-xl mb-6 text-white">Follow Our Journey</h6>
              <p className="text-gray-300 mb-6">Stay connected for exclusive deals and luxury travel inspiration</p>
              <div className="flex space-x-6">
                <a
                  href={config.socialMedia.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                  title="WhatsApp"
                >
                  <div className="w-12 h-12 bg-green-600/20 rounded-full flex items-center justify-center group-hover:bg-green-600 transition-all duration-300">
                    <svg className="w-6 h-6 text-green-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.525 3.488"/>
                    </svg>
                  </div>
                </a>
                <a
                  href={config.socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                  title="Facebook"
                >
                  <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center group-hover:bg-blue-600 transition-all duration-300">
                    <svg className="w-6 h-6 text-blue-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                  </div>
                </a>
                <a
                  href={config.socialMedia.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                  title="Twitter"
                >
                  <div className="w-12 h-12 bg-sky-600/20 rounded-full flex items-center justify-center group-hover:bg-sky-600 transition-all duration-300">
                    <svg className="w-6 h-6 text-sky-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                    </svg>
                  </div>
                </a>
                <a
                  href={config.socialMedia.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group"
                  title="LinkedIn"
                >
                  <div className="w-12 h-12 bg-blue-700/20 rounded-full flex items-center justify-center group-hover:bg-blue-700 transition-all duration-300">
                    <svg className="w-6 h-6 text-blue-500 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        {/* Bottom Bar */}
        <div className="border-t border-gray-700/50 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} {config.setup.companyName}. All rights reserved. | Crafted for luxury travel experiences.
          </p>
        </div>
      </div>
    </footer>
  );
}