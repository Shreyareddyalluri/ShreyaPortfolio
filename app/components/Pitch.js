'use client'

import { useEffect, useState } from 'react'
import { isStill } from './Fun'
import { findEvidence } from '../../lib/fit.js'

// The intro line. {Label|Skill} words are buttons that show where the skill was used.
export default function Pitch({ text }) {
  const parts = text.split(/(\{[^}]+\})/).filter(Boolean).map((part) => {
    if (!part.startsWith('{')) return { words: part.match(/\S+\s*|\s+/g) }
    const [label, skill = label] = part.slice(1, -1).split('|')
    return { label, skill }
  })
  const skills = parts.filter((p) => p.skill)
  const [active, setActive] = useState(0)
  const [touched, setTouched] = useState(false)

  // Spotlight each skill in turn until the visitor picks one.
  useEffect(() => {
    if (touched || isStill()) return
    const timer = setInterval(() => { if (!isStill()) setActive((n) => (n + 1) % skills.length) }, 2600)
    return () => clearInterval(timer)
  }, [touched, skills.length])

  const current = skills[active]
  const places = findEvidence(current.skill)?.evidence || []
  let order = 0
  const delay = () => ({ animationDelay: `${order++ * 0.06}s` })
  const pick = (i) => { setTouched(true); setActive(i) }

  return (
    <div className="pitch">
      <p>
        {parts.map((p, n) => {
          if (p.words) return p.words.map((w, i) => <span key={`${n}-${i}`} className="word" style={delay()}>{w}</span>)
          const i = skills.indexOf(p)
          return (
            <span key={n} className="word" style={delay()}>
              <button type="button" aria-pressed={active === i} onClick={() => pick(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i)} onFocus={() => pick(i)}>{p.label}</button>
            </span>
          )
        })}
      </p>
      <div className="used" aria-live={touched ? 'polite' : 'off'}>
        <strong>{current.label} in action</strong>
        <ul key={active}>
          {places.slice(0, 3).map((e, i) => <li key={e.where} style={{ animationDelay: `${i * 0.1}s` }}>{e.kind === 'work' ? '💼' : '🚀'} {e.where}</li>)}
          {places.length > 3 && <li style={{ animationDelay: '.3s' }}>+{places.length - 3} more</li>}
        </ul>
      </div>
    </div>
  )
}
