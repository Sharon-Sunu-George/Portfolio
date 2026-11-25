import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import type { VerifiedProject } from '../../data/direction3Data'
import { ProjectArtwork } from './ProjectArtwork'
import { MagneticButton } from './MagneticButton'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

interface ProjectShutterModalProps {
  project: VerifiedProject | null
  onClose: () => void
  reducedMotion: boolean
}

export function ProjectShutterModal({
  project,
  onClose,
  reducedMotion,
}: ProjectShutterModalProps) {
  const modalRef = useRef<HTMLDivElement | null>(null)
  const shutterTopRef = useRef<HTMLDivElement | null>(null)
  const shutterBottomRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (project) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKey)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  // Split-shutter opening choreography
  useEffect(() => {
    if (!project || !modalRef.current) return
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tl.fromTo(
        shutterTopRef.current,
        { yPercent: 0 },
        { yPercent: -100, duration: 0.75, ease: 'power4.inOut' }
      )
        .fromTo(
          shutterBottomRef.current,
          { yPercent: 0 },
          { yPercent: 100, duration: 0.75, ease: 'power4.inOut' },
          '<'
        )
        .fromTo(
          '.case-stagger',
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out' },
          '-=0.35'
        )
    }, modalRef)

    return () => ctx.revert()
  }, [project, reducedMotion])

  if (!project) return null

  return (
    <div
      ref={modalRef}
      data-lenis-prevent
      className="fixed inset-0 z-[60] bg-[var(--color-ivory)] text-[var(--color-charcoal)] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} Case Study`}
    >
      {/* Split-Shutter Transition Curtains */}
      {!reducedMotion && (
        <>
          <div
            ref={shutterTopRef}
            aria-hidden="true"
            className="fixed top-0 left-0 right-0 h-1/2 bg-[var(--color-charcoal)] z-50 pointer-events-none border-b border-[var(--color-sage)]/55"
          />
          <div
            ref={shutterBottomRef}
            aria-hidden="true"
            className="fixed bottom-0 left-0 right-0 h-1/2 bg-[var(--color-charcoal)] z-50 pointer-events-none border-t border-[var(--color-sage)]/55"
          />
        </>
      )}

      {/* Sticky Top Action Bar */}
      <header className="sticky top-0 z-30 bg-[var(--color-ivory)]/90 backdrop-blur-md border-b border-[var(--color-stone)]">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--color-charcoal)] hover:opacity-65 transition-opacity cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Works</span>
          </button>

          <span className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-muted)]">
            Case {project.index} · {project.year}
          </span>
        </div>
      </header>

      {/* Case Study Content */}
      <main className="max-w-5xl mx-auto px-6 sm:px-10 py-14 sm:py-24 space-y-16 sm:space-y-20">
        {/* Hero Headline */}
        <section className="space-y-6">
          <span className="case-stagger inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-sage)]/35 font-mono-meta text-xs uppercase tracking-[0.14em] text-[var(--color-charcoal)]">
            {project.discipline}
          </span>
          <h1 className="case-stagger font-syne text-4xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.04em] leading-[0.98]">
            {project.title}
          </h1>
          <p className="case-stagger font-serif-display italic text-2xl sm:text-3xl text-[var(--color-ink-muted)] leading-snug max-w-3xl">
            {project.tagline}
          </p>

          <div className="case-stagger flex flex-wrap gap-4 pt-2">
            <MagneticButton
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              fillClass="fill-sage"
              className="px-6 py-3 rounded-full bg-[var(--color-charcoal)] text-[var(--color-ivory)] hover:text-[var(--color-charcoal)] text-xs font-mono-meta uppercase tracking-[0.14em] transition-colors"
            >
              <span>Live Deployment</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </MagneticButton>

            <MagneticButton
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              fillClass="fill-charcoal"
              className="px-6 py-3 rounded-full border border-[var(--color-stone)] text-[var(--color-charcoal)] hover:text-[var(--color-ivory)] text-xs font-mono-meta uppercase tracking-[0.14em] transition-colors"
            >
              <span>GitHub Source</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </MagneticButton>
          </div>
        </section>

        {/* Visual Showcase Plate */}
        <section className="case-stagger rounded-xl overflow-hidden shadow-2xl border border-[var(--color-stone)]">
          <ProjectArtwork project={project} />
        </section>

        {/* Problem & Technical Approach */}
        <section className="case-stagger grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14 pt-6 border-t border-[var(--color-stone)]">
          <div className="space-y-3">
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-muted)] block">
              01 // The Problem
            </span>
            <p className="text-base text-[var(--color-charcoal)]/85 leading-relaxed font-light">
              {project.problem}
            </p>
          </div>

          <div className="space-y-3">
            <span className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-muted)] block">
              02 // Technical Approach
            </span>
            <p className="text-base text-[var(--color-charcoal)]/85 leading-relaxed font-light">
              {project.approach}
            </p>
          </div>
        </section>

        {/* Architecture Breakdown */}
        <section className="case-stagger space-y-6 pt-6 border-t border-[var(--color-stone)]">
          <span className="font-mono-meta text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-muted)] block">
            03 // Verified Architecture &amp; Implementation
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {project.architecture.map((point, idx) => (
              <div
                key={idx}
                className="p-6 bg-[var(--color-stone)]/35 border border-[var(--color-stone)] space-y-2.5"
              >
                <span className="inline-block font-mono-meta text-xs px-2 py-0.5 rounded bg-[var(--color-sage)]/40 text-[var(--color-charcoal)]">
                  0{idx + 1}
                </span>
                <p className="text-sm text-[var(--color-charcoal)]/85 leading-relaxed">{point}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-4">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono-meta text-[11px] px-3 py-1.5 rounded-full border border-[var(--color-stone)] bg-[var(--color-ivory)] text-[var(--color-charcoal)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
