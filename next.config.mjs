const headers = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
]

const config = {
  output: 'standalone',
  poweredByHeader: false,
  async redirects() {
    // Old URLs from the previous version of the site.
    return [
      { source: '/blog', destination: '/', permanent: false },
      { source: '/home', destination: '/', permanent: false },
      { source: '/favicon.ico', destination: '/icon.svg', permanent: false },
    ]
  },
  async headers() {
    return [{ source: '/(.*)', headers }]
  },
}

export default config
