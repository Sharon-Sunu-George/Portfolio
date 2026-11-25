import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

interface OpeningShutterProps {
  onComplete: () => void
  reducedMotion: boolean
}

const greetings = ['Hello', 'Namaskara', 'Welcome']

export function OpeningShutter({ onComplete, reducedMotion }: OpeningShutterProps) {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const curveRef = useRef<SVGPathElement | null>(null)
  const wordRef = useRef<HTMLSpanElement | null>(null)
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    if (reducedMotion) {
      onComplete()
      return
    }

    const wordTimer = setInterval(() => {
      setWordIndex((prev) => (prev + 1 < greetings.length ? prev + 1 : prev))
    }, 320)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          clearInterval(wordTimer)
          onComplete()
        },
      })

      tl.fromTo(
        wordRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' }
      )
        .to({}, { duration: 0.65 })
        .to(wordRef.current, {
          opacity: 0,
          y: -12,
          duration: 0.28,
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
      clearInterval(wordTimer)
      ctx.revert()
    }
  }, [onComplete, reducedMotion])

  if (reducedMotion) return null

  return (
    <div
      ref={wrapperRef}
      className="fixed inset-0 z-[70] bg-[var(--color-charcoal)] text-[var(--color-ivory)] charcoal-grain flex flex-col items-center justify-center pointer-events-auto"
      aria-hidden="true"
    >
      <div className="flex items-center gap-3.5">
        <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-sage)]" />
        <span ref={wordRef} className="font-serif-display italic text-4xl sm:text-5xl tracking-tight">
          {greetings[wordIndex]}
        </span>
      </div>

      {/* Bottom curved SVG skirt that flattens as shutter lifts */}
      <svg
        viewBox="0 0 100 18"
        preserveAspectRatio="none"
        className="absolute left-0 top-[99.5%] w-full h-24 fill-[var(--color-charcoal)] pointer-events-none"
      >
        <path ref={curveRef} d="M0 0 L100 0 L100 2 Q50 18 0 2 Z" />
      </svg>
    </div>
  )
}
