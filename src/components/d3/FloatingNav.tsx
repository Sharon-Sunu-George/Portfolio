import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { verifiedProfile } from '../../data/direction3Data'
import { MagneticButton } from './MagneticButton'
import { ArrowUpRight, Menu, X } from 'lucide-react'

interface FloatingNavProps {
  onNavigate: (target: string) => void
}

export function FloatingNav({ onNavigate }: FloatingNavProps) {
  const [showFloatingBtn, setShowFloatingBtn] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const drawerRef = useRef<HTMLDivElement | null>(null)
  const curvePathRef = useRef<SVGPathElement | null>(null)

  useEffect(() => {
    const onScroll = () => {
      setShowFloatingBtn(window.scrollY > 220)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawerOpen])

  useEffect(() => {
    const drawer = drawerRef.current
    const curve = curvePathRef.current
    if (!drawer || !curve) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (drawerOpen) {
      if (reduced) {
        gsap.set(drawer, { xPercent: 0 })
        return
      }
      const tl = gsap.timeline()
      tl.fromTo(
        drawer,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.72, ease: 'power4.inOut' }
      )
        .fromTo(
          curve,
          { attr: { d: 'M100 0 L100 100 L100 100 Q0 50 100 0 Z' } },
          {
            attr: { d: 'M100 0 L100 100 L0 100 Q0 50 0 0 Z' },
            duration: 0.72,
            ease: 'power4.inOut',
          },
          '<'
        )
        .fromTo(
          '.drawer-nav-item',
          { x: 36, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: 'power3.out' },
          '-=0.35'
        )
    } else {
      gsap.to(drawer, {
        xPercent: 105,
        duration: reduced ? 0.01 : 0.55,
        ease: 'power3.inOut',
      })
    }
  }, [drawerOpen])

  const navItems = [
    { label: 'Home', target: '#hero' },
    { label: 'Selected Works', target: '#works' },
    { label: 'Approach', target: '#approach' },
    { label: 'Contact', target: '#contact' },
  ]

  const handleLinkClick = (target: string) => {
    setDrawerOpen(false)
    onNavigate(target)
  }

  return (
    <>
      {/* Floating Magnetic Menu Trigger */}
      <div
        className={`fixed top-5 right-5 sm:top-7 sm:right-8 z-50 transition-all duration-300 ${
          showFloatingBtn || drawerOpen
            ? 'opacity-100 scale-100 pointer-events-auto'
            : 'opacity-100 md:opacity-0 md:scale-75 md:pointer-events-none'
        }`}
      >
        <MagneticButton
          onClick={() => setDrawerOpen((prev) => !prev)}
          ariaLabel={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
          fillClass="fill-sage"
          className={`w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center border transition-colors shadow-lg ${
            drawerOpen
              ? 'bg-[var(--color-sage)] border-[var(--color-sage)] text-[var(--color-charcoal)]'
              : 'bg-[var(--color-charcoal)] border-[var(--color-stone)]/25 text-[var(--color-ivory)] hover:text-[var(--color-charcoal)]'
          }`}
        >
          {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </MagneticButton>
      </div>

      {/* Backdrop Scrim */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-[var(--color-charcoal)]/35 backdrop-blur-[2px] transition-opacity"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Curved-Edge Charcoal Navigation Drawer */}
      <aside
        ref={drawerRef}
        style={{ transform: 'translateX(105%)' }}
        className="fixed top-0 right-0 z-40 h-full w-full sm:w-[440px] bg-[var(--color-charcoal)] text-[var(--color-ivory)] charcoal-grain flex flex-col justify-between p-10 sm:p-14 shadow-2xl"
        aria-label="Navigation Drawer"
        aria-hidden={!drawerOpen}
      >
        {/* Elastic Left Edge Curve SVG */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="hidden sm:block absolute top-0 -left-20 w-20 h-full fill-[var(--color-charcoal)] pointer-events-none"
        >
          <path ref={curvePathRef} d="M100 0 L100 100 L0 100 Q0 50 0 0 Z" />
        </svg>

        <div className="pt-8 space-y-10">
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[var(--color-ink-subtle)] block border-b border-[var(--color-hairline-dark)] pb-4">
            Navigation
          </span>

          <nav className="flex flex-col gap-5">
            {navItems.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.target)}
                className="drawer-nav-item group flex items-baseline gap-4 text-left cursor-pointer focus:outline-none"
              >
                <span className="font-mono-meta text-xs text-[var(--color-sage)]">0{idx}</span>
                <span className="font-syne text-3xl sm:text-4xl font-semibold tracking-tight group-hover:text-[var(--color-sage)] group-hover:translate-x-2 transition-all">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>
        </div>

        <div className="space-y-4 border-t border-[var(--color-hairline-dark)] pt-6">
          <span className="font-mono-meta text-[10px] uppercase tracking-[0.2em] text-[var(--color-ink-subtle)] block">
            Channels
          </span>
          <div className="flex flex-wrap gap-5 text-sm font-medium">
            <a
              href={verifiedProfile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--color-sage)] transition-colors"
            >
              GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={verifiedProfile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--color-sage)] transition-colors"
            >
              LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={`mailto:${verifiedProfile.email}`}
              className="inline-flex items-center gap-1 hover:text-[var(--color-sage)] transition-colors"
            >
              Email <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </aside>
    </>
  )
}
