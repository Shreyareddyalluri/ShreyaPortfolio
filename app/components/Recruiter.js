'use client'

import { useState } from 'react'
import { isStill } from './Fun'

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

// Shows only the projects that use the chosen technology.
export function ProjectFilter({ filters }) {
  const [active, setActive] = useState('All')
  function pick(name, tags) {
    setActive(name)
    let shown = 0
    document.querySelectorAll('[data-tags]').forEach((card) => {
      card.hidden = Boolean(tags) && !card.dataset.tags.split('|').some((t) => tags.includes(t))
      if (!card.hidden && !isStill()) {
        card.animate([{ opacity: 0, transform: 'translateY(24px) scale(.95)' }, { opacity: 1, transform: 'none' }], { duration: 400, delay: shown++ * 80, easing: 'ease-out', fill: 'backwards' })
      }
    })
  }
  return (
    <div className="filters" role="group" aria-label="Filter projects by technology">
      {filters.map(([name, tags]) => <button key={name} type="button" aria-pressed={active === name} onClick={() => pick(name, tags)}>{name}</button>)}
    </div>
  )
}
