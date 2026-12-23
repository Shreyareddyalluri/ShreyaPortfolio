'use client'

import { useState } from 'react'
import { checkFit } from '../../lib/fit.js'

const SAMPLE = 'We need a full-stack engineer with React, TypeScript, Node.js and AWS Lambda. Experience with RAG and LangChain is a plus. Kubernetes and Go preferred.'

function Matches({ title, items }) {
  if (!items.length) return null
  return (
    <div>
      <h3>{title}</h3>
      <ul className="matches">
        {items.map((m) => (
          <li key={m.skill}>
            <strong>{m.skill}</strong>
            <span>{m.evidence.length ? m.evidence.map((e) => e.where).join(' · ') : 'In skills list, no example on this site'}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function FitCheck() {
  const [jd, setJd] = useState('')
  const [result, setResult] = useState(null)

  return (
    <div className="card">
      <form onSubmit={(e) => { e.preventDefault(); setResult(checkFit(jd)) }}>
        <label htmlFor="jd">Paste a job description</label>
        <textarea id="jd" rows={6} value={jd} maxLength={20000} required onChange={(e) => { setJd(e.target.value); setResult(null) }} />
        <div className="row">
          <button className="btn primary" type="submit">Check fit</button>
          <button className="btn" type="button" onClick={() => { setJd(SAMPLE); setResult(checkFit(SAMPLE)) }}>Try an example</button>
          <small>Runs in your browser. Nothing is uploaded.</small>
        </div>
      </form>
      <div aria-live="polite">
        {result && (result.recognised === 0 ? (
          <p>I didn&apos;t recognise any technologies in that text.</p>
        ) : (
          <div className="result">
            <p><strong>{result.evidence.length} of {result.recognised}</strong> recognised technologies have an example in work or projects.</p>
            <Matches title="Shown in work or projects" items={result.evidence} />
            <Matches title="Listed skill only" items={result.listedOnly} />
            {result.gaps.length > 0 && <div><h3>Not shown on this site</h3><p className="chips">{result.gaps.map((g) => <span key={g}>{g}</span>)}</p></div>}
            <small>{result.note}</small>
          </div>
        ))}
      </div>
    </div>
  )
}
