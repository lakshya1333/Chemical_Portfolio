import { useMemo, useState, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Medal, Award, Star, BookOpen, GraduationCap, FlaskConical, Thermometer, Snowflake, Mic2, FileText, Send } from 'lucide-react'
import { Reveal, SectionHead, Spot, Tilt, Counter, Magnetic, SplitText } from './ui.jsx'
import { useContent } from './content.jsx'

/* ---------- STATS + MARQUEE ---------- */
export function Stats() {
  const { stats } = useContent()
  return (
    <section className="relative px-6 max-w-7xl mx-auto -mt-10 z-10">
      <Reveal>
        <div className="glass rounded-3xl grid grid-cols-2 md:grid-cols-5 divide-x divide-y md:divide-y-0 divide-white/10 overflow-hidden">
          {stats.map((s) => (
            <div key={s.label} className="p-6 md:p-8">
              <div className="font-serif text-4xl md:text-5xl text-gradient"><Counter value={s.value} decimals={s.decimals || 0} suffix={s.suffix || ''} /></div>
              <div className="mt-2 text-xs font-mono uppercase tracking-wider text-white/50">{s.label}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}

export function Marquee() {
  const { profile } = useContent()
  const words = profile.marquee
  const row = [...words, ...words]
  return (
    <div className="relative overflow-hidden py-14 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
      <div className="marquee flex gap-12 whitespace-nowrap w-max font-serif italic text-3xl md:text-5xl text-white/20">
        {row.map((w, i) => <span key={i} className="flex items-center gap-12">{w}<span className="text-ele/60 not-italic text-2xl">✦</span></span>)}
      </div>
    </div>
  )
}

/* ---------- ABOUT ---------- */
export function About() {
  const { education, profile } = useContent()
  return (
    <section id="about" className="px-6 max-w-7xl mx-auto py-24">
      <div className="grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-3">
          <SectionHead index="01" kicker="About" title={profile.aboutTitle} />
          <Reveal delay={0.1}>
            <div className="space-y-5 text-lg text-white/65 leading-relaxed max-w-2xl">
              {profile.about.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </Reveal>
        </div>
        <div className="lg:col-span-2 space-y-4 lg:pt-28">
          {profile.photo && <Reveal><div className="relative mx-auto w-56 h-56 mb-4"><div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-co via-ele to-ox opacity-60 blur-xl" /><img src={profile.photo} alt={profile.name} className="relative w-full h-full object-cover rounded-full border border-white/20" /></div></Reveal>}
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.1}>
              <Spot className="glass rounded-2xl p-5 flex items-center gap-5">
                <Ring value={e.score} max={e.max} />
                <div className="min-w-0">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-ele/80">{e.years}</div>
                  <div className="font-serif text-xl leading-tight mt-1">{e.degree}</div>
                  <div className="text-sm text-white/55 mt-1">{e.school}</div>
                  <div className="text-xs text-white/40 mt-0.5">{e.note}</div>
                </div>
              </Spot>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Ring({ value, max }) {
  const r = 30, c = 2 * Math.PI * r
  return (
    <div className="relative w-[76px] h-[76px] shrink-0">
      <svg viewBox="0 0 76 76" className="-rotate-90 w-full h-full">
        <circle cx="38" cy="38" r={r} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="5" />
        <motion.circle cx="38" cy="38" r={r} fill="none" stroke="url(#g)" strokeWidth="5" strokeLinecap="round" strokeDasharray={c}
          initial={{ strokeDashoffset: c }} whileInView={{ strokeDashoffset: c * (1 - value / max) }} viewport={{ once: true }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }} />
        <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stopColor="#6c93ff" /><stop offset="1" stopColor="#6ef3ff" /></linearGradient></defs>
      </svg>
      <div className="absolute inset-0 grid place-items-center font-mono text-sm">{value}</div>
    </div>
  )
}

/* ---------- RESEARCH BENTO ---------- */
export function Research() {
  const { research } = useContent()
  return (
    <section id="research" className="px-6 max-w-7xl mx-auto py-24">
      <SectionHead index="02" kicker="Research" title="From crystal growth to quantum transport." sub="Hover the cards. Each one is a thread of the work, from the Ph.D. back through undergraduate projects and industry." />
      <div className="grid md:grid-cols-4 auto-rows-[minmax(220px,auto)] gap-4">
        {research.map((r, i) => (
          <Reveal key={r.id} delay={(i % 3) * 0.08} className={r.span}>
            <Spot className="glass rounded-3xl p-7 h-full flex flex-col justify-between group transition-transform hover:-translate-y-1">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-ele/80">{r.tag}</span>
                  <ArrowUpRight className="w-5 h-5 text-white/30 group-hover:text-ele group-hover:rotate-12 transition" />
                </div>
                <h3 className={`font-serif mt-4 leading-tight ${i === 0 ? 'text-4xl md:text-5xl' : 'text-2xl'}`}>{r.title}</h3>
                <p className="mt-4 text-white/60 leading-relaxed">{r.body}</p>
              </div>
              <div className="flex flex-wrap gap-2 mt-6">
                {r.chips.map((c) => <span key={c} className="text-xs font-mono px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-white/70">{c}</span>)}
              </div>
              {i === 0 && <LayerArt />}
            </Spot>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function LayerArt() {
  return (
    <svg viewBox="0 0 400 160" className="absolute right-0 bottom-0 w-[70%] opacity-40 pointer-events-none">
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${20 + i * 8} ${20 + i * 26})`}>
          <path d="M0 40 L180 0 L360 40 L180 80 Z" fill={i % 2 ? 'rgba(108,147,255,.18)' : 'rgba(228,232,242,.16)'} stroke={i % 2 ? '#6c93ff' : '#e4e8f2'} strokeOpacity=".6" />
        </g>
      ))}
    </svg>
  )
}

/* ---------- RESISTIVITY EXPLORER ---------- */
export function Explorer() {
  const [x, setX] = useState(0.15)
  const [hover, setHover] = useState(null)
  const W = 760, H = 360, m = { l: 56, r: 20, t: 20, b: 46 }
  const lo = Math.log10(0.05), hi = Math.log10(300)
  const sx = (T) => m.l + ((Math.log10(T) - lo) / (hi - lo)) * (W - m.l - m.r)
  const sy = (r) => H - m.b - (r / 1.4) * (H - m.t - m.b)
  const rho = (T, xx) => {
    const ph = (T / 300) * (T ** 4 / (T ** 4 + 60 ** 4))
    const kondo = xx * 0.55 * Math.log(1 + 40 / T)
    return 0.005 + 0.3 * xx + ph + kondo
  }
  const Ts = useMemo(() => Array.from({ length: 160 }, (_, i) => 10 ** (lo + (i / 159) * (hi - lo))), [])
  const path = Ts.map((T, i) => `${i ? 'L' : 'M'}${sx(T).toFixed(1)} ${sy(rho(T, x)).toFixed(1)}`).join(' ')
  const base = Ts.map((T, i) => `${i ? 'L' : 'M'}${sx(T).toFixed(1)} ${sy(rho(T, 0)).toFixed(1)}`).join(' ')
  const Tf = 3 + 25 * x
  const ticks = [0.1, 1, 10, 100]
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - r.left) / r.width) * W
    const f = Math.min(1, Math.max(0, (px - m.l) / (W - m.l - m.r)))
    setHover(10 ** (lo + f * (hi - lo)))
  }
  return (
    <section id="explorer" className="px-6 max-w-7xl mx-auto py-24">
      <SectionHead index="03" kicker="Interactive" title="Dial in the Cr and watch the Kondo upturn appear." sub="A schematic of what Pahuni’s measurements look for: in a clean metal resistivity falls on cooling; add magnetic Cr moments and it turns back up at low temperature." />
      <Reveal>
        <div className="glass rounded-3xl p-5 md:p-8">
          <div className="flex flex-wrap items-center gap-6 mb-6">
            <label className="flex-1 min-w-[260px]">
              <div className="flex justify-between font-mono text-xs uppercase tracking-widest text-white/50 mb-3">
                <span>Cr content x in PdCo₁₋ₓCrₓO₂</span><span className="text-ele text-base">{x.toFixed(2)}</span>
              </div>
              <input type="range" min="0" max="0.3" step="0.005" value={x} onChange={(e) => setX(+e.target.value)}
                className="w-full accent-[#6ef3ff] h-1.5 cursor-pointer" aria-label="Chromium content" />
            </label>
            <div className="flex gap-3">
              {[0, 0.05, 0.15, 0.3].map((v) => (
                <button key={v} onClick={() => setX(v)} className="px-3 py-1.5 rounded-full border border-white/15 text-xs font-mono hover:bg-white/10 transition">x={v}</button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto -mx-2 px-2"><svg viewBox={`0 0 ${W} ${H}`} className="w-full min-w-[680px] select-none" onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
            <defs>
              <linearGradient id="curve" x1="0" x2="1"><stop offset="0" stopColor="#ff7a68" /><stop offset=".5" stopColor="#6c93ff" /><stop offset="1" stopColor="#6ef3ff" /></linearGradient>
            </defs>
            <rect x={sx(0.05)} y={m.t} width={sx(4) - sx(0.05)} height={H - m.t - m.b} fill="rgba(255,122,104,.07)" />
            <rect x={sx(4)} y={m.t} width={sx(300) - sx(4)} height={H - m.t - m.b} fill="rgba(108,147,255,.06)" />
            <text x={sx(0.05) + 8} y={m.t + 16} fill="#ff9d8f" fontSize="11" fontFamily="JetBrains Mono, monospace">DILUTION FRIDGE · 50 mK – 4 K</text>
            <text x={sx(4) + 8} y={m.t + 16} fill="#9db2ff" fontSize="11" fontFamily="JetBrains Mono, monospace">He-FLOW CRYOSTAT · 4 – 300 K · up to 16 T</text>
            {ticks.map((t) => (
              <g key={t}><line x1={sx(t)} x2={sx(t)} y1={m.t} y2={H - m.b} stroke="rgba(255,255,255,.07)" />
                <text x={sx(t)} y={H - m.b + 22} fill="rgba(255,255,255,.5)" fontSize="12" textAnchor="middle" fontFamily="JetBrains Mono">{t} K</text></g>
            ))}
            <line x1={m.l} x2={W - m.r} y1={H - m.b} y2={H - m.b} stroke="rgba(255,255,255,.25)" />
            <line x1={m.l} x2={m.l} y1={m.t} y2={H - m.b} stroke="rgba(255,255,255,.25)" />
            <text x="16" y={H / 2} fill="rgba(255,255,255,.5)" fontSize="12" transform={`rotate(-90 16 ${H / 2})`} textAnchor="middle" fontFamily="JetBrains Mono, monospace">resistivity ρ (arb. units)</text>
            <path d={base} fill="none" stroke="rgba(255,255,255,.25)" strokeDasharray="4 5" />
            <text x={sx(0.2)} y={sy(rho(0.2, 0)) - 8} fill="rgba(255,255,255,.4)" fontSize="11" fontFamily="JetBrains Mono, monospace">x = 0 (ultrapure)</text>
            <motion.path d={path} fill="none" stroke="url(#curve)" strokeWidth="3.5" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 2 }} />
            {x > 0.01 && <g>
              <line x1={sx(Tf)} x2={sx(Tf)} y1={m.t + 24} y2={H - m.b} stroke="#ffd36e" strokeDasharray="3 4" />
              <text x={sx(Tf) + 6} y={m.t + 38} fill="#ffd36e" fontSize="11" fontFamily="JetBrains Mono, monospace">spin-glass freezing (schematic)</text>
            </g>}
            {hover && <g>
              <line x1={sx(hover)} x2={sx(hover)} y1={m.t} y2={H - m.b} stroke="#6ef3ff" strokeOpacity=".5" />
              <circle cx={sx(hover)} cy={sy(rho(hover, x))} r="6" fill="#6ef3ff" />
              <text x={Math.min(sx(hover) + 10, W - 130)} y={sy(rho(hover, x)) - 12} fill="#fff" fontSize="12" fontFamily="JetBrains Mono">{hover < 1 ? hover.toFixed(2) : hover.toFixed(0)} K · ρ {rho(hover, x).toFixed(2)}</text>
            </g>}
          </svg></div>
          <p className="mt-4 text-xs text-white/40 font-mono md:hidden">Swipe the chart sideways to see the full range.</p>
          <p className="mt-2 text-xs text-white/40 font-mono">Illustrative model only. Not measured data. Ranges shown are the instruments listed on the CV.</p>
        </div>
      </Reveal>
    </section>
  )
}

/* ---------- PUBLICATIONS ---------- */
const TYPE = { journal: { l: 'Journal', c: '#6ef3ff', I: FileText }, submitted: { l: 'Submitted', c: '#ffd36e', I: Send }, talk: { l: 'Conference', c: '#ff8f7a', I: Mic2 } }
export function Publications() {
  const { publications } = useContent()
  const [f, setF] = useState('all')
  const [open, setOpen] = useState(null)
  const list = publications.filter((p) => f === 'all' || p.type === f)
  const Authors = ({ a }) => <>{a.split(/(P\. Jain)/).map((s, i) => s === 'P. Jain' ? <b key={i} className="text-white font-semibold">{s}</b> : s)}</>
  return (
    <section id="publications" className="px-6 max-w-7xl mx-auto py-24">
      <SectionHead index="04" kicker="Publications" title="Papers, preprints and talks." />
      <Reveal>
        <div className="flex flex-wrap gap-2 mb-8">
          {['all', 'journal', 'submitted', 'talk'].map((k) => (
            <button key={k} onClick={() => setF(k)} className={`relative px-4 py-2 rounded-full text-sm font-mono capitalize transition ${f === k ? 'text-ink' : 'text-white/70 hover:text-white border border-white/10'}`}>
              {f === k && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-ele" />}
              <span className="relative">{k === 'talk' ? 'conference' : k}</span>
            </button>
          ))}
        </div>
      </Reveal>
      <motion.div layout className="space-y-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => {
            const t = TYPE[p.type]; const id = p.title
            return (
              <motion.div layout key={id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35 }}>
                <Tilt max={2.5}>
                  <Spot className="glass rounded-2xl p-5 md:p-6 cursor-pointer" onClick={() => setOpen(open === id ? null : id)} data-hover>
                    <div className="flex gap-5 items-start">
                      <div className="font-serif text-3xl text-white/25 w-16 shrink-0 pt-0.5">{p.year}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full" style={{ color: t.c, background: t.c + '1a' }}><t.I className="w-3 h-3" />{t.l}</span>
                          {p.first && <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-white/80">First author</span>}
                        </div>
                        <h3 className="text-lg md:text-xl font-medium leading-snug">{p.title}</h3>
                        <div className="text-sm text-white/50 mt-2 italic">{p.venue}</div>
                        <AnimatePresence>{open === id && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                            <div className="text-sm text-white/60 mt-3 pt-3 border-t border-white/10 leading-relaxed"><Authors a={p.authors} /></div>
                          </motion.div>)}</AnimatePresence>
                      </div>
                      <motion.div animate={{ rotate: open === id ? 45 : 0 }} className="text-white/40 text-2xl leading-none select-none">+</motion.div>
                    </div>
                  </Spot>
                </Tilt>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>
      <p className="mt-4 text-xs text-white/35 font-mono">* equal contribution. Click a card for the full author list.</p>
    </section>
  )
}

/* ---------- SKILLS ---------- */
export function Skills() {
  const { skills } = useContent()
  const [hover, setHover] = useState(skills[0].items[0])
  const [hg, setHg] = useState(skills[0])
  return (
    <section id="skills" className="px-6 max-w-7xl mx-auto py-24">
      <SectionHead index="05" kicker="Instrumentation" title="A periodic table of the lab." sub="Techniques Pahuni uses to make, shape and measure materials. Hover a tile." />
      <div className="grid lg:grid-cols-3 gap-6">
        {skills.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.1}>
            <div className="glass rounded-3xl p-6 h-full">
              <div className="font-mono text-xs uppercase tracking-widest mb-5" style={{ color: g.color }}>{g.group}</div>
              <div className="grid grid-cols-3 gap-2.5">
                {g.items.map((it) => (
                  <motion.button key={it.s} whileHover={{ y: -5, scale: 1.06 }} onMouseEnter={() => { setHover(it); setHg(g) }} onFocus={() => { setHover(it); setHg(g) }}
                    className="aspect-square rounded-xl border p-2 text-left flex flex-col justify-between transition-colors" style={{ borderColor: g.color + '40', background: hover === it ? g.color + '30' : g.color + '0d' }}>
                    <span className="text-[9px] font-mono text-white/40">{String(gi + 1)}.{g.items.indexOf(it) + 1}</span>
                    <span className="font-serif text-2xl font-semibold" style={{ color: g.color }}>{it.s}</span>
                  </motion.button>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <div className="mt-6 glass rounded-2xl p-6 flex items-center gap-5 min-h-[104px]">
          <FlaskConical className="w-8 h-8 shrink-0" style={{ color: hg.color }} />
          <AnimatePresence mode="wait">
            <motion.div key={hover.n} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>
              <div className="font-serif text-2xl">{hover.n}</div>
              <div className="text-white/55">{hover.d}</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  )
}

/* ---------- EXPERIENCE ---------- */
export function Experience() {
  const { timeline } = useContent()
  const [tab, setTab] = useState('research')
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const h = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const tabs = [['research', 'Research'], ['internships', 'Internships'], ['teaching', 'Teaching']]
  return (
    <section id="experience" className="px-6 max-w-5xl mx-auto py-24">
      <SectionHead index="06" kicker="Experience" title="Labs, internships and classrooms." />
      <Reveal>
        <div className="inline-flex glass rounded-full p-1 mb-12">
          {tabs.map(([k, l]) => (
            <button key={k} onClick={() => setTab(k)} className={`relative px-5 py-2 text-sm rounded-full font-mono transition ${tab === k ? 'text-ink' : 'text-white/60'}`}>
              {tab === k && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-white" />}
              <span className="relative">{l}</span>
            </button>
          ))}
        </div>
      </Reveal>
      <div ref={ref} className="relative pl-8 md:pl-12">
        <div className="absolute left-[7px] md:left-[11px] top-2 bottom-2 w-px bg-white/10" />
        <motion.div style={{ height: h }} className="absolute left-[7px] md:left-[11px] top-2 w-px bg-gradient-to-b from-ele to-co" />
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35 }} className="space-y-6">
            {timeline[tab].map((t, i) => (
              <div key={t.title} className="relative">
                <span className="absolute -left-[33px] md:-left-[45px] top-7 w-4 h-4 rounded-full bg-ink border-2 border-ele shadow-[0_0_14px_#6ef3ff]" />
                <Spot className="glass rounded-2xl p-6">
                  <div className="font-mono text-xs uppercase tracking-widest text-ele/80">{t.when}</div>
                  <h3 className="font-serif text-2xl mt-2">{t.title}</h3>
                  <div className="text-white/50 text-sm mt-1">{t.org}</div>
                  <ul className="mt-4 space-y-2 text-white/65 leading-relaxed">
                    {t.pts.map((p) => <li key={p} className="flex gap-3"><span className="text-ele mt-2 w-1 h-1 rounded-full bg-ele shrink-0" />{p}</li>)}
                  </ul>
                </Spot>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

/* ---------- AWARDS ---------- */
const ICON = { gold: [Medal, '#ffd36e'], silver: [Medal, '#d5dbea'], star: [Star, '#6ef3ff'], book: [BookOpen, '#9db2ff'] }
export function Awards() {
  const { awards } = useContent()
  const wrap = useRef(null)
  const [w, setW] = useState(0)
  return (
    <section id="awards" className="py-24 overflow-hidden">
      <div className="px-6 max-w-7xl mx-auto"><SectionHead index="07" kicker="Recognition" title="Medals, scholarships and honours." sub="Drag to explore." /></div>
      <div ref={wrap} className="pl-6 md:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
        <motion.div drag="x" dragConstraints={{ right: 0, left: -1500 }} dragElastic={0.1} className="flex gap-5 w-max cursor-grab active:cursor-grabbing pr-20" data-hover>
          {awards.map((a) => {
            const [I, c] = ICON[a.icon]
            return (
              <Spot key={a.title} className="glass rounded-3xl p-7 w-[320px] shrink-0 select-none">
                <div className="w-14 h-14 rounded-2xl grid place-items-center mb-6" style={{ background: c + '1f', color: c, boxShadow: `0 0 40px ${c}33` }}><I className="w-7 h-7" /></div>
                <h3 className="font-serif text-2xl leading-tight">{a.title}</h3>
                <div className="font-mono text-xs uppercase tracking-wider mt-2" style={{ color: c }}>{a.sub}</div>
                <p className="text-white/60 mt-4 leading-relaxed">{a.body}</p>
              </Spot>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- BEYOND ---------- */
export function Beyond() {
  const { extras } = useContent()
  return (
    <section className="px-6 max-w-7xl mx-auto py-16">
      <Reveal><div className="font-mono text-xs tracking-[0.3em] uppercase text-white/40 mb-6">Beyond the bench</div></Reveal>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {extras.map((e, i) => (
          <Reveal key={e.t} delay={i * 0.06}>
            <Spot className="glass rounded-2xl p-5 h-full">
              <div className="text-xs font-mono text-ele/70">{e.w}</div>
              <div className="font-medium mt-2 leading-snug">{e.t}</div>
              <div className="text-sm text-white/45 mt-1">{e.o}</div>
            </Spot>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- CONTACT ---------- */
export function Contact({ copyEmail, copied }) {
  const { profile } = useContent()
  return (
    <section id="contact" className="px-6 max-w-5xl mx-auto py-32 text-center">
      <Reveal><div className="font-mono text-xs tracking-[0.3em] uppercase text-ele mb-6">08 — Contact</div></Reveal>
      <h2 className="font-serif text-5xl md:text-7xl leading-[1.02] tracking-tight"><SplitText text={profile.contactTitle} /></h2>
      <Reveal delay={0.2}><p className="mt-6 text-lg text-white/55 max-w-xl mx-auto">{profile.contactBlurb}</p></Reveal>
      <Reveal delay={0.3}>
        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Magnetic><a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-white text-ink font-medium">{profile.email}<ArrowUpRight className="w-4 h-4" /></a></Magnetic>
          <Magnetic><button onClick={copyEmail} className="px-7 py-4 rounded-full border border-white/20 hover:bg-white/10 transition">{copied ? 'Copied ✓' : 'Copy email'}</button></Magnetic>
          <Magnetic><a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-7 py-4 rounded-full border border-white/20 hover:bg-white/10 transition">LinkedIn<ArrowUpRight className="w-4 h-4" /></a></Magnetic>
        </div>
      </Reveal>
    </section>
  )
}
