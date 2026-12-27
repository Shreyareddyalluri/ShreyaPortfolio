'use client'

import { useState } from 'react'

export function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false)
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      location.href = `mailto:${email}`
    }
  }
  return <button type="button" className="btn" onClick={copy}><span role="status">{copied ? 'Copied ✓' : 'Copy email'}</span></button>
}
