'use client';

import { getConfig } from '@/lib/config';
import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Logo from './Logo';

const config = getConfig();

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="flex items-center group">
              {/* Always show text logo for better visibility */}
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="relative">
                    <svg className="w-10 h-10 text-yellow-600 drop-shadow-lg group-hover:text-yellow-500 transition-colors duration-300" fill="currentColor" viewBox="0 0 24 24">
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
                  <span className="font-serif font-bold text-gray-900 text-2xl leading-tight tracking-wide group-hover:text-yellow-700 transition-colors duration-300">
                    {config.setup.companyName}
                  </span>
                  <span className="text-yellow-600 font-light uppercase tracking-[0.2em] text-xs group-hover:text-yellow-500 transition-colors duration-300">
                    Connecting You to the World
                  </span>
                </div>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-10">
            <Link
              href="/"
              className={`transition-all duration-300 font-medium relative group ${
                pathname === '/' 
                  ? 'text-yellow-600' 
                  : 'text-gray-700 hover:text-yellow-600'
              }`}
            >
              <span className="relative z-10">Home</span>
              <span className={`absolute inset-x-0 bottom-0 h-0.5 bg-yellow-500 transition-transform duration-300 ${
                pathname === '/' 
                  ? 'scale-x-100' 
                  : 'transform scale-x-0 group-hover:scale-x-100'
              }`}></span>
            </Link>
            {/* <Link
              href="/hotels"
              className={`transition-all duration-300 font-medium relative group ${
                pathname === '/hotels' || pathname?.startsWith('/hotels/') 
                  ? 'text-yellow-600' 
                  : 'text-gray-700 hover:text-yellow-600'
              }`}
            >
              <span className="relative z-10">Hotels</span>
              <span className={`absolute inset-x-0 bottom-0 h-0.5 bg-yellow-500 transition-transform duration-300 ${
                pathname === '/hotels' || pathname?.startsWith('/hotels/') 
                  ? 'scale-x-100' 
                  : 'transform scale-x-0 group-hover:scale-x-100'
              }`}></span>
            </Link> */}
            <Link
              href="/about"
              className={`transition-all duration-300 font-medium relative group ${
                pathname === '/about' 
                  ? 'text-yellow-600' 
                  : 'text-gray-700 hover:text-yellow-600'
              }`}
            >
              <span className="relative z-10">About Us</span>
              <span className={`absolute inset-x-0 bottom-0 h-0.5 bg-yellow-500 transition-transform duration-300 ${
                pathname === '/about' 
                  ? 'scale-x-100' 
                  : 'transform scale-x-0 group-hover:scale-x-100'
              }`}></span>
            </Link>
            <Link
              href="/contact"
              className={`transition-all duration-300 font-medium relative group ${
                pathname === '/contact' 
                  ? 'text-yellow-600' 
                  : 'text-gray-700 hover:text-yellow-600'
              }`}
            >
              <span className="relative z-10">Contact</span>
              <span className={`absolute inset-x-0 bottom-0 h-0.5 bg-yellow-500 transition-transform duration-300 ${
                pathname === '/contact' 
                  ? 'scale-x-100' 
                  : 'transform scale-x-0 group-hover:scale-x-100'
              }`}></span>
            </Link>
            <Link
              href="/policy"
              className={`transition-all duration-300 font-medium relative group ${
                pathname === '/policy' 
                  ? 'text-yellow-600' 
                  : 'text-gray-700 hover:text-yellow-600'
              }`}
            >
              <span className="relative z-10">Policy</span>
              <span className={`absolute inset-x-0 bottom-0 h-0.5 bg-yellow-500 transition-transform duration-300 ${
                pathname === '/policy' 
                  ? 'scale-x-100' 
                  : 'transform scale-x-0 group-hover:scale-x-100'
              }`}></span>
            </Link>
            <Link
              href="/terms"
              className={`transition-all duration-300 font-medium relative group ${
                pathname === '/terms' 
                  ? 'text-yellow-600' 
                  : 'text-gray-700 hover:text-yellow-600'
              }`}
            >
              <span className="relative z-10">Terms</span>
              <span className={`absolute inset-x-0 bottom-0 h-0.5 bg-yellow-500 transition-transform duration-300 ${
                pathname === '/terms' 
                  ? 'scale-x-100' 
                  : 'transform scale-x-0 group-hover:scale-x-100'
              }`}></span>
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden lg:flex items-center space-x-6">
            {/* <Link
              href="/login"
              className="text-gray-700 hover:text-yellow-600 transition-all duration-300 font-medium"
            >
              Login
            </Link> */}
            <Link
              href="/login"
              className="bg-gradient-to-r from-yellow-600 to-yellow-500 text-white px-6 py-3 rounded-xl hover:from-yellow-500 hover:to-yellow-400 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-yellow-600 focus:outline-none focus:text-yellow-600 transition-colors duration-300"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden">
            <div className="px-4 pt-4 pb-6 space-y-4 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-xl">
              <Link
                href="/"
                className={`block px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                  pathname === '/' 
                    ? 'text-yellow-600 bg-yellow-50' 
                    : 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              {/* <Link
                href="/hotels"
                className={`block px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                  pathname === '/hotels' || pathname?.startsWith('/hotels/')
                    ? 'text-yellow-600 bg-yellow-50' 
                    : 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Hotels
              </Link> */}
              <Link
                href="/about"
                className={`block px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                  pathname === '/about' 
                    ? 'text-yellow-600 bg-yellow-50' 
                    : 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
              <Link
                href="/contact"
                className={`block px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                  pathname === '/contact' 
                    ? 'text-yellow-600 bg-yellow-50' 
                    : 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link
                href="/policy"
                className={`block px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                  pathname === '/policy' 
                    ? 'text-yellow-600 bg-yellow-50' 
                    : 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Policy
              </Link>
              <Link
                href="/terms"
                className={`block px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                  pathname === '/terms' 
                    ? 'text-yellow-600 bg-yellow-50' 
                    : 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Terms
              </Link>
              <div className="border-t border-gray-200 pt-4 space-y-3">
                <Link
                  href="/login"
                  className="block px-4 py-3 text-gray-700 hover:text-yellow-600 hover:bg-yellow-50 rounded-xl transition-all duration-300 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  className="block px-4 py-3 bg-gradient-to-r from-yellow-600 to-yellow-500 text-white rounded-xl hover:from-yellow-500 hover:to-yellow-400 transition-all duration-300 font-semibold text-center shadow-lg"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Sign Up
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}