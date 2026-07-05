import { useEffect, useMemo, useState } from 'react'
import './App.css'

const asset = (name) => `${import.meta.env.BASE_URL}backrooms-assets/${name}`

const imagePool = Array.from({ length: 72 }, (_, index) => {
  const n = String(index + 1).padStart(3, '0')
  return asset(`backrooms_${n}.jpg`)
})

const navItems = [
  ['Roles', '#roles'],
  ['Screening', '#screening'],
  ['Posters', '#posters'],
  ['Experience', '#experience'],
]

const roles = [
  {
    name: 'Kiva',
    role: 'AI Visual Designer',
    image: imagePool[2],
    line: 'Builds soft machines for memory, dread, warmth, and impossible rooms.',
  },
  {
    name: 'Kane Parsons',
    role: 'Backrooms Origin Director',
    image: imagePool[4],
    line: 'A found-footage instinct: ordinary light, wrong geometry, and patient suspense.',
  },
  {
    name: 'The Archivist',
    role: 'Liminal Evidence Keeper',
    image: imagePool[11],
    line: 'Collects corridors, floor plans, fluorescent hums, and scenes that feel remembered.',
  },
  {
    name: 'The Viewer',
    role: 'First-Time Witness',
    image: imagePool[15],
    line: 'Moves through the site as if each interaction opens another level of the room.',
  },
]

const cases = [
  {
    title: 'Warm Horror System',
    tag: 'Visual Identity',
    image: imagePool[0],
    detail: 'A portfolio system that treats the Backrooms as soft light rather than pure shock.',
  },
  {
    title: 'Film Room Atlas',
    tag: 'Content Design',
    image: imagePool[8],
    detail: 'Screening notes, scene fragments, and creative references arranged like an archive.',
  },
  {
    title: 'Glass Memory Wall',
    tag: 'Poster Lab',
    image: imagePool[23],
    detail: 'High-contrast posters with translucent material and quiet technology cues.',
  },
]

const moods = [
  {
    key: 'decrypt',
    title: 'Decrypted Signal',
    text: 'THE ROOM IS LEARNING YOUR FOOTSTEPS',
    note: 'Scrambled letters resolve into a warning.',
  },
  {
    key: 'flicker',
    title: 'Fluorescent Flicker',
    text: 'a warm hum behind the wallpaper',
    note: 'Low light pulse, close to old office tubes.',
  },
  {
    key: 'split',
    title: 'Split Corridor',
    text: 'two exits, neither one is outside',
    note: 'Typography separates like a hallway mismatch.',
  },
  {
    key: 'blur',
    title: 'Blur Bloom',
    text: 'memory arrives before the image',
    note: 'Soft cinematic arrival for reflective sections.',
  },
  {
    key: 'scan',
    title: 'Scanline Evidence',
    text: 'LEVEL 0 / CAMERA 04 / SIGNAL WARM',
    note: 'Documentation language for found footage.',
  },
  {
    key: 'chromatic',
    title: 'Chromatic Drift',
    text: 'the walls are almost kind',
    note: 'Tiny RGB offset, restrained and uneasy.',
  },
  {
    key: 'whisper',
    title: 'Whisper Loop',
    text: 'do not run, listen',
    note: 'Breathing rhythm for ambient interface moments.',
  },
  {
    key: 'terminal',
    title: 'Terminal Pulse',
    text: 'WELCOME_BACK_KIVA',
    note: 'A machine voice inside the archive.',
  },
]

function ScrambleText({ text }) {
  const [output, setOutput] = useState(text)
  const chars = '▓▒░<>[]/\\_01'

  useEffect(() => {
    let frame = 0
    const id = window.setInterval(() => {
      frame += 1
      setOutput(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' '
            return index < frame / 2
              ? char
              : chars[(frame + index * 7) % chars.length]
          })
          .join(''),
      )
      if (frame > text.length * 2 + 8) window.clearInterval(id)
    }, 32)
    return () => window.clearInterval(id)
  }, [text])

  return <span>{output}</span>
}

function MoodText({ mood }) {
  if (mood.key === 'decrypt') {
    return (
      <span className="mood-text decrypt">
        <ScrambleText text={mood.text} />
      </span>
    )
  }

  return <span className={`mood-text ${mood.key}`}>{mood.text}</span>
}

function MagneticCard({ children, className = '' }) {
  const [style, setStyle] = useState({})

  const onMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    setStyle({
      transform: `translate3d(${x * 0.035}px, ${y * 0.035}px, 0) rotateX(${y * -0.015}deg) rotateY(${x * 0.015}deg)`,
    })
  }

  return (
    <article
      className={`magnetic-card ${className}`}
      onMouseMove={onMove}
      onMouseLeave={() => setStyle({})}
      style={style}
    >
      {children}
    </article>
  )
}

