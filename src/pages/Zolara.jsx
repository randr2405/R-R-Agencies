import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useScroll, useSpring } from 'framer-motion'
import { Link } from 'react-router-dom'

const SITE = 'https://www.zolara.co.za'

const ways = [
  { title: 'Shop it', desc: 'Browse and buy products from local South African sellers.' },
  { title: 'Book it', desc: 'Find and book local service providers.' },
  { title: 'List it', desc: 'Sellers and service providers list what they offer and reach new customers.' },
]

const audiences = [
  { title: 'Shoppers', desc: 'People who want to buy from South African businesses with confidence.' },
  { title: 'Service customers', desc: 'People booking a service who want someone reliable and easy to find.' },
  { title: 'Local businesses', desc: 'Sellers and service providers who want visibility and sales without building and marketing their own platform.' },
]

const story = [
  { title: 'The name', desc: 'Zolara draws on "zola", meaning calm. It is an invented name for a calm, trusted place to buy and book.' },
  { title: 'The colours', desc: 'Emerald green for calm, trust and growth. Gold, used sparingly, for quality and warmth.' },
  { title: 'The logo', desc: 'A shopping bag shaped like a Z, with a flowing gold curve for movement and connection.' },
]

const purpose = [
  { title: 'Our mission', desc: 'To connect, empower and create opportunities for South African businesses through an accessible and inclusive digital marketplace.' },
  { title: 'Our vision', desc: 'To become a leading South African marketplace that brings local suppliers and consumers together while contributing to the growth and development of the country’s economy.' },
]

const values = [
  'Supporting 100% South African suppliers',
  'Empowering small businesses and entrepreneurs',
  'Creating greater visibility for local businesses',
  'Encouraging South Africans to support local enterprises',
  'Building meaningful connections between suppliers and customers',
  'Promoting local economic growth and entrepreneurship',
  'Making local products and businesses more accessible through technology',
]

const ease = [0.22, 1, 0.36, 1]

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Marcellus&family=Mulish:wght@300;400;600;700&display=swap');

.zo {
  --emerald: #0B3D2E;
  --gold: #C9A24B;
  --deep-gold: #A67C2E;
  --cream: #FAF6EE;
  --charcoal: #2B2B2B;
  background: var(--cream);
  color: var(--charcoal);
  font-family: 'Mulish', system-ui, sans-serif;
  line-height: 1.65;
  min-height: 100vh;
  overflow-x: clip;
}
.zo *, .zo *::before, .zo *::after { box-sizing: border-box; }
.zo h1, .zo h2, .zo h3, .zo p { margin: 0; padding: 0; }
.zo h2, .zo h3 { font-family: 'Marcellus', serif; font-weight: 400; line-height: 1.2; }
.zo a { color: inherit; text-decoration: none; }
.zo a:focus-visible { outline: 2px solid var(--gold); outline-offset: 4px; }

.zo-bar { position: fixed; top: 0; left: 0; right: 0; height: 3px; z-index: 70; transform-origin: 0 50%; background: var(--gold); }
.zo .zo-back { position: fixed; top: 16px; left: 18px; z-index: 60; padding: 8px 16px; border-radius: 999px; font-size: 0.85rem; font-weight: 700; background: var(--emerald); color: var(--cream); border: 1px solid var(--gold); }

