# AeroBooking - White Label Flight Booking Platform

AeroBooking is a comprehensive white-label flight booking solution built with Next.js 15, TypeScript, and Tailwind CSS. This platform allows you to quickly deploy a professional flight booking website with full customization capabilities.

## 🌟 Features

### Core Functionality
- **Flight Search & Booking**: Advanced flight search with multiple filters and options
- **User Authentication**: Complete login/signup system with social auth support
- **Responsive Design**: Mobile-first responsive design for all devices
- **Multi-Currency Support**: Configurable currency display and processing
- **Real-time Search**: Fast flight search with loading states and error handling

### White Label Customization
- **Brand Customization**: Easy logo, color scheme, and styling updates
- **Content Management**: Customizable About, Contact, Terms, and Policy pages
- **SMTP Configuration**: Custom email settings for notifications
- **Social Media Integration**: Configurable social media links and sharing
- **Domain Configuration**: Easy setup for custom domains

### Technical Features
- **Next.js 15**: Latest Next.js with App Router and Server Components
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **SEO Optimized**: Built-in meta tags, Open Graph, and Twitter Cards
- **Performance Optimized**: Image optimization, lazy loading, and fast page loads

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed on your machine
- npm, yarn, or pnpm package manager

### Installation

1. **Clone or download this project**
   ```bash
   git clone <your-repo-url>
   cd aerobooking
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

4. **Configure your environment** (see Configuration section below)

5. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000) to see your application.

## ⚙️ Configuration

### Environment Variables

Copy `.env.example` to `.env.local` and customize the following settings:

#### Required Settings
```env
# SMTP Configuration (Required for email notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@yourdomain.com
```

#### Company Branding
```env
# Company Information
NEXT_PUBLIC_COMPANY_NAME=AeroBooking
NEXT_PUBLIC_COMPANY_DOMAIN=aerobooking.org

# Currency Settings
CURRENCY_CODE=USD
CURRENCY_SYMBOL=$
CURRENCY_NAME=US Dollar

# Color Scheme (Hex codes)
PRIMARY_COLOR=#2563eb
SECONDARY_COLOR=#1e40af
ACCENT_COLOR=#3b82f6
BACKGROUND_COLOR=#ffffff
TEXT_COLOR=#1f2937
TEXT_SECONDARY_COLOR=#6b7280
```

#### Social Media & Contact
```env
# Social Media Links
WHATSAPP_URL=https://wa.me/1234567890
FACEBOOK_URL=https://facebook.com/yourcompany
TWITTER_URL=https://twitter.com/yourcompany
LINKEDIN_URL=https://linkedin.com/company/yourcompany

# Contact Information
CONTACT_EMAIL=contact@yourdomain.com
CONTACT_PHONE=+1 (555) 123-4567
CONTACT_ADDRESS=123 Your Street, City, State 12345
```

### Assets Customization

Replace the placeholder assets in `/public/images/` with your branded materials:

1. **Logo** (`logo.svg` or `logo.png`)
   - Minimum 200x200px, preferably SVG format
   - Transparent background recommended

2. **Background Images**
   - `home-bg.jpg`: Hero section background (1920x1080px recommended)
   - `login-bg.jpg`: Login/signup page background (1920x1080px recommended)

3. **Favicon**
   - `favicon.ico` or `favicon.svg` in `/public/`

## 🎨 Customization

### Color Scheme
Update the color scheme by modifying the environment variables. The application uses CSS custom properties that automatically update based on your configuration.

### Content Pages
Customize the following pages with your company information:
- `/app/about/page.tsx` - About Us page
- `/app/contact/page.tsx` - Contact Us page
- `/app/terms/page.tsx` - Terms & Conditions
- `/app/policy/page.tsx` - Privacy Policy

### Styling
The application uses Tailwind CSS with custom utilities defined in `/app/globals.css`. You can:
- Modify existing color classes
- Add new utility classes
- Customize component styles

## 📱 Pages Overview

### Public Pages
- **Homepage** (`/`) - Hero section with flight search form
- **Flight Search** (`/flights`) - Flight search landing page
- **Flight Results** (`/flights/search`) - Search results with filtering
- **About Us** (`/about`) - Company information and values
- **Contact** (`/contact`) - Contact form and company details

### Authentication
- **Login** (`/login`) - User login with social auth options
- **Sign Up** (`/signup`) - User registration form
- **Forgot Password** (`/forgot-password`) - Password recovery (placeholder)

### Legal Pages
- **Terms & Conditions** (`/terms`) - Terms of service
- **Privacy Policy** (`/policy`) - Privacy policy and data handling
- **Refund Policy** (`/refund`) - Refund terms (linked in footer)

## 🛠️ Development

### Project Structure
```
aerobooking/
├── app/                 # Next.js App Router pages
├── components/          # Reusable React components
├── lib/                # Utilities and configuration
├── public/             # Static assets
├── .env.example        # Environment variables template
└── README.md          # This file
```

### Key Files
- `/lib/config.ts` - Central configuration system
- `/components/Header.tsx` - Navigation header
- `/components/Footer.tsx` - Footer with social links
- `/components/FlightSearchForm.tsx` - Flight search component
- `/app/globals.css` - Global styles and CSS variables

### Build for Production
```bash
npm run build
npm run start
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to a Git repository
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Railway
- Render

## 🔧 Integration

### Flight API Integration
To integrate with a flight search API, modify:
- `/components/FlightSearchForm.tsx` - Update form submission
- `/app/flights/search/page.tsx` - Replace mock data with API calls
- Add API routes in `/app/api/` directory

### Payment Integration
Stripe Payment Element is integrated into hotel booking with server-verified prices, Firebase-authenticated ownership, transactional Firestore inventory/payment records, and signed webhooks. Live payments are disabled by default.

See [Stripe setup, migration, deployment and sandbox testing](docs/stripe.md). Start with `.env.example`; configure Firebase Admin, Stripe sandbox keys, staff custom claims, reviewed hotel prices/fees, and the webhook destination before enabling hotel checkout.

### Email Service
Configure SMTP settings or integrate with:
- SendGrid
- Mailgun
- Amazon SES
- Postmark

## 📞 Support

For customization support and questions:
- **Email**: contact@aerobooking.org
- **Documentation**: Check inline code comments
- **Issues**: Create GitHub issues for bugs or feature requests

## 📄 License

This project is available for white-label use. Please ensure you have the proper licensing for any assets you use.

---

**Ready to take off?** 🛫 Configure your settings and launch your flight booking platform today!
