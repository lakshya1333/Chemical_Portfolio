import { lazy, Suspense, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ContentProvider } from './content.jsx'

const Admin = lazy(() => import('./admin.jsx'))

function Root() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => { const f = () => setHash(location.hash); addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  const isAdmin = hash.startsWith('#/admin')
  return (
    <ContentProvider>
      {isAdmin ? <Suspense fallback={null}><Admin /></Suspense> : <App />}
    </ContentProvider>
  )
}
createRoot(document.getElementById('root')).render(<Root />)
