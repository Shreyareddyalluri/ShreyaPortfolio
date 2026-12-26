'use client'

import { useEffect, useRef, useState } from 'react'

// Playful extras. All decoration: the page reads the same without any of it.
const still = () => document.documentElement.dataset.still === '1' || matchMedia('(prefers-reduced-motion: reduce)').matches

function confetti(el) {
  if (still()) return
  const r = el.getBoundingClientRect()
  for (let i = 0; i < 50; i++) {
    const bit = document.createElement('i')
    bit.className = 'bit'
    bit.setAttribute('aria-hidden', 'true')
    bit.style.cssText = `left:${r.left + r.width / 2}px;top:${r.top}px;background:hsl(${(i * 47) % 360} 80% 60%)`
    document.body.append(bit)
    const to = `translate(${(Math.random() - 0.5) * 320}px, ${Math.random() * 240 - 190}px) rotate(${Math.random() * 720}deg)`
    bit.animate([{}, { transform: to, opacity: 0 }], { duration: 1100, easing: 'ease-out' }).onfinish = () => bit.remove()
  }
}

// Scroll reveal, cursor glow and number count-up, added only after the page has loaded.
export function Effects() {
  useEffect(() => {
    if (still()) return
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('shown'); seen.unobserve(e.target) }
    }))
    document.querySelectorAll('.section').forEach((s) => {
      if (s.getBoundingClientRect().top > innerHeight) { s.classList.add('reveal'); seen.observe(s) }
    })

    const hero = document.querySelector('.hero')
    const glow = (e) => {
      const r = hero.getBoundingClientRect()
      hero.style.setProperty('--x', `${e.clientX - r.left}px`)
      hero.style.setProperty('--y', `${e.clientY - r.top}px`)
    }
    hero?.addEventListener('pointermove', glow)

    document.querySelectorAll('.proof strong').forEach((el) => {
      const full = el.textContent
      const [, n, rest] = full.match(/^(\d+)(.*)$/) || []
      if (!n) return
      let start
      requestAnimationFrame(function step(t) {
        start ??= t
        const k = Math.min((t - start) / 900, 1)
        el.textContent = k < 1 ? Math.round(n * k) + rest : full
        if (k < 1) requestAnimationFrame(step)
      })
    })

    // Project cards tilt towards the cursor, with a spotlight under it.
    const cards = [...document.querySelectorAll('.card.project')]
    const tilt = (e) => {
      if (still() || e.pointerType !== 'mouse') return
      const card = e.currentTarget
      const r = card.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      card.style.setProperty('--mx', `${x * 100}%`)
      card.style.setProperty('--my', `${y * 100}%`)
      card.style.transform = `perspective(800px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 6}deg)`
    }
    const flat = (e) => { e.currentTarget.style.transform = '' }
    cards.forEach((c) => { c.addEventListener('pointermove', tilt); c.addEventListener('pointerleave', flat) })

    // Reading progress bar, and the nav link for the section on screen.
    const root = document.documentElement
    const progress = () => root.style.setProperty('--read', scrollY / Math.max(1, root.scrollHeight - innerHeight))
    addEventListener('scroll', progress, { passive: true })
    progress()
    const current = new IntersectionObserver((entries) => entries.forEach((e) => {
      const link = document.querySelector(`nav a[href="#${e.target.id}"]`)
      if (!link) return
      if (e.isIntersecting) link.setAttribute('aria-current', 'true')
      else link.removeAttribute('aria-current')
    }), { rootMargin: '-40% 0px -55% 0px' })
    document.querySelectorAll('.section[id]').forEach((s) => current.observe(s))

    return () => {
      seen.disconnect()
      current.disconnect()
      removeEventListener('scroll', progress)
      hero?.removeEventListener('pointermove', glow)
      cards.forEach((c) => { c.removeEventListener('pointermove', tilt); c.removeEventListener('pointerleave', flat) })
    }
  }, [])
  return null
}

function Chip({ children }) {
  const drag = useRef(null)
  const at = useRef([0, 0])
  return (
    <span
      className="float"
      onPointerDown={(e) => { drag.current = [e.clientX - at.current[0], e.clientY - at.current[1]]; e.currentTarget.setPointerCapture(e.pointerId) }}
      onPointerMove={(e) => {
        if (!drag.current) return
        at.current = [e.clientX - drag.current[0], e.clientY - drag.current[1]]
        e.currentTarget.style.transform = `translate(${at.current[0]}px, ${at.current[1]}px)`
      }}
      onPointerUp={() => { drag.current = null }}
      onPointerCancel={() => { drag.current = null }}
    >{children}</span>
  )
}

export function Chips({ items }) {
  return <div className="floats" aria-hidden="true">{items.map((c) => <Chip key={c}>{c}</Chip>)}</div>
}

export function Terminal({ commands }) {
  const [text, setText] = useState('$ Pick a command')
  const timer = useRef(null)
  useEffect(() => () => clearInterval(timer.current), [])

  function run(cmd, out, button) {
    const full = `$ ${cmd}\n${out}`
    clearInterval(timer.current)
    if (still()) return setText(full)
    let i = 0
    timer.current = setInterval(() => {
      setText(full.slice(0, ++i))
      if (i >= full.length) clearInterval(timer.current)
    }, 16)
    if (cmd.startsWith('sudo')) confetti(button)
  }

  return (
    <div className="term">
      <pre aria-hidden="true">{text}</pre>
      <span className="sr" role="status">{commands.find(([c]) => text.startsWith(`$ ${c}`))?.[1]}</span>
      <div className="row">
        {commands.map(([cmd, out]) => <button key={cmd} type="button" onClick={(e) => run(cmd, out, e.currentTarget)}>{cmd}</button>)}
      </div>
    </div>
  )
}

export function MotionToggle() {
  const [off, setOff] = useState(false)
  function toggle() {
    document.documentElement.dataset.still = off ? '' : '1'
    if (!off) document.querySelectorAll('.reveal').forEach((s) => s.classList.add('shown'))
    setOff(!off)
  }
  return <button type="button" className="motion" aria-pressed={off} onClick={toggle}>Pause motion</button>
}

// An endless strip of skills. Decorative: the full list is in the skills section.
export function Marquee({ items }) {
  return (
    <div className="marquee" aria-hidden="true">
      <div>{[0, 1].map((copy) => <ul key={copy}>{items.map((s) => <li key={s}>{s}</li>)}</ul>)}</div>
    </div>
  )
}
