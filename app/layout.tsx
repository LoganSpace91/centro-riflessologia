import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Nunito, Lora } from 'next/font/google'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloatButton from '@/components/WhatsAppFloatButton'
import MobileBookingBar from '@/components/MobileBookingBar'
import MotionProvider from '@/components/motion/MotionProvider'
import { Analytics } from '@vercel/analytics/react'
import ContactTracker from '@/components/ContactTracker'
import { SITE_URL } from '@/lib/constants'
import { SERVICES } from '@/lib/services'

// Coppia "calda e accogliente": Lora per i titoli, Nunito (arrotondato) per il testo.
const nunito = Nunito({ subsets: ['latin'], display: 'swap', variable: '--font-body' })
const lora = Lora({ subsets: ['latin'], display: 'swap', variable: '--font-heading' })

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  // Il sito è solo chiaro: impedisce ai browser mobile (Chrome/Brave/Samsung) di scurirlo da soli.
  colorScheme: 'only light',
  themeColor: '#FDF8F3',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Centro Riflessologia — Paganotto Danya',
    template: '%s | Centro Riflessologia',
  },
  description:
    'Trattamenti di riflessologia plantare e approccio olistico per il benessere a Verona e provincia. San Bonifacio (VR). Prenota ora con Danya Paganotto.',
  keywords: [
    'Massaggio',
    'Riflessologia',
    'piedi',
    'professionisti',
    'San Bonifacio',
    'Riflessologia plantare',
    'Riflessologia plantare Verona',
  ],
  openGraph: {
    title: 'Centro Riflessologia — Paganotto Danya',
    description:
      'Trattamenti di riflessologia plantare e approccio olistico per il benessere a Verona e provincia. San Bonifacio (VR).',
    url: SITE_URL,
    siteName: 'Centro Riflessologia',
    type: 'website',
    locale: 'it_IT',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Centro Riflessologia — Trattamenti di riflessologia plantare a San Bonifacio (VR)',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Centro Riflessologia — Paganotto Danya',
    description:
      'Trattamenti di riflessologia plantare e approccio olistico per il benessere a Verona e provincia.',
    images: ['/opengraph-image.png'],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'HealthAndBeautyBusiness',
  name: 'Centro Riflessologia — Paganotto Danya',
  description: 'Trattamenti di riflessologia plantare e approccio olistico per il benessere a Verona e provincia.',
  url: SITE_URL,
  telephone: '+393494493683',
  email: 'paganottodanya@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Via Tombole, 168',
    addressLocality: 'San Bonifacio',
    addressRegion: 'VR',
    postalCode: '37047',
    addressCountry: 'IT',
  },
  geo: {
    '@type': 'GeoCoordinates',
    // Via Tombole è a Prova (frazione di San Bonifacio), non in centro.
    latitude: 45.3942,
    longitude: 11.3031,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '19:00',
    },
  ],
  priceRange: '€€',
  image: `${SITE_URL}/SanBonifacio_logo.png`,
  sameAs: [
    'https://instagram.com/centro_riflessologia_sanbo',
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '12',
    bestRating: '5',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servizi di riflessologia e benessere',
    itemListElement: SERVICES.map((sv) => ({
      '@type': 'Offer',
      // Prezzo solo se numerico: i percorsi "su richiesta" non dichiarano un prezzo finto.
      ...(/^\d+€$/.test(sv.price) ? { price: sv.price.replace('€', ''), priceCurrency: 'EUR' } : {}),
      itemOffered: { '@type': 'Service', name: sv.title, description: sv.cardDescription, url: `${SITE_URL}/servizi/${sv.slug}` },
    })),
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${nunito.variable} ${lora.variable} font-sans text-gray-800`}>
        <a
          href="#maincontent"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-brand focus:shadow"
        >
          Salta al contenuto
        </a>
        <MotionProvider>
          <Navbar />
          <main id="maincontent" className="min-h-[70vh]">{children}</main>
          <Footer />
          <WhatsAppFloatButton />
          <MobileBookingBar />
        </MotionProvider>
        <Analytics />
        <ContactTracker />
      </body>
    </html>
  )
}
