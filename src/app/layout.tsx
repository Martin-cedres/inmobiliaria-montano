import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { WebMcpProvider } from "@/components/seo/WebMcpProvider";
import { GlobalPageViewTracker } from "@/components/analytics/GlobalPageViewTracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  // "swap" garantiza Geist en todos los dispositivos; adjustFontFallback (default) mantiene CLS ≈ 0.
  display: "swap",
  preload: true,
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "optional",
  preload: false,
});

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.inmobiliariamontano.uy';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#5E1754',
};

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();

const verificationMetadata: Metadata['verification'] =
  googleVerification || bingVerification
    ? {
        ...(googleVerification ? { google: googleVerification } : {}),
        ...(bingVerification ? { other: { 'msvalidate.01': bingVerification } } : {}),
      }
    : undefined;

export const metadata: Metadata = {
  title: {
    default: "Inmobiliaria Montaño | Casas y Alquileres en San José",
    template: "%s | Inmobiliaria Montaño",
  },
  description:
    "Inmobiliaria en San José de Mayo. Venta de casas, alquileres, terrenos y tasaciones oficiales con Daniel Montaño. Encontrá tu propiedad ideal.",
  keywords: [
    "inmobiliaria san jose de mayo",
    "inmobiliarias en san jose",
    "inmobiliaria san jose uruguay",
    "inmobiliaria montaño",
    "daniel montaño inmobiliaria",
    "casas en venta san jose de mayo",
    "alquileres san jose de mayo",
    "alquiler de casas san jose uruguay",
    "terrenos en venta san jose",
    "chacras en venta san jose",
    "tasaciones san jose de mayo",
    "tasar casa san jose",
    "casas aptas para banco san jose",
    "propiedades en arroyo mallada",
    "inmobiliaria san jose de mayo telefono",
  ],
  authors: [{ name: "Daniel Montaño", url: BASE_URL }],
  creator: "Inmobiliaria Montaño",
  publisher: "Inmobiliaria Montaño",
  category: "real estate",
  metadataBase: new URL(BASE_URL),
  alternates: {
    canonical: BASE_URL,
    types: {
      'text/markdown': `${BASE_URL}/llms.txt`,
      'application/json': `${BASE_URL}/.well-known/ai-catalog.json`,
      'application/linkset+json': `${BASE_URL}/.well-known/api-catalog`,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico'],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  robots: {
    index: true,
    follow: true,
    'max-video-preview': -1,
    'max-image-preview': 'large',
    'max-snippet': -1,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  ...(verificationMetadata ? { verification: verificationMetadata } : {}),
  openGraph: {
    title: "Inmobiliaria Montaño | Casas y Alquileres en San José",
    description:
      "Inmobiliaria en San José de Mayo. Venta de casas, alquileres, terrenos y tasaciones oficiales con Daniel Montaño. Encontrá tu propiedad ideal.",
    url: BASE_URL,
    siteName: "Inmobiliaria Montaño",
    locale: "es_UY",
    type: "website",
    images: [
      {
        url: `${BASE_URL}/og-logo.png`,
        width: 1200,
        height: 630,
        alt: "Inmobiliaria Montaño — San José de Mayo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Inmobiliaria Montaño | Casas y Alquileres en San José",
    description:
      "Inmobiliaria en San José de Mayo. Venta de casas, alquileres, terrenos y tasaciones oficiales con Daniel Montaño.",
    images: [`${BASE_URL}/og-logo.png`],
  },
  other: {
    'geo.region': 'UY-SJ',
    'geo.placename': 'San José de Mayo, San José, Uruguay',
    'geo.position': '-34.3397;-56.7136',
    'ICBM': '-34.3397, -56.7136',
    'business:contact_data:street_address': '25 de Mayo 338',
    'business:contact_data:locality': 'San José de Mayo',
    'business:contact_data:region': 'San José',
    'business:contact_data:postal_code': '80000',
    'business:contact_data:country_name': 'Uruguay',
    'ai-catalog': `${BASE_URL}/.well-known/ai-catalog.json`,
    'ai-full-manifest': `${BASE_URL}/llms-full.txt`,
    'mcp-server-card': `${BASE_URL}/.well-known/mcp/server-card.json`,
    'api-catalog': `${BASE_URL}/.well-known/api-catalog`,
    ...(bingVerification ? { 'msvalidate.01': bingVerification } : {}),
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="preload" as="image" href="/logo-header.webp" type="image/webp" />
      </head>
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        <GlobalPageViewTracker />
        <WebMcpProvider />
        {children}
      </body>
    </html>
  );
}
