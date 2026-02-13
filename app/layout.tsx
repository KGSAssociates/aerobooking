import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AeroBooking - Connecting You to the World",
  description: "Experience luxury travel with AeroBooking. Book flights worldwide with competitive prices and exceptional service.",
  keywords: "flight booking, flights, luxury travel, airline tickets, AeroBooking",
  authors: [{ name: "AeroBooking" }],
  creator: "AeroBooking",
  publisher: "AeroBooking",
  robots: "index, follow",
  openGraph: {
    title: "AeroBooking - Connecting You to the World",
    description: "Experience luxury travel with AeroBooking. Book flights worldwide with competitive prices and exceptional service.",
    url: "https://aerobooking.org",
    siteName: "AeroBooking",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AeroBooking - Connecting You to the World",
    description: "Experience luxury travel with AeroBooking. Book flights worldwide with competitive prices and exceptional service.",
    creator: "@aerobooking",
  },
  viewport: "width=device-width, initial-scale=1",
  themeColor: "#1a1a2e",
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.svg', sizes: '32x32', type: 'image/svg+xml' },
      { url: '/favicon.svg', sizes: '16x16', type: 'image/svg+xml' }
    ],
    apple: { url: '/favicon.svg', type: 'image/svg+xml' },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#1a1a2e" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
