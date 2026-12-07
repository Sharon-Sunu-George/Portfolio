import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { siteProfile } from '../../data/siteData'
import { MagneticButton } from './MagneticButton'

interface FloatingNavProps {
  onNavigate: (path: string, label?: string) => void
}

export function FloatingNav({ onNavigate }: FloatingNavProps) {
  const { pathname } = useLocation()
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
          { x: 40, opacity: 0 },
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
    { label: 'Home', path: '/' },
    { label: 'Work', path: '/work' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ]

  const handleLinkClick = (path: string, label: string) => {
    setDrawerOpen(false)
    onNavigate(path, label)
  }

  return (
    <>
      {/* Floating Magnetic Hamburger Trigger */}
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
          className={`w-14 h-14 sm:w-[76px] sm:h-[76px] rounded-full flex items-center justify-center border transition-colors shadow-xl ${
            drawerOpen
              ? 'bg-[var(--color-blue)] border-[var(--color-blue)] text-white'
              : 'bg-[var(--color-dark)] border-white/15 text-white'
          }`}
        >
          <span className="relative w-6 h-3 flex flex-col justify-between items-center" aria-hidden="true">
            <span
              className={`burger-bar block w-6 h-[1.5px] bg-white origin-center ${
                drawerOpen ? 'translate-y-[5.25px] rotate-45' : ''
              }`}
            />
            <span
              className={`burger-bar block w-6 h-[1.5px] bg-white origin-center ${
                drawerOpen ? '-translate-y-[5.25px] -rotate-45' : ''
              }`}
            />
          </span>
        </MagneticButton>
      </div>

      {/* Backdrop Scrim */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 transition-opacity"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Curved-Edge Dark Navigation Drawer */}
      <aside
        ref={drawerRef}
        style={{ transform: 'translateX(105%)' }}
        className="fixed top-0 right-0 z-40 h-full w-full sm:w-[460px] bg-[var(--color-dark)] text-white flex flex-col justify-between p-10 sm:p-16 shadow-2xl"
        aria-label="Navigation Drawer"
        aria-hidden={!drawerOpen}
      >
        {/* Elastic Left Edge Curve SVG */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="hidden sm:block absolute top-0 -left-20 w-20 h-full fill-[var(--color-dark)] pointer-events-none"
        >
          <path ref={curvePathRef} d="M100 0 L100 100 L0 100 Q0 50 0 0 Z" />
        </svg>

        <div className="pt-10 space-y-10">
          <span className="text-[11px] uppercase tracking-[0.14em] text-white/45 block border-b border-[var(--color-border-light)] pb-5">
            Navigation
          </span>

          <nav className="flex flex-col gap-4">
            {navItems.map((item) => {
              const isActive =
                item.path === '/work' ? pathname.startsWith('/work') : pathname === item.path
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleLinkClick(item.path, item.label)}
                  className="drawer-nav-item group flex items-center justify-between text-left cursor-pointer focus:outline-none py-1"
                >
                  <span className="text-4xl sm:text-5xl font-normal tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                    {item.label}
                  </span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full bg-white transition-transform duration-300 ${
                      isActive ? 'scale-100' : 'scale-0 group-hover:scale-75'
                    }`}
                  />
                </button>
              )
            })}
          </nav>
        </div>

        <div className="space-y-4 border-t border-[var(--color-border-light)] pt-6">
          <span className="text-[11px] uppercase tracking-[0.14em] text-white/45 block">
            Socials
          </span>
          <div className="flex flex-wrap gap-6 text-sm font-normal">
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
      </aside>
    </>
  )
}
