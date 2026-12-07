import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownLeft } from 'lucide-react'
import { siteProfile } from '../../data/siteData'
import { MagneticButton } from './MagneticButton'

gsap.registerPlugin(ScrollTrigger)

interface SiteFooterProps {
  onNavigate: (path: string, label?: string) => void
  reducedMotion: boolean
}

export function SiteFooter({ onNavigate, reducedMotion }: SiteFooterProps) {
  const footerDomeWrapRef = useRef<HTMLDivElement | null>(null)
  const footerRef = useRef<HTMLElement | null>(null)
  const footerInnerRef = useRef<HTMLDivElement | null>(null)
  const footerCtaRef = useRef<HTMLDivElement | null>(null)
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateClock = () => {
      setTime(
        new Intl.DateTimeFormat('en-US', {
          timeZone: siteProfile.timezone,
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

  useEffect(() => {
    if (reducedMotion) return
    const ctx = gsap.context(() => {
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
          { y: () => (window.innerWidth < 640 ? -80 : -140) },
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
          { x: -120 },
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

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <footer
      ref={footerRef}
      className="relative bg-[var(--color-dark)] text-white overflow-hidden pt-28 sm:pt-40 pb-8 sm:pb-10"
    >
      {/* Convex Light Dome receding as footer reveals */}
      <div
        ref={footerDomeWrapRef}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-20 sm:h-28 overflow-hidden z-20"
      >
        <div className="w-[150%] -ml-[25%] h-full bg-[var(--color-light)] rounded-b-[50%]" />
      </div>

      <div ref={footerInnerRef} className="will-change-transform">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-12 lg:px-16">
          {/* Heading Row */}
          <div className="flex items-end justify-between gap-6 pb-14 sm:pb-20">
            <h2 className="text-5xl sm:text-7xl lg:text-[90px] font-normal tracking-[-0.03em] leading-[1.04]">
              <span className="flex items-center gap-4 sm:gap-6">
                <span className="w-12 h-12 sm:w-20 sm:h-20 rounded-full bg-[var(--color-gray)] text-white flex items-center justify-center text-xl sm:text-3xl font-medium shrink-0">
                  S
                </span>
                <span>Let’s build</span>
              </span>
              <span className="block">together</span>
            </h2>

            <ArrowDownLeft className="hidden sm:block w-7 h-7 text-white/75 shrink-0 mb-3" strokeWidth={1.5} />
          </div>

          {/* Hairline Divider with Gliding Blue "Get in touch" Circle */}
          <div className="relative flex items-center">
            <div className="w-full h-px bg-[var(--color-border-light)]" />
            <div ref={footerCtaRef} className="absolute right-4 sm:right-14 -top-16 sm:-top-22 z-10">
              <MagneticButton
                onClick={() => onNavigate('/contact', 'Contact')}
                strength={0.42}
                fillClass="fill-blue-dark"
                className="w-32 h-32 sm:w-44 sm:h-44 rounded-full bg-[var(--color-blue)] text-white flex items-center justify-center text-sm sm:text-base font-normal shadow-2xl"
              >
                <span>Get in touch</span>
              </MagneticButton>
            </div>
          </div>

          {/* Contact Pills */}
          <div className="pt-20 sm:pt-24 pb-16 sm:pb-24 flex flex-wrap items-center gap-4">
            <MagneticButton
              href={`mailto:${siteProfile.email}`}
              className="h-[4.25em] px-8 rounded-[2.125em] shadow-[inset_0_0_0_1px_var(--color-border-light)] text-white hover:shadow-none text-sm sm:text-[15px] font-normal flex items-center justify-center"
            >
              <span>{siteProfile.email}</span>
            </MagneticButton>

            <MagneticButton
              href={siteProfile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="h-[4.25em] px-8 rounded-[2.125em] shadow-[inset_0_0_0_1px_var(--color-border-light)] text-white hover:shadow-none text-sm sm:text-[15px] font-normal flex items-center justify-center"
            >
              <span>LinkedIn Profile</span>
            </MagneticButton>
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 border-t border-[var(--color-border-light)] flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8">
          <div className="flex flex-wrap gap-10 sm:gap-14">
            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.12em] text-white/45 block">
                Version
              </span>
              <span className="text-sm text-white block">2026 © Edition</span>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.12em] text-white/45 block">
                Local Time
              </span>
              <span className="text-sm text-white block">
                {time || 'IST'} {siteProfile.timezoneLabel}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-[11px] uppercase tracking-[0.12em] text-white/45 block">
              Socials
            </span>
            <div className="flex items-center gap-6 text-sm text-white">
              <a
                href={siteProfile.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[var(--color-blue)] transition-colors"
              >
                GitHub
              </a>
              <a
                href={siteProfile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[var(--color-blue)] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={`mailto:${siteProfile.email}`}
                className="hover:text-[var(--color-blue)] transition-colors"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
