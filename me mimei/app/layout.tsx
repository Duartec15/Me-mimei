import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'ME MIMEI! | Os melhores produtos da internet em um só lugar',
  description: 'Curadoria dos produtos mais desejados da Shopee, Magalu, Mercado Livre, Natura e Shein. Se mime todos os dias sem gastar muito!',
  keywords: ['ofertas', 'promoções', 'shopee', 'magalu', 'mercado livre', 'natura', 'shein', 'cupons', 'descontos'],
  openGraph: {
    title: 'ME MIMEI! | Os melhores produtos da internet',
    description: 'Curadoria dos produtos mais desejados da internet. Se mime todos os dias sem gastar muito!',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#E74C3C',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="dark bg-background">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
