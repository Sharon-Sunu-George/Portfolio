import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { OpeningShutter } from './components/d3/OpeningShutter'
import { FloatingNav } from './components/d3/FloatingNav'
import { HeroSection } from './components/d3/HeroSection'
import { WorksShowcase } from './components/d3/WorksShowcase'
import { ApproachAndFooter } from './components/d3/ApproachAndFooter'

gsap.registerPlugin(ScrollTrigger)

export function App() {
  const [introReady, setIntroReady] = useState(false)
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
    const timer = setTimeout(() => ScrollTrigger.refresh(), 100)
    return () => clearTimeout(timer)
  }, [introReady])

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger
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
    (target: string) => {
      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(target, { duration: 1.2 })
        return
      }
      const el = document.querySelector(target)
      el?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
    },
    [reducedMotion]
  )

  return (
    <div className="min-h-screen bg-[var(--color-ivory)] text-[var(--color-charcoal)]">
      {!introReady && (
        <OpeningShutter
          onComplete={() => setIntroReady(true)}
          reducedMotion={reducedMotion}
        />
      )}

      <FloatingNav onNavigate={handleNavigate} />

      <main>
        <HeroSection
          onNavigate={handleNavigate}
          scrollVelocityRef={scrollVelocityRef}
          introReady={introReady}
          reducedMotion={reducedMotion}
        />
        <WorksShowcase reducedMotion={reducedMotion} />
        <ApproachAndFooter reducedMotion={reducedMotion} />
      </main>
    </div>
  )
}

export default App
