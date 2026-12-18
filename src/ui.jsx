import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform, animate } from 'framer-motion'

export function Reveal({ children, delay = 0, y = 28, className = '' }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  )
}

export function SplitText({ text, className = '', delay = 0 }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.12em] mr-[0.25em]" aria-hidden>
          <motion.span className="inline-block" initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.9, delay: delay + i * 0.06, ease: [0.16, 1, 0.3, 1] }}>{w}</motion.span>
        </span>
      ))}
    </span>
  )
}

export function SectionHead({ index, kicker, title, sub }) {
  return (
    <div className="mb-14 max-w-3xl">
      <Reveal><div className="font-mono text-xs tracking-[0.3em] uppercase text-ele flex items-center gap-3">
        <span className="text-white/40">{index}</span><span className="h-px w-10 bg-ele/60" />{kicker}</div></Reveal>
      <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl mt-4 leading-[1.05] tracking-tight"><SplitText text={title} /></h2>
      {sub && <Reveal delay={0.15}><p className="mt-5 text-lg text-white/60 leading-relaxed">{sub}</p></Reveal>}
    </div>
  )
}

export function Counter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(x) })
    return () => c.stop()
  }, [inView, value])
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>
}

const GLYPHS = '01·∙∗◇ρχΩ⟂∥'
export function Scramble({ text, className }) {
  const [out, setOut] = useState(text)
  const run = () => {
    let f = 0
    const id = setInterval(() => {
      f++
      setOut(text.split('').map((ch, i) => ch === ' ' ? ' ' : i < f / 2 ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]).join(''))
      if (f > text.length * 2) { clearInterval(id); setOut(text) }
    }, 28)
  }
  useEffect(run, [text])
  return <span className={className} onMouseEnter={run}>{out}</span>
}

export function Magnetic({ children, strength = 0.35, className = '' }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 14 }), sy = useSpring(y, { stiffness: 220, damping: 14 })
  const ref = useRef()
  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} className={`inline-block ${className}`}
      onMouseMove={(e) => { const r = ref.current.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength) }}
      onMouseLeave={() => { x.set(0); y.set(0) }}>{children}</motion.div>
  )
}

export function Spot({ children, className = '', as: Tag = 'div', ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return <Tag onMouseMove={onMove} className={`spot ${className}`} {...rest}>{children}</Tag>
}

export function Tilt({ children, className = '', max = 6 }) {
  const rx = useMotionValue(0), ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 200, damping: 20 }), sry = useSpring(ry, { stiffness: 200, damping: 20 })
  const ref = useRef()
  return (
    <motion.div ref={ref} style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }} className={className}
      onMouseMove={(e) => { const r = ref.current.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2); rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2) }}
      onMouseLeave={() => { rx.set(0); ry.set(0) }}>{children}</motion.div>
  )
}

export function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40 }), sy = useSpring(y, { stiffness: 500, damping: 40 })
  const [big, setBig] = useState(false)
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setOn(true); document.body.classList.add('has-cursor')
    const mv = (e) => { x.set(e.clientX); y.set(e.clientY); setBig(!!e.target.closest('a,button,[data-hover]')) }
    window.addEventListener('mousemove', mv)
    return () => { window.removeEventListener('mousemove', mv); document.body.classList.remove('has-cursor') }
  }, [])
  if (!on) return null
  return (
    <>
      <motion.div className="fixed z-[100] pointer-events-none rounded-full border border-ele/70 mix-blend-difference" style={{ x: sx, y: sy, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: big ? 64 : 28, height: big ? 64 : 28, backgroundColor: big ? 'rgba(110,243,255,.25)' : 'rgba(110,243,255,0)' }} transition={{ duration: 0.2 }} />
      <motion.div className="fixed z-[100] pointer-events-none w-1.5 h-1.5 rounded-full bg-ele" style={{ x, y, translateX: '-50%', translateY: '-50%' }} />
    </>
  )
}

export function Typewriter({ words: w0 }) {
  const words = w0 && w0.length ? w0 : ['']
  const [i, setI] = useState(0), [txt, setTxt] = useState(''), [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i % words.length]
    const t = setTimeout(() => {
      if (!del) { setTxt(w.slice(0, txt.length + 1)); if (txt.length + 1 === w.length) setTimeout(() => setDel(true), 1300) }
      else { setTxt(w.slice(0, txt.length - 1)); if (txt.length - 1 === 0) { setDel(false); setI(i + 1) } }
    }, del ? 30 : 70)
    return () => clearTimeout(t)
  }, [txt, del, i, words])
  return <span className="text-ele">{txt}<span className="caret">▍</span></span>
}
