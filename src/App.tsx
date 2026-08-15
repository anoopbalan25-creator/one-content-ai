import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, MotionConfig, useReducedMotion } from 'motion/react'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { AudienceGhostwriter } from './components/AudienceGhostwriter'
import { AudienceMemory } from './components/AudienceMemory'
import { Evolution } from './components/Evolution'
import { Features } from './components/Features'
import { Minds } from './components/Minds'
import { FAQ } from './components/FAQ'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { Workspace } from './components/Workspace'

const links = [['How It Works', 'how-it-works'], ['Ghostwriter', 'ghostwriter'], ['Memory', 'memory'], ['Evolution', 'evolution'], ['Features', 'features'], ['FAQ', 'faq']]

function Brand() {
  return <img src="/one-content-logo.png" alt="ONE CONTENT" style={{ width: 180, height: 90, objectFit: 'contain', display: 'block' }} />
}

function AppContent() {
  const reduce = useReducedMotion()
  const [workspace, setWorkspace] = useState(() => location.pathname === '/workspace')
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const onPop = () => setWorkspace(location.pathname === '/workspace')
    addEventListener('popstate', onPop)
    return () => removeEventListener('popstate', onPop)
  }, [])

  const openWorkspace = () => {
    history.pushState({}, '', '/workspace')
    setWorkspace(true)
    setMenu(false)
    scrollTo(0, 0)
  }
  const landing = () => {
    history.pushState({}, '', '/')
    setWorkspace(false)
    scrollTo(0, 0)
  }
  const jump = (id: string) => {
    setMenu(false)
    if (workspace) {
      history.pushState({}, '', '/')
      setWorkspace(false)
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }), 0)
      return
    }
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  return <><header className="nav"><button className="brand-button" onClick={landing} aria-label="ONE CONTENT home"><Brand /></button><nav className={menu ? 'open' : ''} aria-label="Main navigation">{links.map(([label, id]) => <button key={id} onClick={() => jump(id)}>{label}</button>)}<button className="nav-cta mobile-cta" onClick={openWorkspace}>Open Workspace</button></nav><button className="nav-cta desktop-cta" onClick={openWorkspace}>Open Workspace</button><button className="menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu" aria-expanded={menu}>{menu ? <X /> : <Menu />}</button></header><AnimatePresence mode="wait">{workspace ? <Workspace key="workspace" onBack={landing} /> : <main key="landing"><Hero onWorkspace={openWorkspace} onHow={() => jump('how-it-works')} /><HowItWorks /><AudienceGhostwriter /><AudienceMemory /><Evolution /><Features /><Minds onWorkspace={openWorkspace} /><FAQ /><FinalCTA onWorkspace={openWorkspace} /><Footer onJump={jump} /></main>}</AnimatePresence></>
}

export default function App() {
  return <MotionConfig reducedMotion="user"><AppContent /></MotionConfig>
}
