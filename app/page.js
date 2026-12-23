import Image from 'next/image'
import { profile, experience, projects, education, skills, siteUrl } from '../data/profile.js'
import FitCheck from './components/FitCheck'
import ContactForm from './components/ContactForm'

const nav = [['Fit check', '#fit'], ['Work', '#work'], ['Projects', '#projects'], ['Agents', '#agents'], ['Contact', '#contact']]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: 'Software Engineer',
  url: siteUrl,
  worksFor: { '@type': 'Organization', name: experience[0].company },
  alumniOf: education.map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
  sameAs: [profile.links.github, profile.links.linkedin],
  knowsAbout: Object.values(skills).flat(),
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <header className="top">
        <div className="wrap">
          <a className="brand" href="#main">{profile.name}</a>
          <nav aria-label="Sections">{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
        </div>
      </header>

      <main id="main" className="wrap">
        <section className="hero">
          <div>
            <p className="eyebrow">{profile.location} · {profile.relocation}</p>
            <h1>{profile.title}</h1>
            <p className="lead">{profile.summary}</p>
            <div className="row">
              <a className="btn primary" href="#fit">Check my fit for your role</a>
              <a className="btn" href={profile.links.resume} target="_blank" rel="noreferrer">Résumé</a>
              <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="btn" href={profile.links.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
            </div>
          </div>
          <Image className="photo" src="/profile.jpg" alt={`Portrait of ${profile.name}`} width={300} height={400} priority />
        </section>

        <section id="fit" className="section">
          <h2>Do I fit your role?</h2>
          <p className="sub">Every match points to where the skill was used. Gaps are shown too.</p>
          <FitCheck />
        </section>

        <section id="work" className="section">
          <h2>Experience</h2>
          {experience.map((e) => (
            <article className="job" key={e.start}>
              <p className="when">{e.period}</p>
              <div>
                <h3>{e.role} · {e.company}</h3>
                <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            </article>
          ))}
        </section>

        <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="grid">
            {projects.map((p) => (
              <article className="card" key={p.name}>
                <p className="eyebrow">{p.kind}</p>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <p className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</p>
                {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <h2>Skills and education</h2>
          <div className="grid">
            <dl className="card">
              {Object.entries(skills).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.join(', ')}</dd></div>)}
            </dl>
            <div className="card">
              {education.map((e) => <div key={e.degree}><h3>{e.degree}</h3><p>{e.school}<br /><small>{e.detail}</small></p></div>)}
            </div>
          </div>
        </section>

        <section id="agents" className="section">
          <h2>Using an AI assistant to screen? Point it here.</h2>
          <p className="sub">This site has a read-only MCP server, so an assistant can look up experience and check a job description without scraping the page.</p>
          <div className="card">
            <pre tabIndex={0} aria-label="Command to connect the MCP server"><code>{`claude mcp add --transport http shreya ${siteUrl}/api/mcp`}</code></pre>
            <p>Tools: <code>get_profile</code>, <code>find_evidence</code>, <code>check_job_fit</code>.</p>
            <p>Plain text: <a href="/llms.txt">/llms.txt</a> · Structured: <a href="/profile.json">/profile.json</a></p>
          </div>
        </section>

        <section id="contact" className="section">
          <h2>Contact</h2>
          <p className="sub">Email <a href={`mailto:${profile.email}`}>{profile.email}</a> or send a message here.</p>
          <ContactForm />
        </section>
      </main>

      <footer className="wrap foot">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="https://github.com/Shreyareddyalluri/ShreyaPortfolio" target="_blank" rel="noreferrer">Source code</a>
      </footer>
    </>
  )
}
