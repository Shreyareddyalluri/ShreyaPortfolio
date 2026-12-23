'use client'

import { useState } from 'react'

export default function ContactForm() {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setBusy(true)
    setStatus('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const data = await res.json()
      setStatus(data.message)
      if (data.success) form.reset()
    } catch {
      setStatus('Could not send. Please email me instead.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="card" onSubmit={submit}>
      <label htmlFor="name">Name</label>
      <input id="name" name="name" autoComplete="name" required maxLength={100} />
      <label htmlFor="email">Email</label>
      <input id="email" name="email" type="email" autoComplete="email" required maxLength={100} />
      <label htmlFor="message">Message</label>
      <textarea id="message" name="message" rows={4} required maxLength={1000} />
      <input className="hp" name="hp_check" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="row">
        <button className="btn primary" disabled={busy}>{busy ? 'Sending…' : 'Send message'}</button>
        <span role="status">{status}</span>
      </div>
    </form>
  )
}
