import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'
import FlexCarousel from './FlexCarousel.jsx'
import ScrollStack, { ScrollStackItem } from './ScrollStack.jsx'
import sil from './sil.jpg'
import me from './face-sq.jpg'

gsap.registerPlugin(ScrollTrigger, SplitText)

const EMAIL = 'ap6965@srmist.edu.in'
const GITHUB = 'https://github.com/aviral2429'
const LINKEDIN = 'https://www.linkedin.com/in/aviral-pandey-b9b846177/'

const NAV = [['hero', 'Home'], ['about', 'About'], ['exp', 'Experience'], ['creds', 'Credentials'], ['works', 'Works'], ['lead', 'Leadership'], ['services', 'Services']]

const JOBS = [
  { tab: 'Internship', range: '2025 — AUG', kind: 'INTERNSHIP', sub: 'ASHOK LEYLAND', t: 'Automated Inspection Pipeline', ghost: 'AUTOMATED INSPECTION',
    p: 'Applied software engineering principles to design and deploy an end-to-end automated processing pipeline for continuous production, tracking failure states and handling edge cases.',
    m: [['Accuracy', '95% classification accuracy'], ['Turnaround', 'Cut manual inspection by 40%'], ['Stack', 'Python, OpenCV']] },
  { tab: 'Research', range: '2025 — JUL', kind: 'RESEARCH', sub: 'SERB-TARE LAB', t: 'Deep Learning Research Intern', ghost: 'DEEP LEARNING RESEARCH',
    p: 'Built modular data-preprocessing workflows and high-performance deep learning models in PyTorch, and structured vague research problems into technical specs.',
    m: [['Models', 'High-performance PyTorch models'], ['Retrieval', 'RAG workflows that behave like tests'], ['Stack', 'PyTorch, RAG']] },
]

const CREDS = [
  { type: 'Certification', t: 'AWS AI Practitioner', org: 'Amazon Web Services', when: 'Mar 2026 – Mar 2029' },
  { type: 'Certification', t: 'AWS Cloud Practitioner', org: 'Amazon Web Services', when: 'Mar 2026 – Mar 2029' },
  { type: 'Certification', t: 'Oracle Foundations Associate', org: 'Oracle University' },
  { type: 'Certification', t: 'NPTEL Java', org: 'NPTEL · Programming in Java' },
]
const LEAD = [
  { org: 'AARUUSH', role: 'Committee Head', when: 'SRM IST', hl: 'Hosted an event with 4,000 attendees.' },
  { org: 'IEEE SRM', role: 'Emcee Head', when: 'OCT 2024', hl: 'Hosted as the emcee for IEEE SRM.' },
  { org: 'GDG ON CAMPUS', role: 'Organizer', when: 'SRM IST', hl: 'Google Developers Group on campus.' },
  { org: 'PLACFV SRM', role: 'Placement Coordinator', when: 'SRM IST', hl: 'Coordinated placements.' },
]

const WORKS = [
  { t: 'Mutual Fund DB', tag: 'Java · MySQL', p: '15-table normalised schema with SIP support.', long: 'Java Swing desktop app for mutual fund, investor and portfolio management on a normalised 15-table MySQL schema, with salted-hash auth and SIP support.', stack: ['Java', 'Swing', 'MySQL', 'SIP'], href: GITHUB + '/mutualfund' },
  { t: 'Nexus Intelligence', tag: 'Full-stack · LLM', p: '18-skill radar and AI resume analyzer.', long: 'A career-intelligence app with an 18-skill radar and an AI resume analyzer that turns a resume into structured, scored feedback.', stack: ['Full-stack', 'LLM', 'Analytics'] },
  { t: 'Enhanced RAG', tag: 'RAG · Python', p: 'Cited answers across multiple PDFs.', long: 'Chat with PDFs using RAG: cited answers, hallucination flags, AI mock tests and a precision/recall evaluation matrix.', stack: ['LangChain', 'FAISS', 'Groq LLaMA 3.3', 'Streamlit'], href: GITHUB + '/advanced-rag-system' },
  { t: 'Energy Pulse', tag: 'Firebase · IoT', p: 'Real-time campus energy dashboard.', long: 'Real-time campus energy monitoring dashboard on Firebase (Auth, Firestore, Hosting) with a Python IoT telemetry simulator, alerts and carbon tracking.', stack: ['Firebase', 'Firestore', 'Python', 'IoT'], href: GITHUB + '/energypulse' },
  { t: 'IJRSI Paper 2026', tag: 'Publication', p: 'Enhanced RAG for multi-document QA.', long: 'Published research: an enhanced retrieval-augmented generation framework for intelligent multi-document question answering.', stack: ['RAG', 'Research', 'IJRSI 2026'], href: 'https://rsisinternational.org/journals/ijrsi/view/enhanced-retrieval-augmented-generation-framework-for-intelligent-multi-document-question-answering' },
]

