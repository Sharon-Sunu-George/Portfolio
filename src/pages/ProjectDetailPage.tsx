import { useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { portfolioProjects } from '../data/siteData'
import { TopHeader } from '../components/dennis/TopHeader'
import { MagneticButton } from '../components/dennis/MagneticButton'
import { ProjectFrame } from '../components/dennis/ProjectFrame'

interface ProjectDetailPageProps {
  onNavigate: (path: string, label?: string) => void
}

export function ProjectDetailPage({ onNavigate }: ProjectDetailPageProps) {
  const { slug } = useParams<{ slug: string }>()
  const currentIndex = portfolioProjects.findIndex((p) => p.slug === slug)
  const project = currentIndex >= 0 ? portfolioProjects[currentIndex] : portfolioProjects[0]
  const nextProject = portfolioProjects[(currentIndex + 1) % portfolioProjects.length]

  return (
    <div className="min-h-screen bg-white text-[var(--color-dark)]">
      <TopHeader theme="light" onNavigate={onNavigate} />

      <main className="max-w-[1200px] mx-auto px-6 sm:px-12 lg:px-16 pt-20 sm:pt-28 pb-24 sm:pb-32 space-y-20 sm:space-y-28">
        {/* Title & Metadata */}
        <section className="space-y-14">
          <h1 className="text-5xl sm:text-7xl lg:text-[94px] font-normal tracking-[-0.03em] leading-[1.03]">
            {project.title}
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 pt-6 border-t border-[var(--color-border)]">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-dark)]/45 block">
                Role / Services
              </span>
              <p className="text-sm sm:text-base">{project.services}</p>
            </div>

            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-dark)]/45 block">
                Stack
              </span>
              <p className="text-sm sm:text-base">{project.stack.join(', ')}</p>
            </div>

            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-dark)]/45 block">
                Location &amp; Year
              </span>
              <p className="text-sm sm:text-base">
                {project.location} © {project.year}
              </p>
            </div>
          </div>
        </section>

        {/* Visual Showcase + Floating "Live site" Circle */}
        <section className="relative">
          <div className="w-full aspect-[16/10] overflow-hidden shadow-xl">
            <ProjectFrame project={project} />
          </div>

          <div className="mt-8 sm:mt-0 sm:absolute sm:right-12 sm:-top-20 z-10">
            <MagneticButton
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              strength={0.42}
              fillClass="fill-blue-dark"
              className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[var(--color-blue)] text-white flex items-center justify-center text-sm sm:text-base font-normal shadow-2xl"
            >
              <span>Live site</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </section>

        {/* Problem & Approach */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 pt-10 border-t border-[var(--color-border)]">
          <div className="space-y-4">
            <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-dark)]/45 block">
              01 / The Problem
            </span>
            <p className="text-base sm:text-lg leading-relaxed text-[var(--color-dark)]/85">
              {project.problem}
            </p>
          </div>

          <div className="space-y-4">
            <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-dark)]/45 block">
              02 / Technical Approach
            </span>
            <p className="text-base sm:text-lg leading-relaxed text-[var(--color-dark)]/85">
              {project.approach}
            </p>
          </div>
        </section>

        {/* Architecture Breakdown */}
        <section className="space-y-8 pt-10 border-t border-[var(--color-border)]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <span className="text-[11px] uppercase tracking-[0.1em] text-[var(--color-dark)]/45">
              03 / Architecture &amp; Implementation
            </span>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium hover:text-[var(--color-blue)] transition-colors"
            >
              <span>GitHub Repository</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {project.architecture.map((item, idx) => (
              <div
                key={idx}
                className="p-6 bg-[var(--color-lightgray)]/60 border border-[var(--color-border)] space-y-2"
              >
                <span className="text-xs text-[var(--color-blue)] font-medium block">
                  0{idx + 1}
                </span>
                <p className="text-sm sm:text-base text-[var(--color-dark)]/85 leading-relaxed">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Dark "Next case" Footer */}
      <footer className="bg-[var(--color-dark)] text-white py-24 sm:py-32">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-12 lg:px-16 text-center space-y-12">
          <span className="text-[11px] uppercase tracking-[0.12em] text-white/45 block">
            Next case
          </span>

          <button
            type="button"
            onClick={() => onNavigate(`/work/${nextProject.slug}`, nextProject.title)}
            className="group block mx-auto cursor-pointer focus:outline-none"
          >
            <h2 className="text-5xl sm:text-7xl lg:text-[90px] font-normal tracking-[-0.03em] group-hover:opacity-65 transition-opacity">
              {nextProject.title}
            </h2>
          </button>

          <div className="pt-8 flex justify-center">
            <MagneticButton
              onClick={() => onNavigate('/work', 'Work')}
              className="h-[4.25em] px-10 rounded-[2.125em] shadow-[inset_0_0_0_1px_var(--color-border-light)] text-white hover:shadow-none text-sm sm:text-[15px] font-normal flex items-center justify-center"
            >
              <span>All work</span>
              <sup className="text-[11px] opacity-65 ml-0.5">{portfolioProjects.length}</sup>
            </MagneticButton>
          </div>
        </div>
      </footer>
    </div>
  )
}
