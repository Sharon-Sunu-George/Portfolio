import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { verifiedProfile } from '../../data/direction3Data'
import { MagneticButton } from './MagneticButton'
import { ArrowUpRight, Check, Copy } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

interface ApproachAndFooterProps {
  reducedMotion: boolean
}

export function ApproachAndFooter({ reducedMotion }: ApproachAndFooterProps) {
  const approachRef = useRef<HTMLElement | null>(null)
  const footerDomeWrapRef = useRef<HTMLDivElement | null>(null)
  const footerRef = useRef<HTMLElement | null>(null)
  const footerInnerRef = useRef<HTMLDivElement | null>(null)
  const footerCtaRef = useRef<HTMLDivElement | null>(null)
  const [copied, setCopied] = useState(false)
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateClock = () => {
      setTime(
        new Intl.DateTimeFormat('en-US', {
          timeZone: verifiedProfile.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
      )
    }
    updateClock()
    const timer = setInterval(updateClock, 10000)
    return () => clearInterval(timer)
  }, [])

  // Masked typography reveal & convex dome + vertical parallax reveal into charcoal footer
  useEffect(() => {
    if (reducedMotion) return
    let cancelled = false

    const ctx = gsap.context(() => {
      gsap.from('.approach-line-inner', {
        yPercent: 110,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: approachRef.current,
          start: 'top 76%',
        },
      })

      if (footerDomeWrapRef.current && footerRef.current) {
        gsap.to(footerDomeWrapRef.current, {
          height: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
      }

      if (footerInnerRef.current && footerRef.current) {
        gsap.fromTo(
          footerInnerRef.current,
          { y: () => (window.innerWidth < 640 ? -96 : -150) },
          {
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        )
      }

      if (footerCtaRef.current && footerRef.current) {
        gsap.fromTo(
          footerCtaRef.current,
          { x: -140 },
          {
            x: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true,
              invalidateOnRefresh: true,
            },
          }
        )
      }
    })

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh()
      })
    }

    return () => {
      cancelled = true
      ctx.revert()
    }
  }, [reducedMotion])

  const copyEmail = () => {
    navigator.clipboard.writeText(verifiedProfile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <>
      {/* Editorial Approach Section (Soft Ivory) */}
      <section
        id="approach"
        ref={approachRef}
        className="relative bg-[var(--color-ivory)] text-[var(--color-charcoal)] pb-28 sm:pb-36 pt-8 border-t border-[var(--color-stone)]"
      >
        <div className="max-w-[1360px] mx-auto px-6 sm:px-12 lg:px-16 pt-20 sm:pt-28 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
              <span className="w-2 h-2 rounded-full bg-[var(--color-sage)]" />
              <span>02 // Engineering &amp; Curiosity</span>
            </span>

            <h2 className="font-syne text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.08]">
              <span className="line-mask">
                <span className="approach-line-inner block">Practical software over</span>
              </span>
              <span className="line-mask">
                <span className="approach-line-inner block">
                  <em className="font-serif-display italic font-normal underline decoration-[var(--color-sage)] decoration-[3px] underline-offset-[8px]">
                    passive theory.
                  </em>
                </span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-6 text-base text-[var(--color-ink-muted)] leading-relaxed font-light">
            <p>
              Currently studying Information Science &amp; Engineering at{' '}
              <strong className="text-[var(--color-charcoal)] font-medium">
                {verifiedProfile.institution}
              </strong>{' '}
              in Bengaluru. I enjoy taking ideas from rough architecture sketches into working,
              usable interfaces.
            </p>
            <p>
              My focus spans full-stack web engineering with TypeScript, React, and FastAPI,
              alongside applied AI workflows and clean information design.
            </p>

            <div className="pt-2 flex flex-wrap gap-2 font-mono-meta text-[11px] text-[var(--color-charcoal)]">
              {['TypeScript', 'React', 'Next.js', 'Python / FastAPI', 'Tailwind CSS'].map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full bg-[var(--color-stone)]/50 border border-[var(--color-stone)] hover:bg-[var(--color-sage)]/45 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Charcoal Closing Band with Convex Ivory Dome & Vertical Parallax Reveal */}
      <footer
        id="contact"
        ref={footerRef}
        className="relative bg-[var(--color-charcoal)] text-[var(--color-ivory)] charcoal-grain overflow-hidden pt-32 sm:pt-44 pb-10 sm:pb-12"
      >
        {/* Convex Soft Ivory Dome receding as footer reveals */}
        <div
          ref={footerDomeWrapRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 h-24 sm:h-32 overflow-hidden z-20"
        >
          <div className="w-[150%] -ml-[25%] h-full bg-[var(--color-ivory)] rounded-b-[50%]" />
        </div>

        <div ref={footerInnerRef} className="will-change-transform">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-12 lg:px-16">
            {/* Monumental Heading Row */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-14 sm:pb-20">
              <div className="space-y-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[var(--color-sage)] text-[var(--color-charcoal)] flex items-center justify-center font-serif-display italic text-2xl sm:text-3xl shrink-0">
                    S
                  </div>
                  <span className="font-mono-meta text-[11px] uppercase tracking-[0.22em] text-[var(--color-sage)]">
                    03 // Let’s Connect
                  </span>
                </div>

                <h2 className="font-syne text-5xl sm:text-7xl lg:text-[88px] font-bold tracking-[-0.04em] leading-[0.94]">
                  Let’s build{' '}
                  <span className="block sm:inline">
                    <em className="font-serif-display italic font-normal text-[var(--color-sage)]">
                      together
                    </em>
                  </span>
                </h2>
              </div>

              <ArrowUpRight className="hidden sm:block w-8 h-8 text-[var(--color-ivory)]/40 rotate-90 shrink-0 mb-2" />
            </div>

            {/* Hairline Divider with Overlapping Scroll-Gliding Circular Magnetic CTA */}
            <div className="relative flex items-center">
              <div className="w-full h-px bg-[var(--color-hairline-dark)]" />
              <div
                ref={footerCtaRef}
                className="absolute right-4 sm:right-14 -top-16 sm:-top-20 z-10"
              >
                <MagneticButton
                  href={`mailto:${verifiedProfile.email}`}
                  strength={0.42}
                  fillClass="fill-sage"
                  className="w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[var(--color-ivory)] text-[var(--color-charcoal)] flex items-center justify-center font-syne text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] shadow-2xl transition-colors"
                >
                  <span>Get in touch</span>
                </MagneticButton>
              </div>
            </div>

            {/* Contact Action Pills Row */}
            <div className="pt-20 sm:pt-24 pb-16 sm:pb-24 flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={copyEmail}
                fillClass="fill-sage"
                className="px-6 py-4 rounded-full border border-[var(--color-hairline-dark)] bg-transparent text-[var(--color-ivory)] hover:text-[var(--color-charcoal)] hover:border-[var(--color-sage)] text-xs sm:text-sm font-mono-meta transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Email Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 opacity-70" />
                    <span>{verifiedProfile.email}</span>
                  </>
                )}
              </MagneticButton>

              <MagneticButton
                href={verifiedProfile.linkedin}
                target="_blank"
                rel="noreferrer"
                fillClass="fill-sage"
                className="px-6 py-4 rounded-full border border-[var(--color-hairline-dark)] bg-transparent text-[var(--color-ivory)] hover:text-[var(--color-charcoal)] hover:border-[var(--color-sage)] text-xs sm:text-sm font-mono-meta transition-colors"
              >
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-4 h-4 opacity-70" />
              </MagneticButton>
            </div>
          </div>

          {/* Bottom Architectural Metadata Strip */}
          <div className="max-w-[1360px] mx-auto px-6 sm:px-12 lg:px-16 pt-8 border-t border-[var(--color-hairline-dark)] flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8">
            <div className="flex flex-wrap gap-10 sm:gap-14">
              <div className="space-y-2">
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-subtle)] block">
                  Version
                </span>
                <span className="text-xs sm:text-sm text-[var(--color-ivory)] block">
                  2026 © {verifiedProfile.name}
                </span>
              </div>

              <div className="space-y-2">
                <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-subtle)] block">
                  Local Time
                </span>
                <span className="text-xs sm:text-sm text-[var(--color-ivory)] block">
                  {time || 'IST'} · Bengaluru
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="font-mono-meta text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-subtle)] block">
                Socials
              </span>
              <div className="flex items-center gap-6 text-xs sm:text-sm text-[var(--color-ivory)]">
                <a
                  href={verifiedProfile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--color-sage)] transition-colors"
                >
                  GitHub
                </a>
                <a
                  href={verifiedProfile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--color-sage)] transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={`mailto:${verifiedProfile.email}`}
                  className="hover:text-[var(--color-sage)] transition-colors"
                >
                  Email
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
