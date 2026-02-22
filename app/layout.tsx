import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Custom Printed Packaging Manufacturer | Factory Direct for US Brands',
  description: 'High-quality custom printed boxes, medical packaging, pizza boxes, and corrugated packaging. Factory-direct pricing for US brands. Export experience, reliable lead times, dedicated account management.',
  keywords: 'custom packaging manufacturer USA, printed boxes supplier, custom pizza box manufacturer, medical packaging boxes, corrugated boxes, food packaging boxes, industrial packaging, custom printed boxes',
  openGraph: {
    title: 'Custom Printed Packaging Manufacturer | Factory Direct',
    description: 'High-quality custom printed packaging for US brands. Factory-direct pricing, reliable lead times.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

