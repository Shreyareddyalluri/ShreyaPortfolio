import './globals.css'
import { profile, siteUrl } from '../data/profile.js'

const title = `${profile.name} — ${profile.title}`

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: profile.summary,
  openGraph: { title, description: profile.summary, type: 'profile', url: '/', images: ['/profile.jpg'] },
  alternates: { canonical: '/' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
      </body>
    </html>
  )
}
