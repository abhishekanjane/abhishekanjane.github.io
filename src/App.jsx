import { profile, stats, projects, skills, experience, education } from './data'
import { useTheme, useTyping, useActiveSection, useInteractions, useStarfield } from './useEffects'

const NAV = [['metrics', 'About'], ['work', 'Work'], ['stack', 'Stack'], ['experience', 'Experience']]
const NAV_IDS = NAV.map(n => n[0])

const Head = ({ title, no }) => (
  <div className="hd"><h2>{title}</h2><span className="no m">{no}</span></div>
)

export default function App() {
  const [theme, toggle] = useTheme()
  const typed = useTyping(profile.tagline)
  const active = useActiveSection(NAV_IDS)
  useInteractions()
  useStarfield()
  const initials = profile.name.split(' ').map(w => w[0]).join('')

  return (
    <>
      <div id="bar" />
      <div className="bg" aria-hidden="true">
        <div className="grid" />
        <div className="aurora a1" /><div className="aurora a2" /><div className="aurora a3" />
        <div className="beams b1" /><div className="beams b2" />
        <canvas id="stars" />
        <div className="spot" />
        <div className="grain" />
      </div>

      <nav>
        <div className="wrap">
          <a className="brand" href="#top">{profile.name}</a>
          <div className="nl m">
            {NAV.map(([id, label], i) => <a key={id} href={`#${id}`} className={i === active ? 'on' : ''}>{label}</a>)}
          </div>
          <div className="nr">
            <button className="tb" onClick={toggle} aria-label="Switch theme">
              {theme === 'dark'
                ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
                : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>}
            </button>
            <a className="pill m" href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      <main className="wrap">
        <header className="hero">
          <div>
            <div className="type m">{typed}</div>
            <h1>{profile.name}<span>{profile.role}</span></h1>
            <p className="lead">Full stack developer <b>(MERN)</b> with <b>2+ years</b> of experience turning complex business processes into <b>scalable software</b>. I work on <b>low-code platform</b> features, <b>workflow automation</b> and <b>ERP modules</b>, from backend logic to React and React Native interfaces.</p>
            <div className="cta m">
              <a className="pill" href={`mailto:${profile.email}`}>{profile.email}</a>
              <a className="gh" href="#work">→ projects</a>
              <a className="gh" href="#contact">→ contact</a>
            </div>
          </div>
          <div className="photo card">
            {profile.photo ? <img src={`${import.meta.env.BASE_URL}${profile.photo}`} alt="Abhishek Anjane — Full-Stack Developer, Indore" width="900" height="1124" /> : <span className="ini">{initials}</span>}
            <span className="badge m"><i className="dot" />2+ yrs exp</span>
            <span className="loc m">{profile.location.toUpperCase()}</span>
          </div>
        </header>

        <section id="metrics">
          <Head title="At a glance" no="00 — Snapshot" />
          <div className="stats">{stats.map(([v, l]) => <div className="card" key={l}><b>{v}</b><span>{l}</span></div>)}</div>
        </section>

        <section id="work">
          <Head title="Featured work" no="01 — Products" />
          <p className="sub">Three live products across web and mobile. I've driven them from architecture and feature build-out to release.</p>
          {projects.map(p => (
            <article className="card proj" key={p.title}>
              <div className="lg"><i>{p.letter}</i></div>
              <div className="role m">{p.role}</div>
              <h3>{p.title}</h3>
              <p className="desc">{p.desc}</p>
              {p.chips && <div className="tags chips">{p.chips.map(c => <span key={c}>{c}</span>)}</div>}
              <div className="feat">
                {p.features.map(([label, text]) => <div key={label}><small className="m">{label}</small><p>{text}</p></div>)}
              </div>
              <div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
            </article>
          ))}
        </section>

        <section id="stack">
          <Head title="Stack I work in" no="02 — Tooling" />
          {skills.map(s => (
            <div key={s.group}>
              <div className="gl m">{s.group}</div>
              <div className={`tags ${s.ai ? 'ai' : ''}`}>{s.items.map(t => <span key={t}>{t}</span>)}</div>
            </div>
          ))}
        </section>

        <section id="experience">
          <Head title="Experience" no="03 — Track record" />
          {experience.map(x => (
            <div className="xp" key={x.title}>
              <span className="m no">{x.when.map((w, i) => <span key={i}>{w}<br /></span>)}</span>
              <div>
                <h3>{x.title}</h3><span className="co">{x.org}</span>
                {x.points.length > 0 && <ul>{x.points.map(b => <li key={b}>{b}</li>)}</ul>}
              </div>
            </div>
          ))}
          <div className="gl m">Education</div>
          {education.map(e => (
            <div className="xp" key={e.title}>
              <span className="m no">{e.when}</span>
              <div><h3>{e.title}</h3><span className="co">{e.org}</span><div className="m no">{e.score}</div></div>
            </div>
          ))}
        </section>

        <section id="contact">
          <Head title="Get in touch" no="04 — Contact" />
          <div className="ct">
            <div>
              <h3>Have a product to build or a team to strengthen?</h3>
              <p className="sub">I'm open to full-stack and lead-developer roles — especially teams shipping real products, not just prototypes. Reach out directly.</p>
            </div>
            <div className="cg">
              <a className="card" href={`mailto:${profile.email}`}><small className="m">Email</small><strong>{profile.email}</strong><em>Send a message →</em></a>
              <a className="card" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><small className="m">LinkedIn</small><strong>{profile.linkedinLabel}</strong><em>View profile →</em></a>
              <a className="card" href={profile.github} target="_blank" rel="noopener noreferrer"><small className="m">GitHub</small><strong>/abhishekanjane</strong><em>View code →</em></a>
              <a className="card" href={profile.leetcode} target="_blank" rel="noopener noreferrer"><small className="m">LeetCode</small><strong>{profile.leetcodeLabel}</strong><em>500+ solved · 1656 max →</em></a>
              <div className="card"><small className="m">Location</small><strong>{profile.location} (Remote-friendly)</strong><em>Open to relocate →</em></div>
              <a className="card" href={`mailto:${profile.email}`}><small className="m">Availability</small><strong>Open to full-time roles</strong><em>Let's talk →</em></a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <a className="pill m" href={`mailto:${profile.email}`}>{profile.email}</a>
          <span className="m">Built with React &amp; Vite · <a href="#top">↑ Top</a></span>
        </div>
      </footer>
    </>
  )
}
