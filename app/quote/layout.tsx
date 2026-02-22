import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Get a Quote | Custom Packaging Manufacturer',
  description: 'Request a quote for custom printed boxes, medical packaging, pizza boxes, and corrugated boxes. We reply within 24 hours. Factory-direct pricing for US brands.',
}

export default function QuoteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

