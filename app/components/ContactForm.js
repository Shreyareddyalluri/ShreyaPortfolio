'use client'

import { useEffect, useRef, useState } from 'react'
import { confetti } from './Fun'

export default function ContactForm() {
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const done = useRef(null)

  // Move focus to the success screen and celebrate once it is on the page.
  useEffect(() => {
    if (!sent) return
    done.current.focus({ preventScroll: true })
    const timer = setTimeout(() => confetti(done.current.querySelector('.tick')), 900)
    return () => clearTimeout(timer)
  }, [sent])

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
      if (data.success) {
        form.reset()
        setSent(true)
      } else setStatus(data.message)
    } catch {
      setStatus('Could not send. Please email me instead.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className={sent ? 'card contact is-sent' : 'card contact'} onSubmit={submit}>
      <div className="fields" inert={sent}>
        <span className="plane" aria-hidden="true">✈️</span>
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
      </div>
      {sent && (
        <div className="success" ref={done} tabIndex={-1} role="group" aria-labelledby="sent-title">
          <span className="fly" aria-hidden="true">✉️</span>
          <svg className="tick" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24" pathLength="1" /><path d="M15 27l8 8 15-17" pathLength="1" /></svg>
          <h3 id="sent-title">Message sent!</h3>
          <p>Thanks for saying hello. It&apos;s on its way to my inbox.</p>
          <button type="button" className="btn" onClick={() => setSent(false)}>Send another</button>
        </div>
      )}
    </form>
  )
}
