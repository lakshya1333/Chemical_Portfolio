import { useEffect, useMemo, useRef, useState } from 'react'
import { CFG, configured, fetchRemote, merge } from './content.jsx'
import { defaults } from './data.js'

/* ---------------- Firebase REST helpers (no SDK) ---------------- */
const SESSION = 'pj-admin-session'
const AUTH = 'https://identitytoolkit.googleapis.com/v1/accounts'
const DOC = () => `https://firestore.googleapis.com/v1/projects/${CFG.projectId}/databases/(default)/documents/site/content`

const nice = (code) => ({
  EMAIL_NOT_FOUND: 'No account with that email.', INVALID_PASSWORD: 'Wrong password.', INVALID_LOGIN_CREDENTIALS: 'Wrong email or password.',
  USER_DISABLED: 'This account is disabled.', TOO_MANY_ATTEMPTS_TRY_LATER: 'Too many tries. Wait a few minutes and try again.',
  INVALID_EMAIL: 'That email doesn’t look right.', MISSING_PASSWORD: 'Please enter your password.',
}[String(code).split(' ')[0]] || 'Something went wrong (' + code + ').')

async function signIn(email, password) {
  const r = await fetch(`${AUTH}:signInWithPassword?key=${CFG.apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password, returnSecureToken: true }) })
  const d = await r.json()
  if (!r.ok) throw new Error(nice(d.error?.message))
  return { idToken: d.idToken, refreshToken: d.refreshToken, exp: Date.now() + (+d.expiresIn - 60) * 1000, email: d.email, uid: d.localId }
}
async function refresh(s) {
  const r = await fetch(`https://securetoken.googleapis.com/v1/token?key=${CFG.apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: `grant_type=refresh_token&refresh_token=${encodeURIComponent(s.refreshToken)}` })
  const d = await r.json()
  if (!r.ok) throw new Error('expired')
  return { ...s, idToken: d.id_token, refreshToken: d.refresh_token, exp: Date.now() + (+d.expires_in - 60) * 1000 }
}
async function resetMail(email) {
  const r = await fetch(`${AUTH}:sendOobCode?key=${CFG.apiKey}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ requestType: 'PASSWORD_RESET', email }) })
  if (!r.ok) throw new Error(nice((await r.json()).error?.message))
}
async function publish(session, json, prev) {
  const fields = { json: { stringValue: json } }
  if (prev) fields.prev = { stringValue: prev }
  const mask = ['json', ...(prev ? ['prev'] : [])].map((f) => 'updateMask.fieldPaths=' + f).join('&')
  const r = await fetch(`${DOC()}?${mask}`, { method: 'PATCH', headers: { Authorization: 'Bearer ' + session.idToken, 'Content-Type': 'application/json' }, body: JSON.stringify({ fields }) })
  if (r.status === 403 || r.status === 401) throw new Error('This account isn’t allowed to publish. Ask your brother/sister to check the security rules (SETUP.md step 5).')
  if (!r.ok) throw new Error('Could not publish (' + r.status + '). Check your internet and try again.')
}

/* ---------------- schema ---------------- */
const SPANS = [['md:col-span-2 md:row-span-2', 'Big (2×2)'], ['md:col-span-2', 'Wide'], ['md:col-span-1', 'Small']]
const ICONS = [['gold', 'Gold medal'], ['silver', 'Silver medal'], ['star', 'Star'], ['book', 'Book / scholarship']]
const TYPES = [['journal', 'Journal paper'], ['submitted', 'Submitted / preprint'], ['talk', 'Conference talk']]

const SECTIONS = [
  { id: 'profile', label: 'Basics & About', icon: '👤', kind: 'object', path: 'profile', help: 'Your name, the intro on the front page, the About text, photo and contact details.', fields: [
    { k: 'name', l: 'Full name', t: 'text', help: 'First word is shown big on the first line, the rest on the second line.' },
    { k: 'school', l: 'University / affiliation (small badge at the top)', t: 'text' },
    { k: 'tagline', l: 'Intro sentence on the front page', t: 'text', help: 'This sentence is followed by the animated words below.' },
    { k: 'typewriter', l: 'Animated words (separate with commas)', t: 'tags' },
    { k: 'aboutTitle', l: 'About heading', t: 'text' },
    { k: 'about', l: 'About paragraphs (leave a blank line between paragraphs)', t: 'paras' },
    { k: 'photo', l: 'Your photo (optional)', t: 'image' },
    { k: 'marquee', l: 'Scrolling keywords (separate with commas)', t: 'tags' },
    { k: 'email', l: 'Email', t: 'text' },
    { k: 'linkedin', l: 'LinkedIn link', t: 'text' },
    { k: 'contactTitle', l: 'Contact heading', t: 'text' },
    { k: 'contactBlurb', l: 'Contact sentence', t: 'textarea' },
  ] },
  { id: 'stats', label: 'Numbers strip', icon: '🔢', kind: 'list', path: 'stats', help: 'The big counting numbers under the first screen.', title: (i) => `${i.value}${i.suffix || ''} · ${i.label}`,
    blank: { value: 0, label: 'New number', suffix: '', decimals: 0 }, fields: [
      { k: 'value', l: 'Number', t: 'number' }, { k: 'suffix', l: 'Unit after the number (e.g. T, mK)', t: 'text' },
      { k: 'label', l: 'Label', t: 'text' }, { k: 'decimals', l: 'Decimal places', t: 'number' } ] },
  { id: 'education', label: 'Education', icon: '🎓', kind: 'list', path: 'education', help: 'Degrees with GPA rings.', title: (i) => i.degree,
    blank: { degree: 'New degree', school: '', years: '', score: 0, max: 4, note: '' }, fields: [
      { k: 'degree', l: 'Degree', t: 'text' }, { k: 'school', l: 'Institute', t: 'text' }, { k: 'years', l: 'Years', t: 'text' },
      { k: 'score', l: 'GPA / score', t: 'number' }, { k: 'max', l: 'Out of', t: 'number' }, { k: 'note', l: 'Note (advisor, minor…)', t: 'text' } ] },
  { id: 'research', label: 'Research cards', icon: '🔬', kind: 'list', path: 'research', help: 'The boxes in the Research section.', title: (i) => i.title,
    blank: { id: '', tag: '', title: 'New project', body: '', chips: [], span: 'md:col-span-1' }, fields: [
      { k: 'tag', l: 'Small label on top (e.g. Current · Ph.D.)', t: 'text' }, { k: 'title', l: 'Title', t: 'text' },
      { k: 'body', l: 'Description', t: 'textarea' }, { k: 'chips', l: 'Keywords (separate with commas)', t: 'tags' },
      { k: 'span', l: 'Card size', t: 'select', opts: SPANS, help: 'Tip: sizes should fill rows of 4 (Wide+Wide, Small+Small+Wide, …) to avoid gaps.' } ] },
  { id: 'publications', label: 'Publications & talks', icon: '📄', kind: 'list', path: 'publications', help: 'Papers, preprints and conference talks.', title: (i) => `${i.year} · ${i.title}`,
    blank: { type: 'journal', year: new Date().getFullYear(), title: 'New paper', authors: '', venue: '', first: false }, fields: [
      { k: 'type', l: 'Kind', t: 'select', opts: TYPES }, { k: 'year', l: 'Year', t: 'number' }, { k: 'title', l: 'Title', t: 'textarea' },
      { k: 'authors', l: 'Authors (write your name exactly as “P. Jain” to make it bold)', t: 'textarea' },
      { k: 'venue', l: 'Journal / conference', t: 'text' }, { k: 'first', l: 'I am the first author', t: 'bool' } ] },
  { id: 'skills', label: 'Lab skills', icon: '🧪', kind: 'list', path: 'skills', help: 'The “periodic table” tiles, grouped.', title: (i) => i.group,
    blank: { group: 'New group', color: '#8aa8ff', items: [] }, fields: [
      { k: 'group', l: 'Group name', t: 'text' }, { k: 'color', l: 'Colour', t: 'color' },
      { k: 'items', l: 'Techniques in this group', t: 'list', title: (i) => i.n, blank: { s: 'AB', n: 'New technique', d: '' }, fields: [
        { k: 's', l: 'Short symbol (2–4 letters)', t: 'text' }, { k: 'n', l: 'Full name', t: 'text' }, { k: 'd', l: 'What it is used for', t: 'text' } ] } ] },
  ...[['research', 'Experience: research', '🧬'], ['internships', 'Experience: internships', '✈️'], ['teaching', 'Experience: teaching', '👩‍🏫']].map(([k, l, ic]) => (
    { id: 'tl-' + k, label: l, icon: ic, kind: 'list', path: 'timeline.' + k, help: 'Shown in the matching tab of the Experience section, newest first.', title: (i) => i.title,
      blank: { when: '', title: 'New entry', org: '', pts: [] }, fields: [
        { k: 'when', l: 'When (e.g. Jan – May 2026)', t: 'text' }, { k: 'title', l: 'Title', t: 'text' }, { k: 'org', l: 'Where / who with', t: 'text' },
        { k: 'pts', l: 'What you did (one bullet per line)', t: 'lines' } ] })),
  { id: 'awards', label: 'Awards', icon: '🏅', kind: 'list', path: 'awards', help: 'The sliding award cards.', title: (i) => i.title,
    blank: { icon: 'star', title: 'New award', sub: '', body: '' }, fields: [
      { k: 'icon', l: 'Icon', t: 'select', opts: ICONS }, { k: 'title', l: 'Title', t: 'text' }, { k: 'sub', l: 'Where / when', t: 'text' }, { k: 'body', l: 'Short description', t: 'textarea' } ] },
  { id: 'extras', label: 'Beyond the bench', icon: '🏀', kind: 'list', path: 'extras', help: 'Extracurriculars and responsibilities.', title: (i) => i.t,
    blank: { t: 'New role', o: '', w: '' }, fields: [{ k: 't', l: 'Role', t: 'text' }, { k: 'o', l: 'Organisation', t: 'text' }, { k: 'w', l: 'Years', t: 'text' }] },
]

const getP = (o, p) => p.split('.').reduce((a, k) => a?.[k], o)
const setP = (o, p, v) => { const ks = p.split('.'); const c = { ...o }; let cur = c; ks.forEach((k, i) => { if (i === ks.length - 1) cur[k] = v; else { cur[k] = { ...cur[k] }; cur = cur[k] } }); return c }

/* ---------------- field inputs ---------------- */
const base = 'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100'
function Field({ f, value, onChange }) {
  const label = <label className="block text-sm font-semibold text-slate-700 mb-1.5">{f.l}</label>
  const help = f.help && <p className="text-xs text-slate-500 mt-1.5">{f.help}</p>
  if (f.t === 'list') return <div className="mt-2">{label}<ListEditor fields={f.fields} blank={f.blank} title={f.title} value={value || []} onChange={onChange} nested /></div>
  if (f.t === 'bool') return <label className="flex items-center gap-3 py-2 cursor-pointer"><input type="checkbox" className="w-5 h-5 accent-indigo-600" checked={!!value} onChange={(e) => onChange(e.target.checked)} /><span className="text-sm font-semibold text-slate-700">{f.l}</span></label>
  if (f.t === 'select') return <div>{label}<select className={base} value={value} onChange={(e) => onChange(e.target.value)}>{f.opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>{help}</div>
  if (f.t === 'color') return <div>{label}<input type="color" value={value || '#8aa8ff'} onChange={(e) => onChange(e.target.value)} className="h-12 w-24 rounded-xl border border-slate-300 bg-white p-1" /></div>
  if (f.t === 'number') return <div>{label}<input type="number" step="any" className={base} value={value ?? ''} onChange={(e) => onChange(e.target.value === '' ? '' : +e.target.value)} />{help}</div>
  if (f.t === 'textarea') return <div>{label}<textarea rows={4} className={base} value={value || ''} onChange={(e) => onChange(e.target.value)} />{help}</div>
  if (f.t === 'paras') return <div>{label}<textarea rows={12} className={base} value={(value || []).join('\n\n')} onChange={(e) => onChange(e.target.value.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean))} />{help}</div>
  if (f.t === 'lines') return <TextList f={f} value={value} onChange={onChange} sep={/\n/} join={'\n'} rows={5} label={label} help={help} />
  if (f.t === 'tags') return <TextList f={f} value={value} onChange={onChange} sep={/,/} join={', '} rows={2} label={label} help={help} />
  if (f.t === 'image') return <ImageField label={label} value={value} onChange={onChange} />
  return <div>{label}<input className={base} value={value || ''} onChange={(e) => onChange(e.target.value)} />{help}</div>
}
// keep raw text while typing; parse on blur so commas/newlines aren't eaten
function TextList({ value, onChange, sep, join, rows, label, help }) {
  const [txt, setTxt] = useState((value || []).join(join))
  const last = useRef(value)
  useEffect(() => { if (value !== last.current) { setTxt((value || []).join(join)); last.current = value } }, [value])
  const commit = (t) => { const arr = t.split(sep).map((s) => s.trim()).filter(Boolean); last.current = arr; onChange(arr) }
  return <div>{label}<textarea rows={rows} className={base} value={txt} onChange={(e) => { setTxt(e.target.value); commit(e.target.value) }} />{help}</div>
}
function ImageField({ label, value, onChange }) {
  const pick = (file) => {
    if (!file) return
    const img = new Image()
    img.onload = () => {
      const S = 640, r = Math.min(1, S / Math.max(img.width, img.height))
      const c = document.createElement('canvas'); c.width = Math.round(img.width * r); c.height = Math.round(img.height * r)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      onChange(c.toDataURL('image/jpeg', 0.82))
    }
    img.src = URL.createObjectURL(file)
  }
  return <div>{label}
    <div className="flex items-center gap-5">
      {value ? <img src={value} className="w-24 h-24 rounded-full object-cover border" alt="" /> : <div className="w-24 h-24 rounded-full bg-slate-100 border border-dashed grid place-items-center text-slate-400 text-xs">No photo</div>}
      <div className="flex gap-3">
        <label className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold cursor-pointer hover:bg-indigo-700">Choose photo<input type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files[0])} /></label>
        {value && <button onClick={() => onChange('')} className="px-5 py-2.5 rounded-xl border border-slate-300 font-semibold hover:bg-slate-100">Remove</button>}
      </div>
    </div>
    <p className="text-xs text-slate-500 mt-1.5">A square-ish photo of your face works best. It is shrunk automatically.</p></div>
}

function ListEditor({ fields, blank, title, value, onChange, nested }) {
  const [open, setOpen] = useState(null)
  const move = (i, d) => { const a = [...value]; const j = i + d; if (j < 0 || j >= a.length) return;[a[i], a[j]] = [a[j], a[i]]; onChange(a); setOpen(j) }
  const del = (i) => { if (confirm('Delete this entry?')) { onChange(value.filter((_, x) => x !== i)); setOpen(null) } }
  const add = () => { onChange([...value, JSON.parse(JSON.stringify(blank))]); setOpen(value.length) }
  return (
    <div className={`space-y-3 ${nested ? 'pl-4 border-l-2 border-indigo-100' : ''}`}>
      {value.map((it, i) => (
        <div key={i} className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center gap-2 p-3">
            <button onClick={() => setOpen(open === i ? null : i)} className="flex-1 text-left px-2 py-1.5 font-semibold text-slate-800 truncate">
              <span className="text-slate-400 mr-2">{open === i ? '▾' : '▸'}</span>{title(it) || '(empty)'}</button>
            <button title="Move up" onClick={() => move(i, -1)} className="w-9 h-9 rounded-lg hover:bg-slate-100 text-slate-500">↑</button>
            <button title="Move down" onClick={() => move(i, 1)} className="w-9 h-9 rounded-lg hover:bg-slate-100 text-slate-500">↓</button>
            <button title="Delete" onClick={() => del(i)} className="w-9 h-9 rounded-lg hover:bg-red-50 text-red-500">🗑</button>
          </div>
          {open === i && (
            <div className="p-5 pt-2 border-t border-slate-100 grid gap-4">
              {fields.map((f) => <Field key={f.k} f={f} value={it[f.k]} onChange={(v) => onChange(value.map((x, j) => j === i ? { ...x, [f.k]: v } : x))} />)}
            </div>)}
        </div>
      ))}
      <button onClick={add} className="w-full py-3 rounded-2xl border-2 border-dashed border-indigo-300 text-indigo-700 font-semibold hover:bg-indigo-50">＋ Add new</button>
    </div>
  )
}

/* ---------------- main admin ---------------- */
export default function Admin() {
  const [session, setSession] = useState(() => { try { return JSON.parse(localStorage.getItem(SESSION)) } catch (e) { return null } })
  const save = (s) => { setSession(s); s ? localStorage.setItem(SESSION, JSON.stringify(s)) : localStorage.removeItem(SESSION) }
  return (
    <div className="fixed inset-0 z-[200] overflow-auto bg-slate-50 text-slate-900 font-sans" style={{ cursor: 'auto' }}>
      {!configured ? <NotConfigured /> : !session ? <Login onDone={save} /> : <Editor session={session} setSession={save} />}
    </div>
  )
}

function NotConfigured() {
  return <div className="min-h-full grid place-items-center p-6"><div className="max-w-lg bg-white rounded-3xl shadow p-8">
    <h1 className="text-2xl font-bold">Editing isn’t switched on yet</h1>
    <p className="mt-3 text-slate-600">The site owner needs to finish the one-time setup in <b>SETUP.md</b> (about 10 minutes). After that this page becomes your login.</p>
    <a href="#/" className="inline-block mt-6 text-indigo-600 font-semibold">← Back to the website</a></div></div>
}

function Login({ onDone }) {
  const [email, setEmail] = useState(CFG.adminEmail || ''), [pw, setPw] = useState(''), [err, setErr] = useState(''), [busy, setBusy] = useState(false), [info, setInfo] = useState('')
  const go = async (e) => { e.preventDefault(); setBusy(true); setErr(''); try { onDone(await signIn(email.trim(), pw)) } catch (x) { setErr(x.message) } setBusy(false) }
  return (
    <div className="min-h-full grid place-items-center p-6">
      <form onSubmit={go} className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 space-y-5">
        <div><div className="text-4xl">✏️</div><h1 className="text-2xl font-bold mt-3">Edit my website</h1><p className="text-slate-500 mt-1">Log in to change anything on your portfolio.</p></div>
        <div><label className="block text-sm font-semibold mb-1.5">Email</label><input type="email" autoComplete="username" className={base} value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        <div><label className="block text-sm font-semibold mb-1.5">Password</label><input type="password" autoComplete="current-password" className={base} value={pw} onChange={(e) => setPw(e.target.value)} required /></div>
        {err && <div className="rounded-xl bg-red-50 text-red-700 px-4 py-3 text-sm">{err}</div>}
        {info && <div className="rounded-xl bg-emerald-50 text-emerald-700 px-4 py-3 text-sm">{info}</div>}
        <button disabled={busy} className="w-full py-3.5 rounded-xl bg-indigo-600 text-white font-semibold text-lg hover:bg-indigo-700 disabled:opacity-60">{busy ? 'Logging in…' : 'Log in'}</button>
        <div className="flex justify-between text-sm">
          <button type="button" className="text-indigo-600 font-medium" onClick={async () => { setErr(''); setInfo(''); try { await resetMail(email.trim()); setInfo('Password reset email sent. Check your inbox.') } catch (x) { setErr(x.message) } }}>Forgot password?</button>
          <a href="#/" className="text-slate-500">← Back to website</a>
        </div>
      </form>
    </div>
  )
}

function Editor({ session, setSession }) {
  const [data, setData] = useState(null)
  const [orig, setOrig] = useState(null)
  const [prev, setPrev] = useState(null)
  const [sec, setSec] = useState('profile')
  const [toast, setToast] = useState(null)
  const [busy, setBusy] = useState(false)
  const [menu, setMenu] = useState(false)
  const flash = (t, kind = 'ok') => { setToast({ t, kind }); setTimeout(() => setToast(null), 5000) }

  useEffect(() => {
    fetchRemote().then(({ json, prev }) => {
      const live = merge(json ? JSON.parse(json) : null)
      setOrig(JSON.stringify(live)); setPrev(prev)
      const draft = localStorage.getItem('pj-draft')
      if (draft && draft !== JSON.stringify(live) && confirm('You have unsaved changes from last time. Continue editing them?')) setData(merge(JSON.parse(draft)))
      else { localStorage.removeItem('pj-draft'); setData(live) }
    }).catch(() => { setData(defaults); setOrig(JSON.stringify(defaults)); flash('Could not load the live content. Showing the original.', 'err') })
  }, [])

  const dirty = data && JSON.stringify(data) !== orig
  useEffect(() => { if (data && dirty) localStorage.setItem('pj-draft', JSON.stringify(data)) }, [data, dirty])
  useEffect(() => { const f = (e) => { if (dirty) { e.preventDefault(); e.returnValue = '' } }; addEventListener('beforeunload', f); return () => removeEventListener('beforeunload', f) }, [dirty])

  const token = async () => {
    let s = session
    if (Date.now() > s.exp) { try { s = await refresh(s); setSession(s) } catch (e) { setSession(null); throw new Error('Your login expired. Please log in again — your edits are saved on this computer.') } }
    return s
  }
  const doPublish = async (payload, prevJson, msg) => {
    setBusy(true)
    try {
      const s = await token()
      await publish(s, payload, prevJson)
      localStorage.setItem('pj-content-v1', payload)
      setPrev(prevJson); setOrig(payload); localStorage.removeItem('pj-draft')
      flash(msg)
    } catch (e) { flash(e.message, 'err') }
    setBusy(false)
  }
  const publishNow = () => doPublish(JSON.stringify(data), orig, '✅ Published! Your website now shows these changes (visitors may need to refresh once).')
  const undo = () => { if (!prev || !confirm('Go back to the version before your last publish?')) return; setData(merge(JSON.parse(prev))); doPublish(prev, orig, '↩️ Restored the previous version.') }
  const reset = () => { if (confirm('Throw away your unpublished changes?')) { setData(merge(JSON.parse(orig))); localStorage.removeItem('pj-draft') } }
  const logout = () => { if (!dirty || confirm('You have unpublished changes. Log out anyway?')) setSession(null) }

  if (!data) return <div className="min-h-full grid place-items-center text-slate-500">Loading your content…</div>
  const S = SECTIONS.find((s) => s.id === sec)
  const val = getP(data, S.path)
  const upd = (v) => setData(setP(data, S.path, v))

  return (
    <div className="min-h-full flex flex-col">
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
          <button className="lg:hidden w-10 h-10 rounded-lg border" onClick={() => setMenu(!menu)}>☰</button>
          <div className="font-bold text-lg">✏️ Edit my website</div>
          <div className="flex-1" />
          {dirty && <span className="hidden sm:inline text-sm text-amber-600 font-medium">● Not published yet</span>}
          <a href="#/" target="_blank" className="hidden sm:block px-4 py-2 rounded-xl border border-slate-300 font-semibold hover:bg-slate-100">View site</a>
          <button onClick={publishNow} disabled={!dirty || busy} className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 disabled:opacity-40">{busy ? 'Publishing…' : 'Publish changes'}</button>
        </div>
      </header>
      <div className="max-w-6xl mx-auto w-full flex-1 flex gap-8 px-4 py-6">
        <aside className={`${menu ? 'block' : 'hidden'} lg:block w-full lg:w-64 shrink-0 absolute lg:static left-0 right-0 top-[64px] bg-slate-50 lg:bg-transparent p-4 lg:p-0 z-10 shadow lg:shadow-none`}>
          <nav className="lg:sticky lg:top-24 space-y-1">
            {SECTIONS.map((s) => <button key={s.id} onClick={() => { setSec(s.id); setMenu(false); scrollTo(0, 0) }} className={`w-full text-left px-4 py-3 rounded-xl font-medium flex items-center gap-3 ${sec === s.id ? 'bg-indigo-600 text-white' : 'hover:bg-white'}`}><span>{s.icon}</span>{s.label}</button>)}
            <div className="pt-4 mt-4 border-t border-slate-200 space-y-1 text-sm">
              {dirty && <button onClick={reset} className="w-full text-left px-4 py-2 rounded-lg hover:bg-white text-slate-600">Discard my changes</button>}
              {prev && <button onClick={undo} className="w-full text-left px-4 py-2 rounded-lg hover:bg-white text-slate-600">↩️ Undo last publish</button>}
              <button onClick={logout} className="w-full text-left px-4 py-2 rounded-lg hover:bg-white text-slate-600">Log out ({session.email})</button>
            </div>
          </nav>
        </aside>
        <main className="flex-1 min-w-0 pb-32">
          <h1 className="text-3xl font-bold">{S.icon} {S.label}</h1>
          <p className="text-slate-500 mt-1 mb-6">{S.help}</p>
          {S.kind === 'object'
            ? <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 grid gap-5">{S.fields.map((f) => <Field key={f.k} f={f} value={val[f.k]} onChange={(v) => upd({ ...val, [f.k]: v })} />)}</div>
            : <ListEditor fields={S.fields} blank={S.blank} title={S.title} value={val || []} onChange={upd} />}
        </main>
      </div>
      {toast && <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-30 px-6 py-4 rounded-2xl shadow-2xl font-medium max-w-[92vw] ${toast.kind === 'err' ? 'bg-red-600 text-white' : 'bg-slate-900 text-white'}`}>{toast.t}</div>}
    </div>
  )
}