const SERVICES = [
  { t: 'Backend Systems', p: 'Normalized schemas, stored procedures, REST APIs and salted-hash auth that scale from a class project to production.', d: 'SQL SCHEMAS, FASTAPI SERVICES, AUTH AND ACCESS CONTROL' },
  { t: 'Cloud on AWS', p: 'Serverless services on Lambda and API Gateway with clean deployment, tested end to end.', d: 'LAMBDA FUNCTIONS, API GATEWAY, DEPLOYMENT' },
  { t: 'Applied AI and RAG', p: 'Retrieval systems that answer with sources: chunking, FAISS indexes, LLM orchestration and evaluation.', d: 'RAG PIPELINES, EVALUATION MATRICES, HALLUCINATION FLAGS' },
  { t: 'Computer Vision', p: 'Detection and classification pipelines built for continuous production, from model to edge case.', d: 'YOLOV8, OPENCV, MEDIAPIPE, INSPECTION PIPELINES' },
]

/* ---------- generated art ---------- */
function inkArt() {
  const W = 1600, H = 900, c = document.createElement('canvas'); c.width = W; c.height = H
  const g = c.getContext('2d')
  g.fillStyle = '#08090b'; g.fillRect(0, 0, W, H)
  const sw = [[250, 190, 120], [620, 120, 90], [1020, 230, 150], [1380, 140, 100], [1450, 420, 80], [820, 380, 60]]
  const ang = (x, y) => {
    let a = Math.sin(x * 0.004) * 1.4 + Math.cos(y * 0.006) * 1.2 + Math.sin((x + y) * 0.0027) * 1.6
    for (const [sx, sy, r] of sw) { const dx = x - sx, dy = y - sy, d = Math.hypot(dx, dy); if (d < r * 3) { const k = 1 - d / (r * 3); a = a * (1 - k) + (Math.atan2(dy, dx) + Math.PI / 2) * k } }
    return a
  }
  for (let i = 0; i < 9500; i++) {
    let x = Math.random() * W, y = Math.random() * H * 0.82
    g.beginPath(); g.moveTo(x, y)
    const len = 22 + Math.random() * 50
    for (let s = 0; s < len; s++) { const a = ang(x, y); x += Math.cos(a) * 3.2; y += Math.sin(a) * 3.2; g.lineTo(x, y) }
    let near = 0; for (const [sx, sy, r] of sw) near = Math.max(near, 1 - Math.min(1, Math.hypot(x - sx, y - sy) / (r * 2)))
    g.strokeStyle = `rgba(255,255,255,${0.1 + near * 0.55 + Math.random() * 0.18})`; g.lineWidth = 0.8 + near * 1.4; g.stroke()
  }
  for (const [sx, sy, r] of sw) { const gr = g.createRadialGradient(sx, sy, 0, sx, sy, r * 0.55); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, r * 0.55, 0, 7); g.fill() }
  g.fillStyle = '#000'; g.beginPath(); g.moveTo(0, H)
  const sp = [[0, 700], [60, 640], [90, 500], [110, 420], [130, 500], [160, 620], [210, 560], [240, 430], [262, 300], [282, 430], [310, 560], [380, 640], [500, 700], [700, 740], [1000, 720], [1250, 690], [1600, 700]]
  sp.forEach(([x, y]) => g.lineTo(x, y)); g.lineTo(W, H); g.closePath(); g.fill()
  g.fillStyle = 'rgba(255,240,200,.9)'; for (let i = 0; i < 26; i++) g.fillRect(120 + Math.random() * 180, 560 + Math.random() * 110, 3, 5)
  return c.toDataURL('image/jpeg', 0.85)
}

