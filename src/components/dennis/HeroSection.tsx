import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ArrowDownRight } from 'lucide-react'
import { siteProfile } from '../../data/siteData'
import { TopHeader } from './TopHeader'

interface HeroSectionProps {
  onNavigate: (path: string, label?: string) => void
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

  useEffect(() => {
    if (!introReady || reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-once-in',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.08,
          ease: 'power3.out',
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [introReady, reducedMotion])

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
      xPercent += (0.045 + boost) * direction * dt
      if (xPercent <= -50) xPercent += 50
      if (xPercent > 0) xPercent -= 50
      gsap.set(track, { xPercent })
    }

    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [reducedMotion, scrollVelocityRef])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen bg-[var(--color-gray)] text-white flex flex-col justify-between overflow-hidden"
    >
      {/* Centered Editorial Portrait Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden"
      >
        <div className="relative w-[340px] sm:w-[460px] lg:w-[540px] h-[78vh] sm:h-[88vh] flex items-end justify-center">
          <div className="w-full h-full rounded-t-full bg-gradient-to-b from-[#828687] via-[#717576] to-[#5e6263] opacity-85 shadow-inner flex items-center justify-center">
            <span className="text-[11px] uppercase tracking-[0.25em] text-white/35 font-medium -mt-20">
              Portrait Placeholder
            </span>
          </div>
        </div>
      </div>

      {/* Top Header */}
      <TopHeader theme="dark" onNavigate={onNavigate} />

      {/* Middle Row: Left-edge Hanger Pill & Right Role Block */}
      <div className="relative z-10 w-full flex items-center justify-between my-auto py-12">
        {/* Left-Edge .hanger Pill */}
        <div className="hero-once-in hidden sm:flex items-center bg-[var(--color-dark)] text-white pl-8 pr-3 py-3 rounded-r-full shadow-lg gap-5">
          <p className="text-[13px] leading-[1.25] font-normal text-white/90">
            <span className="block">{siteProfile.locationShort}</span>
            <span className="block font-medium">{siteProfile.locationPlace}</span>
          </p>
          <div className="w-14 h-14 rounded-full bg-[var(--color-gray)]/35 flex items-center justify-center shrink-0">
            <svg
              viewBox="0 0 36 36"
              className="w-8 h-8 stroke-white fill-none animate-globe"
              strokeWidth="1.25"
              aria-hidden="true"
            >
              <circle cx="18" cy="18" r="15" />
              <ellipse cx="18" cy="18" rx="7" ry="15" />
              <line x1="3" y1="18" x2="33" y2="18" />
              <path d="M5.5 11.5h25M5.5 24.5h25" />
            </svg>
          </div>
        </div>

        {/* Right Side Role Block */}
        <div className="hero-once-in ml-auto px-6 sm:px-10 lg:px-16 space-y-6 sm:space-y-8 max-w-xs sm:max-w-sm">
          <ArrowDownRight className="w-6 h-6 text-white/90" strokeWidth={1.5} />
          <h4 className="text-2xl sm:text-3xl lg:text-[34px] font-normal leading-[1.25] tracking-tight">
            <span className="block">{siteProfile.roleLine1}</span>
            <span className="block">{siteProfile.roleLine2}</span>
          </h4>
        </div>
      </div>

      {/* Bottom Massive White Marquee */}
      <div className="relative z-10 w-full overflow-hidden pb-6 sm:pb-10 select-none pointer-events-none">
        <div ref={marqueeTrackRef} className="flex whitespace-nowrap will-change-transform">
          {[0, 1, 2, 3].map((i) => (
            <h1
              key={i}
              className="text-[clamp(5.5rem,15vw,14rem)] font-normal tracking-[-0.03em] leading-[1] pr-12 text-white"
            >
              {siteProfile.fullName} —
            </h1>
          ))}
        </div>
      </div>
    </section>
  )
}