.zo-hero { position: relative; min-height: 100vh; min-height: 100svh; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 90px 20px 130px; background: #fefefe; }
.zo-logo { display: block; width: min(440px, 100%); height: auto; }
.zo-lede { max-width: 34rem; margin-top: 0.5rem !important; font-size: 1.1rem; }
.zo-cta { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 2rem; }
.zo .zo-btn { padding: 13px 28px; border-radius: 999px; font-weight: 700; border: 1px solid var(--emerald); transition: transform 250ms ease; }
.zo-btn:hover { transform: translateY(-3px); }
.zo .zo-btn-solid { background: var(--emerald); color: var(--cream); }
.zo .zo-btn-gold { background: var(--gold); border-color: var(--gold); color: var(--emerald); }

.zo .zo-hero { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 20px; padding: 80px clamp(20px, 5vw, 70px) 50px; background: radial-gradient(circle at 75% 45%, #17694F, #0B3D2E 45%, #05221A); color: var(--cream); }
.zo-copy { display: flex; flex-direction: column; align-items: center; perspective: 1200px; }
.zo-plate { display: block; padding: 14px; border-radius: 26px; background: #fff; box-shadow: 0 30px 70px rgba(0, 0, 0, 0.45), 8px 8px 0 var(--gold); margin-bottom: 1.8rem; }
.zo-globe { width: 100%; height: min(80vh, 680px); }
.zo .zo-hero .zo-btn { border-color: var(--gold); }
.zo .zo-hero .zo-btn-solid { background: var(--gold); color: var(--emerald); }
.zo-flip { perspective: 900px; display: grid; }
@media (max-width: 800px) {
  .zo .zo-hero { grid-template-columns: 1fr; }
  .zo-globe { height: 420px; }
}

.zo-section { max-width: 1120px; margin: 0 auto; padding: clamp(60px, 9vw, 110px) 20px; text-align: center; }
.zo-section h2 { font-size: clamp(2rem, 4.5vw, 3rem); color: var(--emerald); }
.zo-section h2::after { content: ''; display: block; width: 70px; height: 2px; margin: 1rem auto 0; background: var(--gold); }
.zo-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; margin-top: 2.8rem; text-align: left; }
.zo-card { padding: 56px 28px 32px; border-radius: 120px 120px 22px 22px; background: #fff; border: 1px solid rgba(201, 162, 75, 0.45); text-align: center; box-shadow: 0 22px 40px rgba(11, 61, 46, 0.14), 0 6px 0 var(--gold); }
.zo-card h3 { font-size: 1.5rem; color: var(--deep-gold); margin-bottom: 0.6rem; }

.zo-green { background: var(--emerald); color: var(--cream); }
.zo-green h2 { color: var(--cream); }
.zo-green .zo-intro { max-width: 42rem; margin: 1.5rem auto 0; }
.zo-quote { margin-top: 2rem !important; font-family: 'Marcellus', serif; font-size: clamp(1.5rem, 3.4vw, 2.2rem); color: var(--gold); }

.zo-rows { max-width: 780px; margin: 2.8rem auto 0; text-align: left; }
.zo-row { display: grid; grid-template-columns: 220px 1fr; gap: 24px; padding: 26px 0; border-top: 1px solid rgba(201, 162, 75, 0.5); }
.zo-row h3 { font-size: 1.35rem; color: var(--emerald); }

.zo-values { list-style: none; display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; max-width: 900px; margin: 2.8rem auto 0; padding: 0; }
.zo-values li { padding: 12px 22px; border-radius: 999px; background: #fff; border: 1px solid var(--gold); color: var(--emerald); font-weight: 600; }

.zo-footer { background: var(--emerald); color: rgba(250, 246, 238, 0.8); text-align: center; padding: 32px 20px; font-size: 0.9rem; border-top: 3px solid var(--gold); }

@media (max-width: 800px) {
  .zo-grid { grid-template-columns: 1fr; }
  .zo-row { grid-template-columns: 1fr; gap: 6px; }
}
@media (prefers-reduced-motion: reduce) {
  .zo-btn { transition: none; }
}
`

function Globe() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dots = Array.from({ length: 420 }, (_, i) => {
      const y = 1 - (i / 419) * 2
      const q = Math.sqrt(1 - y * y)
      const a = i * 2.39996
      return [Math.cos(a) * q, y, Math.sin(a) * q]
    })
    const links = Array.from({ length: 14 }, (_, i) => [dots[(i * 29 + 40) % 420], dots[(i * 83 + 150) % 420]])
    const mouse = { x: 0, y: 0 }
    let w = 0
    let h = 0
    let raf

    const resize = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * d
      canvas.height = h * d
      ctx.setTransform(d, 0, 0, d, 0, 0)
    }
    const move = e => {
      mouse.x = e.clientX / window.innerWidth - 0.5
      mouse.y = e.clientY / window.innerHeight - 0.5
    }

    const draw = t => {
      const spin = t * 0.00018 + mouse.x * 1.2
      const tilt = -0.35 + mouse.y * 0.6
      const R = Math.min(w * 0.46, h * 0.4)
      const project = ([x, y, z], turn = spin) => {
        const x1 = x * Math.cos(turn) + z * Math.sin(turn)
        const z1 = z * Math.cos(turn) - x * Math.sin(turn)
        const y2 = y * Math.cos(tilt) - z1 * Math.sin(tilt)
        const z2 = y * Math.sin(tilt) + z1 * Math.cos(tilt)
        const k = 3 / (3 - z2)
        return [w / 2 + x1 * R * k, h / 2 + y2 * R * k, z2, k]
      }
      ctx.clearRect(0, 0, w, h)

      dots.forEach(dot => {
        const [x, y, z, k] = project(dot)
        ctx.fillStyle = `rgba(250, 246, 238, ${0.08 + (z + 1) * 0.22})`
        ctx.beginPath()
        ctx.arc(x, y, 1.4 * k, 0, Math.PI * 2)
        ctx.fill()
      })

      links.forEach(([a, b], i) => {
        const at = u => {
          const v = a.map((n, j) => n + (b[j] - n) * u)
          const len = Math.hypot(...v) || 1
          const lift = 1 + Math.sin(Math.PI * u) * 0.28
          return project(v.map(n => (n / len) * lift))
        }
        ctx.beginPath()
        for (let u = 0; u <= 1.001; u += 0.05) {
          const [x, y] = at(u)
          ctx.lineTo(x, y)
        }
        ctx.strokeStyle = 'rgba(201, 162, 75, 0.45)'
        ctx.lineWidth = 1
        ctx.stroke()
        const [px, py, , pk] = at((t * 0.00025 + i / 14) % 1)
        ctx.fillStyle = '#F3D58A'
        ctx.beginPath()
        ctx.arc(px, py, 3 * pk, 0, Math.PI * 2)
        ctx.fill()
      })

      const words = ['Shop it', 'Book it', 'Love it']
      words
        .map((word, i) => {
          const a = t * 0.0004 + (i * Math.PI * 2) / 3
          return [word, project([Math.cos(a) * 1.35, 0.15, Math.sin(a) * 1.35], 0)]
        })
        .forEach(([word, [x, y, z, k]]) => {
          ctx.globalAlpha = Math.max(0.2, (z + 1.4) / 2.4)
          ctx.font = `${Math.round(R * 0.11 * k)}px Marcellus, serif`
          ctx.textAlign = 'center'
          ctx.fillStyle = '#F3D58A'
          ctx.fillText(word, x, y)
          ctx.globalAlpha = 1
        })

      if (!still) raf = requestAnimationFrame(draw)
    }

    const onResize = () => {
      resize()
      if (still) draw(4000)
    }
    resize()
    raf = requestAnimationFrame(still ? () => draw(4000) : draw)
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', move)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', move)
    }
  }, [])

  return <canvas ref={ref} className="zo-globe" aria-hidden="true" />
}

function Tilt({ children, delay }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 200, damping: 18 })
  const rotateY = useSpring(ry, { stiffness: 200, damping: 18 })

  const move = e => {
    const b = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - b.left) / b.width - 0.5) * 18)
    rx.set(-((e.clientY - b.top) / b.height - 0.5) * 18)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      className="zo-flip"
      initial={{ opacity: 0, rotateY: -70, y: 40 }}
      whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay, ease }}
    >
      <motion.div className="zo-card" style={{ rotateX, rotateY }} onPointerMove={move} onPointerLeave={leave}>
        {children}
      </motion.div>
    </motion.div>
  )
}

function Reveal({ children, className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

function Cards({ items }) {
  return (
    <div className="zo-grid">
      {items.map((item, i) => (
        <Tilt key={item.title} delay={i * 0.15}>
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
        </Tilt>
      ))}
    </div>
  )
}

export default function Zolara() {
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 100, damping: 26 })

  return (
    <div className="zo">
      <style>{STYLES}</style>
      <motion.div className="zo-bar" style={{ scaleX: bar }} />
      <Link to="/" className="zo-back">← Back to hub</Link>

      <main>
        <section className="zo-hero">
          <div className="zo-copy">
            <h1>
              <motion.span className="zo-plate" initial={{ opacity: 0, rotateY: 90 }} animate={{ opacity: 1, rotateY: 0 }} transition={{ duration: 1.3, ease }}>
                <img className="zo-logo" src="/logos/zolara.png" alt="Zolara. Shop it. Book it. Love it." />
              </motion.span>
            </h1>
          <p className="zo-lede">South Africa’s local marketplace. We’re now welcoming South African suppliers, ahead of our launch to buyers.</p>
          <div className="zo-cta">
            <a href={SITE} target="_blank" rel="noopener noreferrer" className="zo-btn zo-btn-solid">Visit Zolara</a>
            <a href="#how" className="zo-btn">How it works</a>
            <a href="mailto:info@rragencies.co.za?subject=Listing%20on%20Zolara" className="zo-btn">List your business</a>
          </div>
          </div>
          <Globe />
        </section>

        <section className="zo-section" id="how">
          <h2>How Zolara will work</h2>
          <Cards items={ways} />
        </section>

        <div className="zo-green">
          <section className="zo-section">
            <Reveal>
              <h2>Why Zolara exists</h2>
              <p className="zo-intro">
                Local small businesses struggle to be seen without paying for their own website and ads. Zolara is one calm, trusted place for them to be found and supported.
              </p>
              <p className="zo-quote">Support local businesses, don’t kill them.</p>
            </Reveal>
          </section>
        </div>

        <section className="zo-section">
          <h2>Where we’re heading</h2>
          <div className="zo-rows">
            {purpose.map(p => (
              <Reveal className="zo-row" key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="zo-section" style={{ paddingTop: 0 }}>
          <h2>What we stand for</h2>
          <ul className="zo-values">
            {values.map(v => <li key={v}>{v}</li>)}
          </ul>
        </section>

        <section className="zo-section">
          <h2>Who it is for</h2>
          <Cards items={audiences} />
        </section>

        <section className="zo-section">
          <h2>Our brand story</h2>
          <div className="zo-rows">
            {story.map(s => (
              <Reveal className="zo-row" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <div className="zo-green">
          <section className="zo-section">
            <h2>Get in touch</h2>
            <p className="zo-intro">Supplier onboarding is open. Established business or just starting out, there’s room for you to grow.</p>
            <div className="zo-cta">
              <a href={SITE} target="_blank" rel="noopener noreferrer" className="zo-btn zo-btn-gold">www.zolara.co.za</a>
              <a href="mailto:info@rragencies.co.za" className="zo-btn" style={{ borderColor: '#C9A24B' }}>info@rragencies.co.za</a>
              <a href="tel:0813365266" className="zo-btn" style={{ borderColor: '#C9A24B' }}>081 336 5266</a>
            </div>
          </section>
        </div>
      </main>

      <footer className="zo-footer">Zolara: South Africa, Connected.<br />© 2026 Zolara, owned by R&amp;R Agencies. All rights reserved.</footer>
    </div>
  )
}