function wrap(g, text, x, y, mw, lh, max = 9) {
  let line = '', n = 0
  for (const w of text.split(' ')) { const t = line ? line + ' ' + w : w; if (g.measureText(t).width > mw && line) { g.fillText(line, x, y); line = w; y += lh; if (++n >= max) break } else line = t }
  g.fillText(line, x, y); return y + lh
}
function cardArt(c, i) {
  const W = 1200, H = 750, cv = document.createElement('canvas'); cv.width = W; cv.height = H
  const g = cv.getContext('2d'), acc = ['#ff4d5e', '#5dd6ff', '#c6ff3d', '#ffb84a'][i % 4]
  g.fillStyle = '#07080b'; g.fillRect(0, 0, W, H)
  const gr = g.createRadialGradient(W * 0.8, H * 0.2, 10, W * 0.8, H * 0.2, 700); gr.addColorStop(0, acc + '44'); gr.addColorStop(1, 'transparent'); g.fillStyle = gr; g.fillRect(0, 0, W, H)
  g.fillStyle = 'rgba(255,255,255,.65)'; g.font = '600 24px "JetBrains Mono",monospace'; g.letterSpacing = '4px'; g.fillText(c.type.toUpperCase(), 70, 90); g.letterSpacing = '0px'
  const fs = c.t.length > 16 ? 120 : 160; g.font = `800 ${fs}px Outfit,sans-serif`
  for (const [dx, col] of [[-5, 'rgba(255,40,70,.85)'], [5, 'rgba(40,220,255,.85)']]) { g.fillStyle = col; wrap(g, c.t.toUpperCase(), 70 + dx, 270, W - 140, fs * 0.95, 3) }
  g.fillStyle = '#fff'; let y = wrap(g, c.t.toUpperCase(), 70, 270, W - 140, fs * 0.95, 3)
  g.font = '600 34px Outfit,sans-serif'; g.fillStyle = acc
  if (c.hl) { g.fillText('→ ' + c.hl, 70, H - 150) }
  g.fillStyle = 'rgba(255,255,255,.75)'; g.font = '500 32px Outfit,sans-serif'; g.fillText(c.org + (c.when ? '  ·  ' + c.when : ''), 70, H - 80)
  return cv.toDataURL('image/jpeg', 0.92)
}

