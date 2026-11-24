import { useEffect, useState } from 'react'
import { CinematicIntro } from './components/CinematicIntro'
import { SpatialViewport } from './components/SpatialViewport'

export function App() {
  const [introComplete, setIntroComplete] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
    }
    return false
  })

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
  }, [])

  return (
    <div className="relative w-full h-full bg-[#090a0d] text-[#ece8e1] overflow-hidden">
      {/* Subtle organic film grain */}
      <div className="film-grain" aria-hidden="true" />

      {/* Spatial Blueprint Environment (mounted beneath intro so aperture reveal is seamless) */}
      <SpatialViewport introComplete={introComplete} reducedMotion={reducedMotion} />

      {/* Cinematic Opening Sequence */}
      {!introComplete && (
        <CinematicIntro
          onComplete={() => setIntroComplete(true)}
          reducedMotion={reducedMotion}
        />
      )}
    </div>
  )
}

export default App
