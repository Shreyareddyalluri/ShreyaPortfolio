import { handleContact } from './contact.js'
import { handleMcp } from './mcp.js'

// Only /api/* reaches this code (see wrangler.jsonc). Pages are served as static files.
const worker = {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)
    if (pathname === '/api/mcp') return handleMcp(request)
    if (pathname === '/api/contact') return handleContact(request, env)
    return new Response('Not found', { status: 404 })
  },
}

export default worker
