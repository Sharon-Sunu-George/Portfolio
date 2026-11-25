import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { verifiedProjects } from '../../data/direction3Data'
import type { VerifiedProject } from '../../data/direction3Data'
import { ProjectArtwork } from './ProjectArtwork'
import { ProjectShutterModal } from './ProjectShutterModal'
import { ArrowUpRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

interface WorksShowcaseProps {
  reducedMotion: boolean
}

export function WorksShowcase({ reducedMotion }: WorksShowcaseProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const floatModalRef = useRef<HTMLDivElement | null>(null)
  const cursorLabelRef = useRef<HTMLDivElement | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number>(0)
  const [modalActive, setModalActive] = useState(false)
  const [selectedProject, setSelectedProject] = useState<VerifiedProject | null>(null)

  // Reveal project rows smoothly on scroll
  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.work-row-reveal', {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  // Cursor-tracking floating preview window (desktop pointer devices)
  useEffect(() => {
    const container = sectionRef.current
    const floatEl = floatModalRef.current
    const labelEl = cursorLabelRef.current
    if (!container || !floatEl || !labelEl) return

    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch || reducedMotion) return

    const moveX = gsap.quickTo(floatEl, 'left', { duration: 0.65, ease: 'power3.out' })
    const moveY = gsap.quickTo(floatEl, 'top', { duration: 0.65, ease: 'power3.out' })
    const labelX = gsap.quickTo(labelEl, 'left', { duration: 0.36, ease: 'power3.out' })
    const labelY = gsap.quickTo(labelEl, 'top', { duration: 0.36, ease: 'power3.out' })

    const onMove = (e: MouseEvent) => {
      moveX(e.clientX)
      moveY(e.clientY)
      labelX(e.clientX)
      labelY(e.clientY)
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [reducedMotion])

  useEffect(() => {
    const floatEl = floatModalRef.current
    const labelEl = cursorLabelRef.current
    if (!floatEl || !labelEl) return

    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch || reducedMotion) return

    gsap.to([floatEl, labelEl], {
      scale: modalActive ? 1 : 0,
      opacity: modalActive ? 1 : 0,
      duration: 0.4,
      ease: 'power3.out',
    })
  }, [modalActive, reducedMotion])

  return (
    <section
      id="works"
      ref={sectionRef}
      className="relative bg-[var(--color-ivory)] text-[var(--color-charcoal)] pt-24 pb-28 sm:pt-36 sm:pb-40"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-12 lg:px-16">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 sm:pb-16">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 font-mono-meta text-[11px] uppercase tracking-[0.2em] text-[var(--color-ink-muted)]">
              <span className="w-2 h-2 rounded-full bg-[var(--color-sage)]" />
              <span>01 // Selected Works</span>
            </span>
            <h2 className="font-syne text-4xl sm:text-6xl font-bold tracking-[-0.035em] leading-[1.02]">
              Built to be{' '}
              <em className="font-serif-display italic font-normal underline decoration-[var(--color-sage)] decoration-[3px] underline-offset-[8px]">
                used.
              </em>
            </h2>
          </div>

          <p className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--color-ink-muted)]">
            Select any project to open its visual case study
          </p>
        </div>

        {/* Full-Width Monochrome Exhibition Rows */}
        <div
          className="border-t border-[var(--color-stone)]"
          onMouseLeave={() => setModalActive(false)}
        >
          {verifiedProjects.map((project, idx) => {
            const isHovered = modalActive && hoveredIndex === idx
            return (
              <article
                key={project.id}
                onMouseEnter={() => {
                  setHoveredIndex(idx)
                  setModalActive(true)
                }}
                className="work-row-reveal border-b border-[var(--color-stone)]"
              >
                <button
                  type="button"
                  onClick={() => {
                    setModalActive(false)
                    setSelectedProject(project)
                  }}
                  className="group w-full py-9 sm:py-14 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left transition-all duration-300 md:hover:px-6 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-charcoal)]"
                >
                  <div className="flex items-baseline gap-5 sm:gap-9">
                    <span
                      className={`font-mono-meta text-xs px-2 py-0.5 rounded-full transition-colors duration-300 ${
                        isHovered
                          ? 'bg-[var(--color-sage)] text-[var(--color-charcoal)] font-medium'
                          : 'text-[var(--color-ink-muted)]'
                      }`}
                    >
                      {project.index}
                    </span>
                    <h3 className="font-syne text-3xl sm:text-5xl lg:text-[64px] font-semibold tracking-[-0.035em] leading-none text-[var(--color-charcoal)] group-hover:opacity-65 transition-opacity duration-300">
                      {project.title}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between md:justify-end gap-6 pl-9 md:pl-0">
                    <span className="font-serif-display italic text-xl sm:text-2xl text-[var(--color-ink-muted)] group-hover:text-[var(--color-charcoal)] transition-colors">
                      {project.discipline}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-[var(--color-charcoal)]/40 group-hover:text-[var(--color-charcoal)] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>
                </button>

                {/* Mobile / Touch Inline Visual Preview */}
                <div
                  className="md:hidden pb-8 pl-0 sm:pl-9 cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="rounded-lg overflow-hidden shadow-lg border border-[var(--color-stone)]">
                    <ProjectArtwork project={project} compact />
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Desktop Cursor-Following Floating Showcase Window */}
      <div
        ref={floatModalRef}
        style={{ transform: 'translate(-50%, -50%) scale(0)', opacity: 0 }}
        className="hidden md:block fixed pointer-events-none z-30 w-[390px] h-[280px] rounded-xl overflow-hidden shadow-[0_32px_70px_rgba(23,23,23,0.28)] border border-[var(--color-stone)]/25"
        aria-hidden="true"
      >
        <div
          className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
          style={{ transform: `translateY(-${hoveredIndex * 100}%)` }}
        >
          {verifiedProjects.map((proj) => (
            <div key={proj.id} className="w-full h-full">
              <ProjectArtwork project={proj} />
            </div>
          ))}
        </div>
      </div>

      {/* Cursor Muted Sage "View" Pill */}
      <div
        ref={cursorLabelRef}
        style={{ transform: 'translate(-50%, -50%) scale(0)', opacity: 0 }}
        className="hidden md:flex fixed pointer-events-none z-40 w-16 h-16 rounded-full bg-[var(--color-sage)] text-[var(--color-charcoal)] font-medium items-center justify-center font-mono-meta text-[11px] uppercase tracking-[0.14em] shadow-xl"
        aria-hidden="true"
      >
        View
      </div>

      {/* Split-Shutter Case Study View */}
      <ProjectShutterModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        reducedMotion={reducedMotion}
      />
    </section>
  )
}
