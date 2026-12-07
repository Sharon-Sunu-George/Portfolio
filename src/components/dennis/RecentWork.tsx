import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { portfolioProjects } from '../../data/siteData'
import { MagneticButton } from './MagneticButton'
import { ProjectFrame } from './ProjectFrame'

gsap.registerPlugin(ScrollTrigger)

interface RecentWorkProps {
  onNavigate: (path: string, label?: string) => void
  reducedMotion: boolean
}

export function RecentWork({ onNavigate, reducedMotion }: RecentWorkProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const floatModalRef = useRef<HTMLDivElement | null>(null)
  const cursorLabelRef = useRef<HTMLDivElement | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number>(0)
  const [modalActive, setModalActive] = useState(false)

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return
    const ctx = gsap.context(() => {
      gsap.from('.recent-row-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [reducedMotion])

  useEffect(() => {
    const floatEl = floatModalRef.current
    const labelEl = cursorLabelRef.current
    if (!floatEl || !labelEl) return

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
      ref={sectionRef}
      className="relative bg-white text-[var(--color-dark)] pt-12 pb-24 sm:pt-20 sm:pb-32"
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-12 lg:px-20">
        <h5 className="text-[11px] uppercase tracking-[0.08em] text-[var(--color-dark)]/50 mb-8 sm:mb-10">
          Recent Work
        </h5>

        <div
          className="border-t border-[var(--color-border)]"
          onMouseLeave={() => setModalActive(false)}
        >
          {portfolioProjects.map((project, idx) => (
            <article
              key={project.id}
              onMouseEnter={() => {
                setHoveredIndex(idx)
                setModalActive(true)
              }}
              className="recent-row-reveal border-b border-[var(--color-border)]"
            >
              <button
                type="button"
                onClick={() => {
                  setModalActive(false)
                  onNavigate(`/work/${project.slug}`, project.title)
                }}
                className="group w-full py-9 sm:py-14 flex flex-col md:flex-row md:items-center justify-between gap-3 text-left transition-all duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] md:hover:px-8 cursor-pointer focus:outline-none"
              >
                <div className="flex items-baseline gap-5 sm:gap-8">
                  <span className="text-xs font-medium text-[var(--color-blue)] opacity-75">
                    {project.index}
                  </span>
                  <h4 className="text-4xl sm:text-6xl lg:text-[76px] font-normal tracking-[-0.03em] leading-none text-[var(--color-dark)] group-hover:opacity-45 group-hover:-translate-x-2 transition-all duration-300 ease-[cubic-bezier(0.7,0,0.3,1)]">
                    {project.title}
                  </h4>
                </div>
                <span className="text-sm sm:text-base text-[var(--color-dark)]/80 group-hover:opacity-45 group-hover:translate-x-2 transition-all duration-300 ease-[cubic-bezier(0.7,0,0.3,1)]">
                  {project.services}
                </span>
              </button>

              {/* Mobile / Touch Inline Preview */}
              <div
                className="md:hidden pb-8 cursor-pointer"
                onClick={() => onNavigate(`/work/${project.slug}`, project.title)}
              >
                <div className="rounded-md overflow-hidden shadow-md">
                  <ProjectFrame project={project} compact />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Centered "More work" Pill CTA */}
        <div className="mt-14 sm:mt-20 flex justify-center">
          <MagneticButton
            onClick={() => onNavigate('/work', 'Work')}
            className="h-[4.25em] px-10 rounded-[2.125em] shadow-[inset_0_0_0_1px_var(--color-border)] text-[var(--color-dark)] hover:text-white hover:shadow-none text-[15px] font-normal transition-colors duration-300 flex items-center justify-center"
          >
            <span>More work</span>
            <sup className="text-[11px] opacity-60 ml-0.5">{portfolioProjects.length}</sup>
          </MagneticButton>
        </div>
      </div>

      {/* Desktop Cursor-Following Square Framed Preview */}
      <div
        ref={floatModalRef}
        style={{ transform: 'translate(-50%, -50%) scale(0)', opacity: 0 }}
        className="hidden md:block fixed pointer-events-none z-30 w-[380px] h-[340px] overflow-hidden shadow-2xl"
        aria-hidden="true"
      >
        <div
          className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
          style={{ transform: `translateY(-${hoveredIndex * 100}%)` }}
        >
          {portfolioProjects.map((proj) => (
            <div key={proj.id} className="w-full h-full">
              <ProjectFrame project={proj} />
            </div>
          ))}
        </div>
      </div>

      {/* Cursor Blue "View" Pill */}
      <div
        ref={cursorLabelRef}
        style={{ transform: 'translate(-50%, -50%) scale(0)', opacity: 0 }}
        className="hidden md:flex fixed pointer-events-none z-40 w-20 h-20 rounded-full bg-[var(--color-blue)] text-white text-sm font-normal items-center justify-center shadow-xl"
        aria-hidden="true"
      >
        View
      </div>
    </section>
  )
}
