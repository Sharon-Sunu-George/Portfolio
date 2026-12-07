import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PreloaderCurtain, RouteTransitionCurtain } from './components/dennis/PreloaderCurtain'
import { FloatingNav } from './components/dennis/FloatingNav'
import { HomePage } from './pages/HomePage'
import { WorkPage } from './pages/WorkPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { AboutPage } from './pages/AboutPage'
import { ContactPage } from './pages/ContactPage'

gsap.registerPlugin(ScrollTrigger)

function AppShell() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [introReady, setIntroReady] = useState(false)
  const [transitionLabel, setTransitionLabel] = useState<string | null>(null)
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return false
  })

  const lenisRef = useRef<Lenis | null>(null)
  const scrollVelocityRef = useRef(0)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!introReady) return
    const timer = setTimeout(() => ScrollTrigger.refresh(), 120)
    return () => clearTimeout(timer)
  }, [introReady, pathname])

  useEffect(() => {
    if (reducedMotion) return

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    lenis.on('scroll', (e: { velocity: number }) => {
      scrollVelocityRef.current = e.velocity
      ScrollTrigger.update()
    })

    const onTick = (time: number) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(onTick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [reducedMotion])

  const handleNavigate = useCallback(
    (path: string, label?: string) => {
      if (path === pathname) {
        lenisRef.current?.scrollTo(0, { duration: 1 })
        return
      }

      if (reducedMotion) {
        navigate(path)
        window.scrollTo(0, 0)
        return
      }

      setTransitionLabel(label || 'Loading')
      window.setTimeout(() => {
        navigate(path)
        window.scrollTo(0, 0)
        lenisRef.current?.scrollTo(0, { immediate: true })
      }, 420)

      window.setTimeout(() => {
        setTransitionLabel(null)
      }, 1150)
    },
    [navigate, pathname, reducedMotion]
  )

  return (
    <div className="min-h-screen bg-white text-[var(--color-dark)]">
      {!introReady && (
        <PreloaderCurtain
          onComplete={() => setIntroReady(true)}
          reducedMotion={reducedMotion}
        />
      )}

      <RouteTransitionCurtain label={transitionLabel} reducedMotion={reducedMotion} />

      <FloatingNav onNavigate={handleNavigate} />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onNavigate={handleNavigate}
              scrollVelocityRef={scrollVelocityRef}
              introReady={introReady}
              reducedMotion={reducedMotion}
            />
          }
        />
        <Route
          path="/work"
          element={<WorkPage onNavigate={handleNavigate} reducedMotion={reducedMotion} />}
        />
        <Route
          path="/work/:slug"
          element={<ProjectDetailPage onNavigate={handleNavigate} />}
        />
        <Route
          path="/about"
          element={<AboutPage onNavigate={handleNavigate} reducedMotion={reducedMotion} />}
        />
        <Route path="/contact" element={<ContactPage onNavigate={handleNavigate} />} />
      </Routes>
    </div>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
