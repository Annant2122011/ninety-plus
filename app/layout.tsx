import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Archivo, Inter } from 'next/font/google'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { getSiteInfo } from '@/lib/cms'
import './globals.css'

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const description =
  'NINETY+ is an FC Mobile intelligence desk: player ratings, news, live events, redeem codes and the current lineup — managed as one clear reference hub.'

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : process.env.VERCEL_URL
          ? `https://${process.env.VERCEL_URL}`
          : 'http://localhost:3000'),
  ),
  title: {
    default: 'NINETY+ · FC Mobile stats, news, events and redeem codes',
    template: '%s · NINETY+',
  },
  description,
  applicationName: 'NINETY+',
  keywords: [
    'FC Mobile',
    'EA FC Mobile',
    'FC Mobile stats',
    'FC Mobile redeem codes',
    'FC Mobile events',
    'player ratings',
    'FC Mobile lineup',
  ],
  openGraph: {
    type: 'website',
    title: 'NINETY+ · FC Mobile intelligence desk',
    description,
    images: [{ url: '/images/hero-stadium.png', width: 1200, height: 630, alt: '' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NINETY+ · FC Mobile intelligence desk',
    description,
    images: ['/images/hero-stadium.png'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

// Revalidate frequently so player, event, and redeem-code data stays current.
export const revalidate = 300

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0d100e',
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const site = await getSiteInfo()

  return (
    <html lang="en" className={`${archivo.variable} ${inter.variable} bg-background`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <SiteHeader siteName={site.name} announcement={site.announcement} />
        <main className="flex-1">{children}</main>
        <SiteFooter site={site} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
