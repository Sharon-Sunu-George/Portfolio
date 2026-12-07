import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  strength?: number
  onClick?: () => void
  href?: string
  target?: string
  rel?: string
  ariaLabel?: string
  type?: 'button' | 'submit'
  fillClass?: string
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.35,
  onClick,
  href,
  target,
  rel,
  ariaLabel,
  type = 'button',
  fillClass = '',
}: MagneticButtonProps) {
  const elRef = useRef<HTMLElement | null>(null)
  const innerRef = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    const el = elRef.current
    const inner = innerRef.current
    if (!el || !inner) return

    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isTouch || reduced) return

    const xTo = gsap.quickTo(el, 'x', { duration: 0.75, ease: 'elastic.out(1, 0.4)' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.75, ease: 'elastic.out(1, 0.4)' })
    const innerX = gsap.quickTo(inner, 'x', { duration: 0.75, ease: 'elastic.out(1, 0.4)' })
    const innerY = gsap.quickTo(inner, 'y', { duration: 0.75, ease: 'elastic.out(1, 0.4)' })

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const relX = e.clientX - (rect.left + rect.width / 2)
      const relY = e.clientY - (rect.top + rect.height / 2)
      xTo(relX * strength)
      yTo(relY * strength)
      innerX(relX * (strength * 0.5))
      innerY(relY * (strength * 0.5))
    }

    const onLeave = () => {
      xTo(0)
      yTo(0)
      innerX(0)
      innerY(0)
    }

    el.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
    return () => {
      el.removeEventListener('mousemove', onMove)
      el.removeEventListener('mouseleave', onLeave)
    }
  }, [strength])

  const content = (
    <>
      <span className={`btn-fill ${fillClass}`} aria-hidden="true" />
      <span
        ref={innerRef}
        className="relative z-10 inline-flex items-center justify-center gap-2 pointer-events-none"
      >
        {children}
      </span>
    </>
  )

  if (href) {
    return (
      <a
        ref={(node) => {
          elRef.current = node
        }}
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={onClick}
        className={`magnetic-btn cursor-pointer ${className}`}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      ref={(node) => {
        elRef.current = node
      }}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      className={`magnetic-btn cursor-pointer ${className}`}
    >
      {content}
    </button>
  )
}