function App() {
  const [activeMood, setActiveMood] = useState(moods[0])
  const posterImages = useMemo(() => imagePool.slice(18, 36), [])

  return (
    <main className="site-shell">
      <section className="hero" id="top">
        <video
          className="hero-video"
          src={asset('hero-loop.mp4')}
          autoPlay
          muted
          loop
          playsInline
          poster={imagePool[0]}
        />
        <div className="grain" aria-hidden="true" />
        <nav className="nav" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Kiva's Backrooms Welcome home">
            Kiva's Backrooms Welcome
          </a>
          <div className="nav-links">
            {navItems.map(([label, href]) => (
              <a href={href} key={label}>
                {label}
              </a>
            ))}
          </div>
        </nav>

        <div className="hero-content">
          <div className="eyebrow">AI VISUAL DESIGNER / LIMINAL PORTFOLIO</div>
          <h1>
            Kiva's
            <span>Backrooms Welcome</span>
          </h1>
          <p>
            A high-end visual portfolio built from Backrooms film references,
            warm glass, quiet systems, and the feeling that a room can remember
            you.
          </p>
          <div className="hero-actions" aria-label="Hero actions">
            <a href="#experience" className="primary-action">
              Enter Experience
            </a>
            <a href="#posters" className="secondary-action">
              View Posters
            </a>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Project status">
          <span>Material Archive</span>
          <strong>72 images</strong>
          <small>Publicly sourced reference library, filtered for web preview.</small>
        </aside>
      </section>

      <section className="intro-section">
        <div className="section-kicker">Design Direction</div>
        <div className="intro-grid">
          <h2>Dreamlike, warm, restrained, and slightly computational.</h2>
          <p>
            The site avoids horror-template noise. It behaves like a creative
            agency case study: large visual rhythm, glass panels, quiet
            typography, and interactions that feel like signals from a film set.
          </p>
        </div>
      </section>

      <section className="section" id="roles">
        <div className="section-head">
          <div>
            <div className="section-kicker">Characters / People</div>
            <h2>Four entry points into the Backrooms myth.</h2>
          </div>
          <p>
            A compact role system blends real creator context with viewer-facing
            narrative positions for the portfolio.
          </p>
        </div>
        <div className="roles-grid">
          {roles.map((role) => (
            <MagneticCard className="role-card" key={role.name}>
              <img src={role.image} alt={`${role.name} visual reference`} />
              <div>
                <span>{role.role}</span>
                <h3>{role.name}</h3>
                <p>{role.line}</p>
              </div>
            </MagneticCard>
          ))}
        </div>
      </section>

      <section className="screening section" id="screening">
        <div className="section-head">
          <div>
            <div className="section-kicker">Viewing Content / Cases</div>
            <h2>What the first-time viewer should feel.</h2>
          </div>
          <p>
            The cases are designed around scan, pause, inspect, and enter: a
            natural rhythm for a visual designer's film-inspired archive.
          </p>
        </div>
        <div className="case-grid">
          {cases.map((item, index) => (
            <article className="case-card" key={item.title}>
              <img src={item.image} alt={`${item.title} case reference`} />
              <div className="case-copy">
                <span>0{index + 1} / {item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="poster-section" id="posters">
        <div className="section-head poster-head">
          <div>
            <div className="section-kicker">Visual Posters</div>
            <h2>Still frames as a slow moving memory wall.</h2>
          </div>
          <p>
            Inspired by Pinterest's dense visual boards: staggered, cinematic,
            varied, and never a flat template grid.
          </p>
        </div>
        <div className="poster-masonry">
          {posterImages.map((src, index) => (
            <figure className={`poster-tile tile-${index % 6}`} key={src}>
              <img src={src} alt={`Backrooms visual poster ${index + 1}`} loading="lazy" />
              <figcaption>
                <span>{String(index + 1).padStart(2, '0')}</span>
                Archive frame
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="experience section" id="experience">
        <div className="section-head">
          <div>
            <div className="section-kicker">Interactive Experience</div>
            <h2>Eight ReactBits-style text feelings for the film world.</h2>
          </div>
          <p>
            Choose a mode and the interface changes its typography, light, and
            motion language. This gives the site a playable design-lab layer.
          </p>
        </div>
        <div className="experience-stage">
          <div
            className="mood-preview"
            style={{ '--mood-bg': `url("${asset('backrooms_040.jpg')}")` }}
          >
            <div className="level-badge">LEVEL / {activeMood.key.toUpperCase()}</div>
            <MoodText mood={activeMood} />
            <p>{activeMood.note}</p>
          </div>
          <div className="mood-controls" aria-label="Text feeling controls">
            {moods.map((mood) => (
              <button
                type="button"
                key={mood.key}
                className={activeMood.key === mood.key ? 'is-active' : ''}
                onClick={() => setActiveMood(mood)}
              >
                <span>{mood.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="audit section" aria-label="First-viewer optimization notes">
        <div className="section-kicker">First Viewer QA</div>
        <h2>Low-level discomforts already optimized.</h2>
        <div className="audit-grid">
          {[
            'Reduced pure horror contrast so the site stays warm and premium.',
            'Kept navigation glass readable over video with a stable blur layer.',
            'Avoided nested cards and heavy marketing hero composition.',
            'Limited hero copy width so text does not bury the moving image.',
            'Lazy-loaded poster wall images to protect mobile performance.',
            'Made interaction buttons fixed-height so labels do not shift layout.',
            'Used responsive grids around a 1700px max canvas for PC display.',
            'Kept color restrained: black, white, gray, glass, and soft amber light.',
          ].map((item) => (
            <p key={item}>{item}</p>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>Kiva's Backrooms Welcome</span>
        <span>AI Visual Designer / 2026</span>
      </footer>
    </main>
  )
}

export default App
