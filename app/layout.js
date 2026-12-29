import Script from 'next/script'
import { Caveat, Fraunces } from 'next/font/google'
import './globals.css'
import { profile, siteUrl } from '../data/profile.js'

const hand = Caveat({ subsets: ['latin'], variable: '--font-hand' })
const serif = Fraunces({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-serif' })

const title = `${profile.name} — ${profile.title}`

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: profile.summary,
  openGraph: { title, description: profile.summary, type: 'profile', url: '/', images: [{ url: '/og.png', width: 1200, height: 630, alt: title }] },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
}

// Google Tag Manager, only when a well-formed ID is configured.
const gtmId = /^GTM-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GTM || '') ? process.env.NEXT_PUBLIC_GTM : null

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${hand.variable} ${serif.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
        {gtmId && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        )}
      </body>
    </html>
  )
}
