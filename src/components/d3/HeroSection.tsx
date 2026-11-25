import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { verifiedProfile } from '../../data/direction3Data'
import { MagneticButton } from './MagneticButton'
import { ArrowDownRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

interface HeroSectionProps {
  onNavigate: (target: string) => void
  scrollVelocityRef: React.MutableRefObject<number>
  introReady: boolean
  reducedMotion: boolean
}

export function HeroSection({
  onNavigate,
  scrollVelocityRef,
  introReady,
  reducedMotion,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null)
  const heroSplitRef = useRef<HTMLDivElement | null>(null)

  // Hero entrance after shutter opens
  useEffect(() => {
    if (!introReady || reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-reveal',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.09,
          ease: 'power3.out',
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [introReady, reducedMotion])

  // Subtle scroll parallax between hero editorial statement and kinetic marquee
  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !heroSplitRef.current) return
    const ctx = gsap.context(() => {
      gsap.to(heroSplitRef.current, {
        y: -48,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  // Velocity-reactive continuous kinetic marquee
  useEffect(() => {
    if (reducedMotion || !marqueeTrackRef.current) return
    const track = marqueeTrackRef.current
    let xPercent = 0
    let direction = -1

    const tick = (_time: number, deltaTime: number) => {
      const dt = Math.min(deltaTime, 50) / 16.66
      const vel = scrollVelocityRef.current
      if (Math.abs(vel) > 0.25) {
        direction = vel > 0 ? -1 : 1
      }
      const boost = Math.min(Math.abs(vel) * 0.045, 0.42)
      xPercent += (0.04 + boost) * direction * dt
      if (xPercent <= -50) xPercent += 50
      if (xPercent > 0) xPercent -= 50
      gsap.set(track, { xPercent })
    }

    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [reducedMotion, scrollVelocityRef])

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[92vh] sm:min-h-screen bg-[var(--color-ivory)] text-[var(--color-charcoal)] flex flex-col justify-between overflow-hidden border-b border-[var(--color-stone)]"
    >
      {/* Top Minimal Editorial Header */}
      <header className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-16 pt-7 sm:pt-9 flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('#hero')
          }}
          className="group inline-flex items-center gap-2 text-sm font-medium tracking-tight text-[var(--color-charcoal)]"
        >
          <span className="inline-block transition-transform duration-500 group-hover:rotate-[360deg]">©</span>
          <span>{verifiedProfile.shortMark}</span>
        </a>

        <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-[var(--color-charcoal)]/80" aria-label="Primary Navigation">
          {[
            { label: 'Works', target: '#works' },
            { label: 'Approach', target: '#approach' },
            { label: 'Contact', target: '#contact' },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.target)}
              className="group relative py-1 hover:text-[var(--color-charcoal)] transition-colors cursor-pointer"
            >
              <span>{item.label}</span>
              <span className="block h-[5px] w-[5px] rounded-full bg-[var(--color-sage)] mx-auto mt-1 scale-0 group-hover:scale-100 transition-transform" />
            </button>
          ))}
        </nav>
      </header>

      {/* Center Editorial Split Composition */}
      <div
        ref={heroSplitRef}
        className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-16 py-12 sm:py-0 flex flex-col md:flex-row md:items-end justify-between gap-12"
      >
        <div className="max-w-2xl space-y-6">
          {/* Restrained Location & ISE Pill */}
          <div className="hero-reveal inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-[var(--color-stone)]/45 border border-[var(--color-stone)] font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--color-charcoal)]">
            <span className="w-2 h-2 rounded-full bg-[var(--color-sage)] ring-2 ring-[var(--color-charcoal)]/15" />
            <span>{verifiedProfile.institution} · Bengaluru</span>
          </div>

          <h1 className="hero-reveal font-serif-display text-4xl sm:text-6xl lg:text-[68px] leading-[1.03] font-normal tracking-[-0.015em] text-[var(--color-charcoal)]">
            ISE student crafting <em className="italic underline decoration-[var(--color-sage)] decoration-[3px] underline-offset-[8px]">AI tools</em>, security platforms &amp; search-focused web software.
          </h1>

          <p className="hero-reveal text-sm sm:text-base text-[var(--color-ink-muted)] max-w-lg font-light leading-relaxed">
            {verifiedProfile.statement}
          </p>
        </div>

        {/* Magnetic Circular CTA (Charcoal -> Muted Sage Liquid Fill) */}
        <div className="hero-reveal self-start md:self-end">
          <MagneticButton
            onClick={() => onNavigate('#works')}
            strength={0.42}
            fillClass="fill-sage"
            className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[var(--color-charcoal)] text-[var(--color-ivory)] hover:text-[var(--color-charcoal)] flex items-center justify-center font-syne text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] shadow-xl transition-colors duration-300"
          >
            <span className="flex flex-col items-center gap-1.5 text-center leading-tight">
              <span>Explore<br />Works</span>
              <ArrowDownRight className="w-4 h-4" />
            </span>
          </MagneticButton>
        </div>
      </div>

      {/* Kinetic Velocity-Reactive Name Marquee */}
      <div className="relative z-10 w-full overflow-hidden pb-10 sm:pb-14 pt-6 border-t border-[var(--color-stone)]/60 select-none pointer-events-none">
        <div ref={marqueeTrackRef} className="flex whitespace-nowrap will-change-transform">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="font-syne text-[68px] sm:text-[116px] lg:text-[150px] font-bold tracking-[-0.04em] leading-[0.9] pr-12 text-[var(--color-charcoal)]"
            >
              Sharon Sunu <em className="font-serif-display italic font-normal text-[var(--color-ink-muted)]">George</em> —
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
