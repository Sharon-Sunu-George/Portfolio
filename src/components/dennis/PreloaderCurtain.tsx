import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

interface PreloaderCurtainProps {
  onComplete: () => void
  reducedMotion: boolean
}

const greetings = [
  'Hello',
  'Bonjour',
  'स्वागत हे',
  'Ciao',
  'Olá',
  'おい',
  'Hallå',
  'Guten tag',
  'Hallo',
]

export function PreloaderCurtain({ onComplete, reducedMotion }: PreloaderCurtainProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const curveRef = useRef<SVGPathElement | null>(null)
  const wordRef = useRef<HTMLSpanElement | null>(null)
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    if (reducedMotion) {
      onComplete()
      return
    }

    let timeoutId: number | undefined
    let current = 0

    const stepWord = () => {
      if (current < greetings.length - 1) {
        current += 1
        setWordIndex(current)
        timeoutId = window.setTimeout(stepWord, current === 1 ? 220 : 145)
      }
    }

    timeoutId = window.setTimeout(stepWord, 420)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (timeoutId) clearTimeout(timeoutId)
          onComplete()
        },
      })

      tl.fromTo(
        wordRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }
      )
        .to({}, { duration: 1.45 })
        .to(wordRef.current, {
          opacity: 0,
          y: -12,
          duration: 0.25,
          ease: 'power2.in',
        })
        .to(
          wrapperRef.current,
          {
            yPercent: -105,
            duration: 0.85,
            ease: 'power4.inOut',
          },
          '-=0.05'
        )
        .to(
          curveRef.current,
          {
            attr: { d: 'M0 0 L100 0 L100 0 Q50 0 0 0 Z' },
            duration: 0.85,
            ease: 'power4.inOut',
          },
          '<'
        )
    }, wrapperRef)

    return () => {
      if (timeoutId) clearTimeout(timeoutId)
      ctx.revert()
    }
  }, [onComplete, reducedMotion])

  if (reducedMotion) return null

  return (
    <div
      ref={wrapperRef}
      className="fixed inset-0 z-[80] bg-[#141517] text-white flex flex-col items-center justify-center pointer-events-auto"
      aria-hidden="true"
    >
      <div className="flex items-center gap-3.5">
        <span className="w-2.5 h-2.5 rounded-full bg-white" />
        <span ref={wordRef} className="text-4xl sm:text-5xl font-normal tracking-tight">
          {greetings[wordIndex]}
        </span>
      </div>

      {/* Bottom curved SVG skirt that flattens as curtain lifts */}
      <svg
        viewBox="0 0 100 18"
        preserveAspectRatio="none"
        className="absolute left-0 top-[99.5%] w-full h-24 fill-[#141517] pointer-events-none"
      >
        <path ref={curveRef} d="M0 0 L100 0 L100 2 Q50 18 0 2 Z" />
      </svg>
    </div>
  )
}

interface RouteTransitionCurtainProps {
  label: string | null
  reducedMotion: boolean
}

export function RouteTransitionCurtain({ label, reducedMotion }: RouteTransitionCurtainProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!label || reducedMotion || !wrapperRef.current) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tl.fromTo(
        wrapperRef.current,
        { yPercent: 105 },
        { yPercent: 0, duration: 0.45, ease: 'power4.inOut' }
      ).to(wrapperRef.current, {
        yPercent: -105,
        duration: 0.55,
        delay: 0.12,
        ease: 'power4.inOut',
      })
    }, wrapperRef)

    return () => ctx.revert()
  }, [label, reducedMotion])

  if (!label || reducedMotion) return null

  return (
    <div
      ref={wrapperRef}
      style={{ transform: 'translateY(105%)' }}
      className="fixed inset-0 z-[75] bg-[#141517] text-white flex items-center justify-center pointer-events-none"
      aria-hidden="true"
    >
      <div className="flex items-center gap-3.5">
        <span className="w-2.5 h-2.5 rounded-full bg-white" />
        <span className="text-4xl sm:text-5xl font-normal tracking-tight">{label}</span>
      </div>
    </div>
  )
}
