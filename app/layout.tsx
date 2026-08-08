import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp'
import { FloatingSupport } from '@/components/layout/FloatingSupport'
import { META } from '@/lib/constants'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: META.defaultTitle,
  description: META.defaultDescription,
  metadataBase: new URL(META.siteUrl),
  openGraph: {
    title: META.defaultTitle,
    description: META.defaultDescription,
    url: META.siteUrl,
    siteName: META.siteName,
    locale: META.locale,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: META.defaultTitle,
    description: META.defaultDescription,
    creator: META.twitterHandle,
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <FloatingSupport />
      </body>
    </html>
  )
}
