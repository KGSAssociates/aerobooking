'use client';

import { getConfig } from '@/lib/config';

const config = getConfig();

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function Logo({ className = '', showText = true, size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
    xl: 'text-3xl'
  };

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Icon/Symbol */}
      <div className="relative">
        {/* Main airplane symbol with elegant styling */}
        <div className="relative">
          <svg 
            className={`${size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : size === 'xl' ? 'w-16 h-16' : 'w-10 h-10'} text-yellow-500 drop-shadow-lg`}
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
          </svg>
          
          {/* Elegant glow effect */}
          <div className="absolute inset-0 -z-10">
            <svg 
              className={`${size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : size === 'xl' ? 'w-16 h-16' : 'w-10 h-10'} text-yellow-400 opacity-30 blur-sm`}
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
            </svg>
          </div>
        </div>
        
        {/* Elegant decoration */}
        <div className="absolute -top-1 -right-1">
          <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
        </div>
      </div>

      {/* Text Logo */}
      {showText && (
        <div className="flex flex-col">
          <span className={`font-serif font-bold text-gray-900 ${sizeClasses[size]} leading-tight tracking-wide`}>
            {config.setup.companyName}
          </span>
          <span className={`text-yellow-600 font-light uppercase tracking-[0.2em] ${size === 'sm' ? 'text-[10px]' : size === 'lg' ? 'text-xs' : size === 'xl' ? 'text-sm' : 'text-[11px]'}`}>
            Connecting You to the World
          </span>
        </div>
      )}
    </div>
  );
}

// Alternative minimalist version
export function LogoMinimal({ className = '', size = 'md' }: Omit<LogoProps, 'showText'>) {
  return (
    <div className={`inline-flex items-center space-x-2 ${className}`}>
      <div className="relative">
        <div className={`${size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-10 h-10' : 'w-9 h-9'} bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg`}>
          <svg 
            className={`${size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-5 h-5' : 'w-5 h-5'} text-white`}
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
          </svg>
        </div>
      </div>
      <span className={`font-serif font-bold text-gray-900 ${size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl'}`}>
        {config.setup.companyName}
      </span>
    </div>
  );
}

// SVG Logo Version
export function LogoSVG({ className = '', size = 'md' }: Omit<LogoProps, 'showText'>) {
  const width = size === 'sm' ? 120 : size === 'lg' ? 180 : size === 'xl' ? 220 : 150;
  const height = size === 'sm' ? 40 : size === 'lg' ? 60 : size === 'xl' ? 80 : 50;

  return (
    <svg 
      width={width} 
      height={height} 
      viewBox={`0 0 ${width} ${height}`}
      className={className}
    >
      {/* Gradient definitions */}
      <defs>
        <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <filter id="dropShadow">
          <feDropShadow dx="2" dy="2" stdDeviation="3" floodOpacity="0.3"/>
        </filter>
      </defs>
      
      {/* Airplane icon */}
      <g transform={`translate(10, ${height/2 - 12})`}>
        <path
          d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
          fill="url(#goldGradient)"
          filter="url(#dropShadow)"
          transform="scale(0.8)"
        />
      </g>
      
      {/* Company name */}
      <text
        x="45"
        y={height/2 + 2}
        fontFamily="serif"
        fontSize={size === 'sm' ? '18' : size === 'lg' ? '24' : size === 'xl' ? '28' : '20'}
        fontWeight="bold"
        fill="#1f2937"
        filter="url(#dropShadow)"
      >
        {config.setup.companyName}
      </text>
      
      {/* Tagline */}
      <text
        x="45"
        y={height/2 + (size === 'sm' ? 16 : size === 'lg' ? 20 : size === 'xl' ? 24 : 18)}
        fontFamily="sans-serif"
        fontSize={size === 'sm' ? '8' : size === 'lg' ? '10' : size === 'xl' ? '12' : '9'}
        fontWeight="300"
        fill="#d97706"
        letterSpacing="2"
      >
        CONNECTING YOU TO THE WORLD
      </text>
    </svg>
  );
}