/* ---------- preloader ---------- */
function Preloader({ done }) {
  const root = useRef(null), path = useRef(null), dot = useRef(null), txt = useRef(null)
  const d = useMemo(() => {
    const pts = []; for (let i = 0; i <= 240; i++) { const a = i / 240 * Math.PI * 2 - Math.PI / 2, r = 150 * (1 + 0.07 * Math.sin(5 * a) + 0.045 * Math.sin(8 * a + 1) + 0.03 * Math.sin(3 * a + 2)); pts.push(`${300 + Math.cos(a) * r * 1.05},${200 + Math.sin(a) * r * 0.9}`) }
    return 'M' + pts.join('L') + 'Z'
  }, [])
  useLayoutEffect(() => {
    const L = path.current.getTotalLength(), o = { t: 0 }
    gsap.set(path.current, { strokeDasharray: L, strokeDashoffset: L })
    const place = () => { const p = path.current.getPointAtLength(L * o.t); gsap.set(dot.current, { x: p.x, y: p.y }); gsap.set(path.current, { strokeDashoffset: L * (1 - o.t) }) }
    place()
    const tl = gsap.timeline({ onComplete: done })
    tl.from(txt.current, { opacity: 0, letterSpacing: '0.8em', duration: 1.2, ease: 'power3.out' })
      .to(o, { t: 1, duration: 2.4, ease: 'power2.inOut', onUpdate: place }, 0.2)
      .to(dot.current, { scale: 1.6, duration: 0.3, yoyo: true, repeat: 1 }, '>-0.1')
      .to(root.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=0.2')
    return () => tl.kill()
  }, [])
  return (
    <div className="pre" ref={root}>
      <svg viewBox="0 0 600 400"><path ref={path} d={d} fill="none" stroke="#fff" strokeWidth="1.6" opacity=".9" /><circle ref={dot} r="5" fill="#fff" className="pdot" /></svg>
      <div className="ptxt" ref={txt}>AVIRAL<span>.</span></div>
    </div>
  )
}

/* ---------- app ---------- */
export default function App() {
  const root = useRef(null)
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(0)
  const [items, setItems] = useState(null)
  const [copied, setCopied] = useState(false)
  const [inkUrl, setInkUrl] = useState('')
  const webgl = useMemo(() => { try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false } }, [])
  const credsRef = useRef(null)

  useEffect(() => {
    setInkUrl(inkArt())
    Promise.all([document.fonts.load('800 100px Outfit'), document.fonts.load('600 24px "JetBrains Mono"')]).catch(() => {}).then(() => setItems(CREDS.map((c, i) => ({ src: cardArt(c, i), alt: `${c.type}: ${c.t}, ${c.org}`, title: c.t, subtitle: c.type }))))
  }, [])

  useLayoutEffect(() => {
    const lenis = new Lenis({ lerp: 0.1 }); window.__lenis = lenis; lenis.stop()
    lenis.on('scroll', ScrollTrigger.update)
    const tick = t => lenis.raf(t * 1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
    const ctx = gsap.context(() => {
      /* nav colour follows the section underneath */
      /* ABOUT: card grows from the ink painting, the words split apart */
      const a = gsap.timeline({ scrollTrigger: { trigger: '#about', start: 'top top', end: '+=260%', scrub: 0.6, pin: true } })
      a.fromTo('.acard', { width: '26vw', height: '40vh', borderRadius: 22 }, { width: '90vw', height: '82vh', borderRadius: 26, ease: 'power2.inOut', duration: 1 }, 0)
       .fromTo('.a1', { xPercent: 0 }, { xPercent: -140, opacity: 0, duration: 0.9, ease: 'power2.in' }, 0.1)
       .fromTo('.a2', { xPercent: 0 }, { xPercent: 140, opacity: 0, duration: 0.9, ease: 'power2.in' }, 0.1)
       .fromTo('.beam', { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.5)
       .fromTo('.afig', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.5 }, 0.65)
       .fromTo('.atx', { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.12, duration: 0.4 }, 0.85)
       .to({}, { duration: 0.5 })

      /* EXPERIENCE: horizontal rail, giant ghost text, velocity glitch */
      const rail = document.querySelector('.hrail'), dist = () => rail.scrollWidth - innerWidth
      const tabs = gsap.utils.toArray('.htab')
      gsap.to(rail, { x: () => -dist(), ease: 'none', scrollTrigger: {
        trigger: '.hpin', start: 'top top', end: () => '+=' + dist() * 1.15, scrub: 0.5, pin: true, invalidateOnRefresh: true,
        onUpdate: s => {
          const v = Math.min(Math.abs(s.getVelocity()) / 90, 18)
          gsap.to('.hp h3', { skewX: gsap.utils.clamp(-12, 12, s.getVelocity() / -260), duration: 0.3, overwrite: true })
          gsap.set('.hpin', { '--gl': v })
          tabs.forEach((t, i) => t.classList.toggle('on', Math.round(s.progress * (tabs.length - 1)) === i))
          gsap.set('.hbar', { scaleX: s.progress })
        },
      } })
      gsap.to('.gtrack', { x: () => -dist() * 1.5, ease: 'none', scrollTrigger: { trigger: '.hpin', start: 'top top', end: () => '+=' + dist() * 1.15, scrub: 0.5, invalidateOnRefresh: true } })
      /* CREDENTIALS: pinned; each bit of scroll steps the carousel one card to the right */
      let cur = 0
      const key = k => document.querySelector('.cwrap [tabindex="0"]')?.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }))
      // snap makes the scroll settle on exactly one card at a time
      ScrollTrigger.create({ trigger: '#creds', start: 'top top', end: () => '+=' + (CREDS.length - 1) * 80 + '%', pin: true,
        snap: { snapTo: 1 / (CREDS.length - 1), duration: { min: 0.25, max: 0.7 }, delay: 0.08, ease: 'power2.inOut' },
        onUpdate: s => {
          const t = Math.min(CREDS.length - 1, Math.round(s.progress * (CREDS.length - 1)))
          if (t === cur) return
          if (t === 0) key('Home'); else for (let i = 0; i < Math.abs(t - cur); i++) key(t > cur ? 'ArrowRight' : 'ArrowLeft')
          cur = t
        } })

      /* WORKS: hexagon ring collapses into a vertical drum */
      const cards = gsap.utils.toArray('.wc'), n = cards.length, items = gsap.utils.toArray('.wl li'), lab = document.querySelector('.wlab')
      const lerp = gsap.utils.interpolate, clamp = gsap.utils.clamp(0, 1)
      const layout = (m, act) => {
        const R = Math.min(innerWidth * 0.2, innerHeight * 0.28), vh = innerHeight
        cards.forEach((c, i) => {
          const th = i / n * Math.PI * 2, d = i - act
          const ring = { x: Math.sin(th) * R * 1.15, y: -Math.cos(th) * R, rz: i * 360 / n, rx: 0, s: 0.5, o: 1 }
          const ad = Math.abs(d), st = { x: 0, y: d * vh * 0.36, rz: 0, rx: -d * 22, s: 1 - Math.min(ad, 1) * 0.42 - Math.max(0, Math.min(ad - 1, 1)) * 0.1, o: Math.max(0, 1 - ad * 0.55) }
          gsap.set(c, { xPercent: -50, yPercent: -50, x: lerp(ring.x, st.x, m), y: lerp(ring.y, st.y, m), rotation: lerp(ring.rz, st.rz, m), rotationX: lerp(ring.rx, st.rx, m), scale: lerp(ring.s, st.s, m), opacity: lerp(ring.o, st.o, m), zIndex: 10 - Math.round(Math.abs(d)) })
          gsap.set(c.querySelector('.more'), { opacity: clamp(1 - ad * 1.6) * clamp((m - 0.6) * 2.5) })
        })
        const k = Math.round(act); items.forEach((li, i) => li.classList.toggle('on', i === k)); lab.textContent = WORKS[k].t
        gsap.set('.wtitle', { opacity: 1 - clamp(m * 1.4), scale: 1 - m * 0.2 })
        gsap.set('.wlab, .wl', { opacity: clamp((m - 0.5) * 2) })
      }
      layout(0, 0)
      ScrollTrigger.create({ trigger: '#works', start: 'top top', end: '+=' + (n * 100 + 40) + '%', pin: true, scrub: true, onUpdate: s => {
        const m = clamp(s.progress / 0.16), act = clamp((s.progress - 0.16) / 0.84) * (n - 1)
        layout(m, act)
      } })

      /* hero entrance happens after the preloader; the rest reveal on scroll */
      gsap.utils.toArray('.rvl').forEach(el => gsap.from(el, { y: 50, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%' } }))
      gsap.from('.lt', { yPercent: 40, opacity: 0, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: '.lt', start: 'top 90%' } })
    }, root)
    return () => { ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); window.__lenis = null }
  }, [])

  const start = () => {
    setReady(true); window.__lenis?.start()
    const s1 = new SplitText('.hh .l1', { type: 'chars' }), s2 = new SplitText('.hh .l2', { type: 'chars' })
    gsap.from([...s1.chars, ...s2.chars], { yPercent: 110, opacity: 0, duration: 1.1, ease: 'power4.out', stagger: 0.04 })
    gsap.from('.sil', { yPercent: 18, opacity: 0, duration: 1.6, ease: 'power3.out', delay: 0.3 })
    gsap.from('.nav, .hl, .hr', { opacity: 0, y: -12, duration: 1, delay: 0.8, stagger: 0.1 })
  }

  const go = id => e => { e.preventDefault(); window.__lenis?.scrollTo(id === 'hero' ? 0 : '#' + id, { duration: 1.8 }) }
  const copy = async () => { try { await navigator.clipboard.writeText(EMAIL); setCopied(true) } catch { location.href = 'mailto:' + EMAIL } setTimeout(() => setCopied(false), 2000) }

  return (
    <div ref={root}>
      {!ready && <Preloader done={start} />}
      <nav className="nav">
        <a className="logo" href="#hero" onClick={go('hero')}>AVIRAL<i /></a>
        <div className="links">{NAV.map(([id, l]) => <a key={id} href={'#' + id} onClick={go(id)}>{l}</a>)}</div>
        <div className="soc"><a href={GITHUB} target="_blank" rel="noopener">GH</a><a href={LINKEDIN} target="_blank" rel="noopener">IN</a><a href="resume.pdf" target="_blank" rel="noopener">CV</a></div>
      </nav>

      <header id="hero">
        <h1 className="hh" aria-label="Explore my portfolio"><span className="l1">EXPLORE MY</span><span className="l2">PORTFOLIO</span></h1>
        <div className="sil"><img src={sil} alt="Aviral Pandey" /></div>
        <p className="hl">SOFTWARE ENGINEER<br />CLASS OF 2027</p>
        <div className="hr"><p>I'M PASSIONATE ABOUT BUILDING BACKEND AND AI SYSTEMS THAT HOLD UP.</p><ul><li>BACKEND</li><li>CLOUD</li><li>APPLIED AI</li></ul></div>
      </header>

      <section id="about">
        <div className="ink" style={{ backgroundImage: inkUrl ? `url(${inkUrl})` : undefined }} />
        <div className="acard">
          <div className="beam" />
          <svg className="afig" viewBox="0 0 200 300" aria-hidden="true">
            <defs>
              <pattern id="stripe" width="14" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="#d4c2a8" /><rect x="3" width="5" height="10" fill="#a9754a" /></pattern>
              <clipPath id="hc"><ellipse cx="0" cy="0" rx="28" ry="38" /></clipPath>
            </defs>
            <g fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round">
              <path d="M66 158H99L88 258L60 250Z" fill="#2a2c36" /><path d="M101 158H134L140 250L112 258Z" fill="#2a2c36" />
              <path d="M52 248L90 256L86 272L48 264Z" fill="#efe6d6" stroke="#0d0d12" strokeWidth="2" /><path d="M110 256L148 248L152 264L114 272Z" fill="#efe6d6" stroke="#0d0d12" strokeWidth="2" />
              <path d="M66 80h68l40-20 8 18-44 40v40H66v-40L22 78l8-18z" fill="url(#stripe)" />
              <path d="M84 80l16 16 16-16-8-2-8 8-8-8z" fill="#efe3cf" stroke="none" />
              <circle cx="178" cy="68" r="7" fill="#e0ae82" stroke="none" /><circle cx="26" cy="68" r="7" fill="#e0ae82" stroke="none" />
              <g transform="translate(100 46)"><ellipse rx="30.5" ry="40.5" fill="#fff" /><image href={me} x="-28" y="-38" width="56" height="76" preserveAspectRatio="xMidYMid slice" clipPath="url(#hc)" /></g>
            </g>
          </svg>
          <p className="atx t1">TURNING MESSY DATA INTO FAST, DEPENDABLE SYSTEMS</p>
          <p className="atx t2">BASED IN INDIA • WORLDWIDE</p>
          <div className="atx t3"><b>DISCIPLINE & CRAFT — BACKEND · CLOUD · APPLIED AI</b><p>I'M AVIRAL, A CLOUD COMPUTING UNDERGRAD AT SRM IST. I TURN MESSY DOCUMENTS, DATA AND RULES INTO RELIABLE SYSTEMS, WITH INTENTIONAL ENGINEERING AND MEASURABLE IMPACT.</p></div>
          <div className="atx t4"><a className="pill w" href={'mailto:' + EMAIL}>GET IN TOUCH ↗</a><a className="pill" href="resume.pdf" target="_blank" rel="noopener">RESUME</a></div>
        </div>
        <h2 className="aw a1">ABOUT</h2><h2 className="aw a2">ME</h2>
      </section>

      <section id="exp"><div className="hpin">
        <div className="ghost"><div className="gtrack">{['AUTOMATED INSPECTION', '2025', 'DEEP LEARNING RESEARCH', 'PYTORCH', 'RAG SYSTEMS'].map(w => <span key={w}>{w}</span>)}</div></div>
        <i className="hbar" />
        <div className="hrail">
          <div className="hp"><span className="kick">ORIGIN & FOUNDATIONS</span><h3>WHERE<br />I'VE BEEN</h3><p>My professional journey through different roles and environments.</p></div>
          {JOBS.map(j => (
            <div className="hp" key={j.sub}>
              <span className="kick">{j.sub}</span><span className="range">{j.range}</span>
              <span className="meta">{j.kind}</span>
              <h3>{j.t.toUpperCase().split(' ').slice(0, 2).join(' ')}<br />{j.t.toUpperCase().split(' ').slice(2).join(' ')}</h3>
              <p>{j.p}</p>
              <div className="ms">{j.m.map(([k, v]) => <div key={k}><em>{k}</em><span>{v}</span></div>)}</div>
            </div>
          ))}
        </div>
        <div className="htabs"><span className="htab on">Origin</span>{JOBS.map(j => <span className="htab" key={j.tab}>{j.tab}</span>)}</div>
      </div></section>
      <section id="creds">
        <span className="ghostlab">CERTIFICATIONS</span>
        <div className="cwrap" ref={credsRef}>
          {webgl ? (items && <FlexCarousel items={items} preset="liquid" intro="rise" fit="natural" cardHeight={0.46} gap={18} radius={6} focusOnClick captions captureWheel={false} />)
            : <div className="cfall">{CREDS.map(c => <div key={c.t}><b>{c.t}</b><span>{c.type} · {c.org}</span></div>)}</div>}
        </div>
        <p className="clab">CREDENTIALS</p>
      </section>

      <section id="works">
        <span className="wtitle">WORKS '26</span>
        <span className="wlab" />
        <ul className="wl">{WORKS.map(w => <li key={w.t}>{w.t}</li>)}</ul>
        <div className="wcards">{WORKS.map(w => (
          <article className="wc" key={w.t}><span>{w.tag}</span><h4>{w.t}</h4><p>{w.p}</p><div className="more"><p>{w.long}</p><ul>{w.stack.map(s => <li key={s}>{s}</li>)}</ul>{w.href && <a href={w.href} target="_blank" rel="noopener">OPEN ↗</a>}</div></article>
        ))}</div>
        <p className="whint">↓ SCROLL TO CYCLE</p>
      </section>

      <section id="lead">
        <div className="exph"><span className="kick">LEADERSHIP & ORGANIZATIONS</span><h2>WHERE<br />I'VE LED</h2></div>
        <ScrollStack useWindowScroll smoothScroll={false} stackPosition="14%" itemDistance={140} itemStackDistance={28} itemScale={0.04} baseScale={0.85} dimAmount={0.28} holdDistance={260}>
          {LEAD.map(l => (
            <ScrollStackItem key={l.org} itemClassName="xcard">
              <div className="xtop"><span>{l.org}</span><span>{l.when}</span></div>
              <h3>{l.role.toUpperCase()}</h3>
              {l.hl && <p>{l.hl}</p>}
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </section>
      <section id="services">
        <h2 className="rvl">THE SERVICES<br />I PROVIDE</h2>
        <p className="rvl sp">Backend, cloud and applied-AI work, built with intention and measured impact.</p>
        <div className="acc">
          {SERVICES.map((s, i) => (
            <div key={s.t} className={'ai' + (open === i ? ' open' : '')} onClick={() => setOpen(open === i ? -1 : i)}>
              <div className="ah"><span>{i + 1}</span><b>{s.t.toUpperCase()}</b><i>⌄</i></div>
              <div className="ab"><div><p>{s.p}</p><small>DELIVERABLES: {s.d}</small><a href={'mailto:' + EMAIL} onClick={e => e.stopPropagation()}>INQUIRE ↗</a></div></div>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact">
        <h2 className="lt">LET'S TALK</h2>
        <div className="pills"><a href={GITHUB} target="_blank" rel="noopener">GITHUB</a><a href={LINKEDIN} target="_blank" rel="noopener">LINKEDIN</a><a href="resume.pdf" target="_blank" rel="noopener">RESUME</a><a href={'mailto:' + EMAIL}>EMAIL</a><button className="w" onClick={copy}>{copied ? 'COPIED ✓' : 'CONTACT ME'}</button></div>
        <div className="fl"><span>PORTFOLIO. ALL RIGHTS RESERVED</span><span>DESIGN BY AVIRAL PANDEY</span></div>
      </footer>
    </div>
  )
}

