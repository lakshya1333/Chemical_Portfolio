import { createContext, useContext, useEffect, useState } from 'react'
import { defaults } from './data.js'

export const CFG = (typeof window !== 'undefined' && window.SITE_CONFIG) || {}
export const configured = !!(CFG.apiKey && CFG.projectId)
const DOC = () => `https://firestore.googleapis.com/v1/projects/${CFG.projectId}/databases/(default)/documents/site/content`
const CACHE = 'pj-content-v1'

export function merge(remote) {
  if (!remote || typeof remote !== 'object') return defaults
  const out = { ...defaults, ...remote }
  out.profile = { ...defaults.profile, ...(remote.profile || {}) }
  out.timeline = { ...defaults.timeline, ...(remote.timeline || {}) }
  return out
}

export async function fetchRemote() {
  const r = await fetch(DOC() + '?t=' + Date.now())
  if (r.status === 404) return { json: null, prev: null }
  if (!r.ok) throw new Error('fetch ' + r.status)
  const d = await r.json()
  return { json: d.fields?.json?.stringValue || null, prev: d.fields?.prev?.stringValue || null }
}

const Ctx = createContext(defaults)
export const useContent = () => useContext(Ctx)

export function ContentProvider({ children }) {
  const [data, setData] = useState(() => {
    try { const c = localStorage.getItem(CACHE); if (c) return merge(JSON.parse(c)) } catch (e) {}
    return defaults
  })
  useEffect(() => {
    if (!configured) return
    fetchRemote().then(({ json }) => {
      if (!json) return
      try { setData(merge(JSON.parse(json))); localStorage.setItem(CACHE, json) } catch (e) {}
    }).catch(() => {})
  }, [])
  return <Ctx.Provider value={data}>{children}</Ctx.Provider>
}
