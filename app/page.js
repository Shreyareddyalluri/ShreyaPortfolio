import Image from 'next/image'
import { profile, highlights, tricks, experience, projects, education, skills, siteUrl } from '../data/profile.js'
import FitCheck from './components/FitCheck'
import ContactForm from './components/ContactForm'
import { CopyEmail, ProjectFilter } from './components/Recruiter'
import { Effects, Chips, Terminal, MotionToggle, Marquee } from './components/Fun'

const nav = [['Experience', '#work'], ['Projects', '#projects'], ['Fit check', '#fit'], ['Contact', '#contact']]
const featured = projects.filter((p) => p.featured)
const others = projects.filter((p) => !p.featured)
// Split so the last name and the "with AI" phrase can carry the gradient.
const [, firstNames, lastName] = profile.name.match(/^(.*) (\S+)$/)
const [roleStart, roleEnd] = profile.title.split(/(?=building )/)
const chips = ['⚛️ React', 'λ Lambda', '🐍 Python', '🔷 TypeScript']
const filters = [['All'], ['React', ['React']], ['Node.js', ['Node.js']], ['Python', ['Python']], ['AI and ML', ['RAG', 'LLM classification', 'YOLOv5', 'TensorFlow']]]
const facts = [
  ['Now', `${experience[0].role}, ${experience[0].company}`],
  ['Core stack', 'React · TypeScript · Node.js · AWS'],
  ['Based in', profile.location],
]
const commands = [
  ['whoami', `${profile.title}. ${education[0].level} ${education[0].area}, ${education[0].school}.`],
  ['ls projects', featured.map((p) => p.name).join('\n')],
  ['sudo hire shreya', `Permission granted ✔\nNext step: email ${profile.email}`],
]

function Project({ p }) {
  return (
    <article className="card project" data-tags={p.stack.join('|')}>
      <p className="eyebrow">{p.kind}</p>
      <h3>{p.name}</h3>
      <p>{p.summary}</p>
      {p.flow && (
        <ol className="flow" aria-label={`How ${p.name} fits together`}>{p.flow.map((s) => <li key={s}>{s}</li>)}</ol>
      )}
      <ul className="chips" aria-label="Technologies">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>)}
    </article>
  )
}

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
      <div className="progress" aria-hidden="true" />
      <div className="blobs" aria-hidden="true"><i /><i /><i /></div>
      <header className="top">
        <div className="wrap">
          <a className="brand" href="#main">{profile.name}</a>
          <nav aria-label="Sections">{nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
          <a className="btn primary cv" href={profile.links.resume} target="_blank" rel="noreferrer">Résumé</a>
        </div>
      </header>

      <main id="main" className="wrap">
        <section className="hero">
          <div>
            <p className="status">{profile.relocation}</p>
            <h1>{firstNames} <span className="grad">{lastName}</span></h1>
            <p className="role">{roleStart}{roleEnd && <span className="grad">{roleEnd}</span>}</p>
            <p className="lead">{profile.summary}</p>
            <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <div className="row">
              <a className="btn primary" href={profile.links.resume} target="_blank" rel="noreferrer">View résumé</a>
              <CopyEmail email={profile.email} />
              <a className="btn" href="#fit">Check my fit</a>
            </div>
            <ul className="social">
              {[['GitHub', profile.links.github], ['LinkedIn', profile.links.linkedin], ['LeetCode', profile.links.leetcode]].map(([label, href]) => (
                <li key={label}><a href={href} target="_blank" rel="noreferrer">{label} ↗</a></li>
              ))}
            </ul>
          </div>
          <div className="portrait">
            <Image className="photo" src="/profile.jpg" alt={`Portrait of ${profile.name}`} width={300} height={400} priority />
            <Chips items={chips} />
          </div>
        </section>

        <ul className="stars">
          {highlights.map((h) => (
            <li key={h.big}><i aria-hidden="true">{h.icon}</i><strong className="grad">{h.big}</strong><span>{h.small}</span></li>
          ))}
        </ul>

        <Marquee items={Object.values(skills).flat()} />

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

        <section className="tricks">
          <h2>Things I&apos;ve taught <span className="grad">computers</span> to do</h2>
          <ul>
            {tricks.map((t) => (
              <li key={t.title}>
                <p className="machine" aria-hidden="true"><span>{t.from}</span><i /><span>{t.to}</span></p>
                <h3>{t.title}</h3>
                <p>{t.how}</p>
                {t.badge && <p className="badge">{t.badge}</p>}
              </li>
            ))}
          </ul>
        </section>

        <section id="projects" className="section">
          <h2>Featured <span className="grad">projects</span></h2>
          <ProjectFilter filters={filters} />
          <div className="grid">{featured.map((p) => <Project key={p.name} p={p} />)}</div>
          <h3 className="more">More work</h3>
          <div className="grid">{others.map((p) => <Project key={p.name} p={p} />)}</div>
        </section>

        <section className="section">
          <h2>Ask my <span className="grad">terminal</span></h2>
          <Terminal commands={commands} />
        </section>

        <section id="fit" className="section">
          <h2>Do I fit your role?</h2>
          <p className="sub">Paste a job description. Every match points to where I used the skill, and gaps are shown too.</p>
          <FitCheck />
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

        <section id="contact" className="section">
          <h2>Say <span className="grad">hello</span> <span className="wave" aria-hidden="true">👋</span></h2>
          <p className="sub">Email <a href={`mailto:${profile.email}`}>{profile.email}</a> or send a message here.</p>
          <ContactForm />
        </section>
      </main>

      <aside className="wrap agents" aria-label="For AI assistants">
        <details>
          <summary>For recruiters using AI tools: connect your assistant to this portfolio.</summary>
          <p>A read-only MCP server with <code>get_profile</code>, <code>find_evidence</code> and <code>check_job_fit</code>.</p>
          <pre tabIndex={0} aria-label="Command to connect the MCP server"><code>{`claude mcp add --transport http shreya ${siteUrl}/api/mcp`}</code></pre>
          <p>Plain text: <a href="/llms.txt">/llms.txt</a> · Structured: <a href="/profile.json">/profile.json</a></p>
        </details>
      </aside>

      <footer className="wrap foot">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="https://github.com/Shreyareddyalluri/ShreyaPortfolio" target="_blank" rel="noreferrer">Source code</a>
        <MotionToggle />
      </footer>
      <Effects />
    </>
  )
}
