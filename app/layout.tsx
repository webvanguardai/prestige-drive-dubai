import type { Metadata, Viewport } from 'next'
import { Inter, Inter_Tight, Playfair_Display } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
})

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://prestige-drive-dubai.vercel.app'),
  title: {
    default: 'Prestige Drive Dubai — Luxury & Exotic Car Rental in Dubai',
    template: '%s | Prestige Drive Dubai',
  },
  description: 'Drive the extraordinary. Premium luxury and exotic car rental in Dubai — Lamborghini, Ferrari, Rolls-Royce, Bentley, McLaren. 100+ cars, 24/7 delivery, 10+ years in Dubai.',
  keywords: [
    'luxury car rental dubai',
    'exotic car hire dubai',
    'supercar rental dubai',
    'lamborghini rental dubai',
    'ferrari rental dubai',
    'rolls royce rental dubai',
    'bentley rental dubai',
    'mclaren rental dubai',
    'luxury car hire dubai',
    'sports car rental dubai',
    'dubai car rental luxury',
    'exotic car rental uae',
    'prestige car rental dubai',
    'dubai supercar hire',
  ],
  authors: [{ name: 'Prestige Drive Dubai', url: 'https://prestige-drive-dubai.vercel.app' }],
  creator: 'Prestige Drive Dubai',
  publisher: 'Prestige Drive Dubai',
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_AE',
    url: 'https://prestige-drive-dubai.vercel.app',
    title: 'Prestige Drive Dubai — Luxury & Exotic Car Rental',
    description: 'Drive the extraordinary. Premium exotic car rental in Dubai — Lamborghini, Ferrari, Rolls-Royce, Bentley, McLaren. 100+ cars, 24/7 delivery.',
    siteName: 'Prestige Drive Dubai',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prestige Drive Dubai — Luxury & Exotic Car Rental',
    description: 'Drive the extraordinary. Premium exotic car rental in Dubai — Lamborghini, Ferrari, Rolls-Royce, Bentley, McLaren.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://prestige-drive-dubai.vercel.app',
  },
  category: 'automotive',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#080808',
}

const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://prestige-drive-dubai.vercel.app/#business',
  name: 'Prestige Drive Dubai',
  description: 'Premium luxury and exotic car rental service in Dubai. Lamborghini, Ferrari, Rolls-Royce, Bentley, McLaren — 100+ cars available with 24/7 delivery.',
  url: 'https://prestige-drive-dubai.vercel.app',
  telephone: '+971585324519',
  email: 'hello@webvanguard.co',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Sheikh Zayed Road, Downtown Dubai',
    addressLocality: 'Dubai',
    addressCountry: 'AE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '25.2048',
    longitude: '55.2708',
  },
  areaServed: {
    '@type': 'City',
    name: 'Dubai',
  },
  priceRange: 'AED 1,400 - AED 5,000/day',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
}

const productJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Luxury Car Rental Dubai — Prestige Drive',
  description: 'Rent Lamborghini, Ferrari, Rolls-Royce, Bentley, McLaren and more exotic cars in Dubai. Daily rental with 24/7 delivery.',
  brand: { '@type': 'Brand', name: 'Prestige Drive Dubai' },
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'AED',
    lowPrice: '1400',
    highPrice: '5000',
    offerCount: '100',
    availability: 'https://schema.org/InStock',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${interTight.variable} ${playfair.variable}`}>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-PLACEHOLDER" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-PLACEHOLDER');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      </head>
      <body className="overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
