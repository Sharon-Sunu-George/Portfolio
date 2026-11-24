import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-react'

interface CinematicIntroProps {
  onComplete: () => void
  reducedMotion: boolean
}

export function CinematicIntro({ onComplete, reducedMotion }: CinematicIntroProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const topBarRef = useRef<HTMLDivElement | null>(null)
  const bottomBarRef = useRef<HTMLDivElement | null>(null)
  const contentRef = useRef<HTMLDivElement | null>(null)
  const hasExitedRef = useRef(false)

  const handleEnter = () => {
    if (hasExitedRef.current) return
    hasExitedRef.current = true

    if (reducedMotion) {
      onComplete()
      return
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete()
      },
    })

    tl.to(contentRef.current, {
      opacity: 0,
      y: -18,
      duration: 0.55,
      ease: 'power3.inOut',
    })
      .to(
        [topBarRef.current, bottomBarRef.current],
        {
          height: 0,
          duration: 0.75,
          ease: 'power4.inOut',
        },
        '-=0.25'
      )
      .to(
        containerRef.current,
        {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
        },
        '-=0.35'
      )
  }

  useEffect(() => {
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tl.from('.intro-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.16,
        ease: 'power3.out',
      })
    }, containerRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#090a0d] text-[#ece8e1]"
      role="region"
      aria-label="Portfolio Introduction"
    >
      {/* Top Cinematic Letterbox */}
      <div
        ref={topBarRef}
        className="w-full h-12 sm:h-16 bg-black border-b border-white/[0.06] flex items-center justify-between px-6 sm:px-10"
      >
        <span className="font-mono-label text-[10px] tracking-[0.22em] uppercase text-[#8e8a82]">
          Prologue // 00
        </span>
        <span className="font-mono-label text-[10px] tracking-[0.22em] uppercase text-[#8e8a82]">
          Bengaluru, IN
        </span>
      </div>

      {/* Centerpiece Narrative */}
      <div ref={contentRef} className="max-w-3xl mx-auto px-6 sm:px-10 text-center space-y-7">
        <p className="intro-stagger font-mono-label text-[11px] uppercase tracking-[0.26em] text-[#d4a373]">
          Information Science &amp; Engineering
        </p>

        <h1 className="intro-stagger text-4xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[1.06]">
          <span className="block text-[#ece8e1]">Sharon Sunu</span>
          <span className="font-display italic text-[#ece8e1]/90 text-5xl sm:text-7xl md:text-8xl">
            George
          </span>
        </h1>

        <p className="intro-stagger text-sm sm:text-base text-[#8e8a82] max-w-xl mx-auto leading-relaxed font-light">
          An interactive spatial archive of practical software systems, investigative tools, and experiments built out of genuine curiosity.
        </p>

        <div className="intro-stagger pt-4 flex items-center justify-center">
          <button
            type="button"
            onClick={handleEnter}
            className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full border border-[#ece8e1]/25 hover:border-[#ece8e1]/70 bg-[#ece8e1]/[0.03] hover:bg-[#ece8e1] text-[#ece8e1] hover:text-[#090a0d] transition-all duration-300 text-xs font-mono-label uppercase tracking-[0.18em] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4a373]"
          >
            <span>Enter Spatial Archive</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Bottom Cinematic Letterbox */}
      <div
        ref={bottomBarRef}
        className="w-full h-12 sm:h-16 bg-black border-t border-white/[0.06] flex items-center justify-between px-6 sm:px-10"
      >
        <span className="font-mono-label text-[10px] tracking-[0.2em] uppercase text-[#4b4945]">
          Spatial Prototype
        </span>
        <button
          type="button"
          onClick={handleEnter}
          className="font-mono-label text-[10px] tracking-[0.2em] uppercase text-[#8e8a82] hover:text-[#ece8e1] transition-colors cursor-pointer"
        >
          Skip Opening →
        </button>
      </div>
    </div>
  )
}
