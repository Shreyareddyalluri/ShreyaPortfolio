import { profile } from '../data/profile.js'

// Best-effort limit per Worker instance. Add a shared store if spam gets through.
const hits = new Map()
const WINDOW = 10 * 60 * 1000
const out = (message, status) => Response.json({ success: status === 200, message }, { status })

export async function handleContact(request, env) {
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { allow: 'POST' } })
  const body = await request.json().catch(() => null)
  const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
  const name = clean(body?.name, 100)
  const email = clean(body?.email, 100)
  const message = clean(body?.message, 1000)
  if (body?.hp_check) return out('Message sent.', 200) // honeypot: silently drop bots
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return out('Please fill in all fields with a valid email.', 400)

  const { RESEND_API_KEY: key, CONTACT_TO_EMAIL: to = profile.email } = env
  if (!key) return out('The form is not set up yet. Please email me instead.', 503)

  const ip = request.headers.get('cf-connecting-ip') || 'unknown'
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW)
  if (recent.length >= 3) return out('Too many messages. Please try again later.', 429)
  if (hits.size > 5000) hits.clear()
  hits.set(ip, [...recent, now])

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    signal: AbortSignal.timeout(8000),
    body: JSON.stringify({
      // Without a verified domain, Resend delivers only to the account owner's address.
      from: 'Portfolio <onboarding@resend.dev>',
      to: [to],
      reply_to: email,
      subject: `Portfolio message from ${name.replace(/\s+/g, ' ')}`,
      text: `${name} <${email}>\n\n${message}`,
    }),
  }).catch(() => null)
  return res?.ok ? out('Message sent.', 200) : out('Could not send. Please email me instead.', 502)
}
