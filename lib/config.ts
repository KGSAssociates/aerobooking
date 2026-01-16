// White Label Configuration for AeroBooking

export interface WhiteLabelConfig {
  // Setup Configuration
  setup: {
    emailSmtp: {
      host: string;
      port: number;
      secure: boolean;
      user: string;
      password: string;
    };
    agencyDomain: string;
    companyCurrency: string;
    companyName: string;
  };
  
  // Style Configuration
  style: {
    logo: {
      url: string;
      alt: string;
      width: number;
      height: number;
    };
    colorScheme: {
      primary: string;
      secondary: string;
      accent: string;
      background: string;
      text: string;
      muted: string;
    };
    backgroundImages: {
      loginPage: string;
      homePage: string;
    };
  };
  
  // Content Configuration
  content: {
    contactUs: {
      email: string;
      phone: string;
      address: string;
      workingHours: string;
    };
    aboutUs: {
      title: string;
      description: string;
      mission: string;
      vision: string;
    };
    policies: {
      terms: string;
      privacy: string;
      cancellation: string;
      refund: string;
    };
  };
  
  // Social Media Configuration
  socialMedia: {
    whatsapp: string;
    facebook: string;
    twitter: string;
    linkedin: string;
  };
}

// Default AeroBooking Configuration
export const defaultConfig: WhiteLabelConfig = {
  setup: {
    emailSmtp: {
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      user: process.env.SMTP_USER || '',
      password: process.env.SMTP_PASSWORD || '',
    },
    agencyDomain: 'aerobooking.org',
    companyCurrency: 'USD',
    companyName: 'AeroBooking',
  },
  
  style: {
    logo: {
      url: '/logo.png',
      alt: 'AeroBooking Logo',
      width: 180,
      height: 60,
    },
    colorScheme: {
      primary: '#1a1a2e',      // Deep luxury navy
      secondary: '#16213e',    // Rich dark blue
      accent: '#d4af37',       // Elegant gold
      background: '#ffffff',   // Pure white
      text: '#1a1a2e',         // Deep navy text
      muted: '#6b7280',        // Sophisticated gray
    },
    backgroundImages: {
      loginPage: '/airplane-6867678_1280.jpg',
      homePage: '/airplane-6867678_1280.jpg',
    },
  },
  
  content: {
    contactUs: {
      email: 'info@aerobooking.org',
      phone: '+1 (555) 123-4567',
      address: '123 Flight Street, Aviation City, AC 12345',
      workingHours: 'Monday - Sunday: 24/7 Customer Support',
    },
    aboutUs: {
      title: 'About AeroBooking',
      description: 'AeroBooking is your trusted partner in flight booking, offering competitive prices and exceptional service for all your travel needs.',
      mission: 'To make flight booking simple, affordable, and accessible to everyone.',
      vision: 'To become the world\'s leading flight booking platform.',
    },
    policies: {
      terms: '/terms',
      privacy: '/policy',
      cancellation: '/policy#cancellation',
      refund: '/policy#refund',
    },
  },
  
  socialMedia: {
    whatsapp: 'https://wa.me/15551234567',
    facebook: 'https://facebook.com/aerobooking',
    twitter: 'https://twitter.com/aerobooking',
    linkedin: 'https://linkedin.com/company/aerobooking',
  },
};

// Function to get configuration (can be extended to load from database)
export function getConfig(): WhiteLabelConfig {
  return defaultConfig;
}

// Environment variables template
export const envTemplate = `
# SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@domain.com
SMTP_PASSWORD=your-app-password

# Company Configuration
COMPANY_NAME=AeroBooking
COMPANY_DOMAIN=aerobooking.org
COMPANY_CURRENCY=USD

# Social Media
WHATSAPP_NUMBER=15551234567
FACEBOOK_URL=https://facebook.com/aerobooking
TWITTER_URL=https://twitter.com/aerobooking
LINKEDIN_URL=https://linkedin.com/company/aerobooking

# API Keys (add as needed)
# FLIGHT_API_KEY=your-flight-api-key
# PAYMENT_GATEWAY_KEY=your-payment-key
`;