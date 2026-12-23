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

    return () => { seen.disconnect(); hero?.removeEventListener('pointermove', glow) }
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

export function Bug() {
  const [fixed, setFixed] = useState(0)
  const [squashed, setSquashed] = useState(false)
  const [pos, setPos] = useState(null)
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])

  function squash(e) {
    if (squashed) return
    confetti(e.currentTarget)
    setSquashed(true)
    setFixed((n) => n + 1)
    timer.current = setTimeout(() => {
      setSquashed(false)
      setPos({ left: `${5 + Math.random() * 80}vw`, bottom: `${10 + Math.random() * 60}vh` })
    }, 800)
  }

  return (
    <button type="button" className="bug" style={pos || undefined} onClick={squash} aria-label={`Squash the bug. ${fixed} fixed so far.`} title={fixed ? `${fixed} bugs fixed` : 'A bug!'}>
      {squashed ? '✅' : '🐞'}
    </button>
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
