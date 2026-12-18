import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react'
import Lenis from 'lenis'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Command, Search, ArrowDown, CornerDownLeft } from 'lucide-react'
import { Cursor, Magnetic, Scramble, Typewriter } from './ui.jsx'
import { Stats, Marquee, About, Research, Explorer, Publications, Skills, Experience, Awards, Beyond, Contact } from './sections.jsx'
import { useContent } from './content.jsx'

const Crystal = lazy(() => import('./Crystal.jsx'))
const NAV = [['about', 'About'], ['research', 'Research'], ['explorer', 'Explorer'], ['publications', 'Papers'], ['skills', 'Skills'], ['experience', 'Experience'], ['awards', 'Awards'], ['contact', 'Contact']]

function goTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -20, duration: 1.4 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

function Palette({ open, setOpen, copyEmail }) {
  const { profile } = useContent()
  const [q, setQ] = useState('')
  const [i, setI] = useState(0)
  const items = useMemo(() => [
    ...NAV.map(([id, l]) => ({ l: `Go to ${l}`, run: () => goTo(id) })),
    { l: 'Copy email address', run: copyEmail },
    { l: 'Open LinkedIn', run: () => window.open(profile.linkedin, '_blank') },
    { l: 'Back to top', run: () => window.__lenis?.scrollTo(0) },
  ].filter((x) => x.l.toLowerCase().includes(q.toLowerCase())), [q, copyEmail, profile])
  useEffect(() => { setI(0) }, [q])
  useEffect(() => { if (open) setQ('') }, [open])
  const key = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setI((v) => Math.min(v + 1, items.length - 1)) }
    if (e.key === 'ArrowUp') { e.preventDefault(); setI((v) => Math.max(v - 1, 0)) }
    if (e.key === 'Enter' && items[i]) { setOpen(false); setTimeout(items[i].run, 50) }
  }
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] grid place-items-start justify-center pt-[18vh] bg-black/60 backdrop-blur-sm px-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
          <motion.div className="glass w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl" initial={{ y: -20, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: -10, scale: 0.97 }} onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <Search className="w-4 h-4 text-white/40" />
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={key} placeholder="Jump to a section or action…" className="bg-transparent outline-none flex-1 placeholder:text-white/30" />
              <kbd className="text-[10px] font-mono border border-white/15 rounded px-1.5 py-0.5 text-white/40">ESC</kbd>
            </div>
            <ul className="p-2 max-h-72 overflow-auto">
              {items.map((it, n) => (
                <li key={it.l}><button onMouseEnter={() => setI(n)} onClick={() => { setOpen(false); setTimeout(it.run, 50) }} className={`w-full flex items-center justify-between text-left px-4 py-3 rounded-xl text-sm ${n === i ? 'bg-white/10' : ''}`}>
                  {it.l}{n === i && <CornerDownLeft className="w-4 h-4 text-white/40" />}</button></li>
              ))}
              {!items.length && <li className="px-4 py-6 text-center text-white/40 text-sm">Nothing here.</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  const { profile } = useContent()
  const pointer = useRef({ x: 0, y: 0 })
  const heroScroll = useRef(0)
  const [pal, setPal] = useState(false)
  const [copied, setCopied] = useState(false)
  const { scrollYProgress } = useScroll()
  const prog = useSpring(scrollYProgress, { stiffness: 140, damping: 24 })

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09 })
    window.__lenis = lenis
    let raf
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    const onScroll = () => { heroScroll.current = Math.min(1, window.scrollY / window.innerHeight) }
    const onMove = (e) => { pointer.current = { x: (e.clientX / innerWidth - 0.5) * 2, y: (e.clientY / innerHeight - 0.5) * 2 } }
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setPal((v) => !v) }
      if (e.key === 'Escape') setPal(false)
    }
    window.addEventListener('scroll', onScroll); window.addEventListener('mousemove', onMove); window.addEventListener('keydown', onKey)
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.removeEventListener('scroll', onScroll); window.removeEventListener('mousemove', onMove); window.removeEventListener('keydown', onKey) }
  }, [])

  const copyEmail = () => { navigator.clipboard?.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800) }

  return (
    <div className="grain relative">
      <Cursor />
      <motion.div className="fixed top-0 left-0 right-0 h-[3px] z-[80] origin-left bg-gradient-to-r from-co via-ele to-ox" style={{ scaleX: prog }} />

      <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4">
        <nav className="glass rounded-full pl-5 pr-2 py-2 flex items-center gap-1 max-w-full">
          <button onClick={() => window.__lenis?.scrollTo(0)} className="font-serif text-lg mr-3 whitespace-nowrap">P<span className="text-ele">.</span>Jain</button>
          <div className="hidden lg:flex items-center">
            {NAV.slice(0, -1).map(([id, l]) => <button key={id} onClick={() => goTo(id)} className="px-3 py-1.5 text-sm text-white/60 hover:text-white rounded-full hover:bg-white/10 transition">{l}</button>)}
          </div>
          <button onClick={() => setPal(true)} className="ml-2 flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 text-xs text-white/60 hover:text-white hover:bg-white/10 transition">
            <Command className="w-3.5 h-3.5" /><span className="hidden sm:inline">Search</span><kbd className="font-mono text-[10px] text-white/40">⌘K</kbd>
          </button>
          <button onClick={() => goTo('contact')} className="ml-1 px-4 py-1.5 rounded-full bg-white text-ink text-sm font-medium">Contact</button>
        </nav>
      </header>
      <Palette open={pal} setOpen={setPal} copyEmail={copyEmail} />

      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-start lg:items-center overflow-hidden">
        <div className="absolute inset-0 bg-grid" />
        <div className="blob absolute -top-32 -left-32 w-[540px] h-[540px] rounded-full bg-co/25 blur-[120px]" />
        <div className="blob absolute top-1/3 -right-40 w-[600px] h-[600px] rounded-full bg-ox/15 blur-[140px]" style={{ animationDelay: '-8s' }} />
        <div className="blob absolute bottom-0 left-1/3 w-[420px] h-[420px] rounded-full bg-ele/10 blur-[120px]" style={{ animationDelay: '-14s' }} />
        <div className="absolute inset-x-0 bottom-0 h-[46%] lg:inset-0 lg:h-auto lg:left-[28%]" aria-hidden>
          <Suspense fallback={null}><Crystal pointer={pointer} scroll={heroScroll} /></Suspense>
        </div>
        <div className="relative z-10 px-6 max-w-7xl mx-auto w-full pt-28 lg:pt-32 pb-24">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-mono text-white/70">
            <span className="w-2 h-2 rounded-full bg-ele animate-pulse" /> {profile.school}
          </motion.div>
          <h1 className="font-serif mt-7 text-[clamp(4.5rem,10vw,9rem)] leading-[0.92] tracking-tight">
            <motion.span className="block" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}><Scramble text={profile.name.split(" ")[0]} /></motion.span>
            <motion.span className="block text-gradient italic" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}><Scramble text={profile.name.split(" ").slice(1).join(" ")} /></motion.span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="mt-6 lg:mt-8 text-lg md:text-2xl text-white/70 max-w-xl min-h-[5.5rem] leading-relaxed">
            {profile.tagline} <Typewriter words={profile.typewriter} />
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }} className="mt-6 lg:mt-10 flex flex-wrap gap-3 lg:gap-4">
            <Magnetic><button onClick={() => goTo('research')} className="px-6 py-3.5 rounded-full bg-white text-ink font-medium inline-flex items-center gap-2">Research <ArrowDown className="w-4 h-4" /></button></Magnetic>
            <Magnetic><button onClick={() => goTo('publications')} className="px-6 py-3.5 rounded-full border border-white/20 hover:bg-white/10 transition">Publications</button></Magnetic>
          </motion.div>
          <div className="absolute bottom-6 left-6 hidden md:block font-mono text-[11px] text-white/35 max-w-xs leading-relaxed">
            <span className="text-pd">●</span> Pd &nbsp; <span className="text-co">●</span> Co &nbsp; <span className="text-ox">●</span> O &nbsp; <span className="text-ele">·</span> electrons<br />PdCoO₂: metallic Pd layers between insulating CoO₂ layers. Move your mouse.
          </div>
        </div>
      </section>

      <Stats />
      <Marquee />
      <About />
      <Research />
      <Explorer />
      <Publications />
      <Skills />
      <Experience />
      <Awards />
      <Beyond />
      <Contact copyEmail={copyEmail} copied={copied} />
      <footer className="border-t border-white/10 py-8 text-center text-xs font-mono text-white/30">© 2026 {profile.name} · Built with React, three.js, Framer Motion &amp; Lenis</footer>
    </div>
  )
}
