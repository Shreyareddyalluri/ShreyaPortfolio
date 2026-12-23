import { siteUrl } from '../data/profile.js'

export const dynamic = 'force-static'

export default function sitemap() {
  return [{ url: siteUrl }]
}
