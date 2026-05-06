import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import Script from 'next/script'

import Navbar from '@/components/shared/Navbar'
import WhatsAppButton from '@/components/shared/WhatsAppButton'

import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-poppins',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'Chiseche Logistics | Rooted in Zambia. Growing Across Africa.',
    template: '%s | Chiseche Logistics',
  },
  description:
    "Zambia's trusted source for quality vehicles and farm-fresh produce. 100% Zambian owned.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID
  const fbPixel = process.env.NEXT_PUBLIC_FB_PIXEL

  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans text-zambia-black antialiased">
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga-script" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments)}; gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        ) : null}
        {fbPixel ? (
          <Script id="fb-pixel-script" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window,document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${fbPixel}');
              fbq('track', 'PageView');`}
          </Script>
        ) : null}
        <div className="relative min-h-screen bg-gradient-to-b from-white via-brand-sky/35 to-white">
          <Navbar />
          {children}
          <WhatsAppButton />
          <footer className="mt-16 border-t border-black/10 bg-zambia-black py-12 text-white">
            <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
              <p className="font-heading text-xl font-bold">CHISECHE LOGISTICS</p>
              <p className="mt-1 text-sm text-gray-400">Rooted in Zambia. Growing Across Africa.</p>
              <p className="mt-5 text-xs text-gray-500">
                Copyright {new Date().getFullYear()} Chiseche Logistics Limited. All rights reserved.
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
