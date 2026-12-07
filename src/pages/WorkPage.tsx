import { useState } from 'react'
import { LayoutGrid, List } from 'lucide-react'
import { portfolioProjects } from '../data/siteData'
import { TopHeader } from '../components/dennis/TopHeader'
import { MagneticButton } from '../components/dennis/MagneticButton'
import { ProjectFrame } from '../components/dennis/ProjectFrame'
import { SiteFooter } from '../components/dennis/SiteFooter'

interface WorkPageProps {
  onNavigate: (path: string, label?: string) => void
  reducedMotion: boolean
}

type FilterType = 'All' | 'AI & Security' | 'Web & UX'
type ViewMode = 'list' | 'grid'

export function WorkPage({ onNavigate, reducedMotion }: WorkPageProps) {
  const [filter, setFilter] = useState<FilterType>('All')
  const [viewMode, setViewMode] = useState<ViewMode>('list')

  const filteredProjects =
    filter === 'All'
      ? portfolioProjects
      : portfolioProjects.filter((p) => p.category === filter)

  const counts = {
    All: portfolioProjects.length,
    'AI & Security': portfolioProjects.filter((p) => p.category === 'AI & Security').length,
    'Web & UX': portfolioProjects.filter((p) => p.category === 'Web & UX').length,
  }

  return (
    <div className="min-h-screen bg-white text-[var(--color-dark)]">
      <TopHeader theme="light" onNavigate={onNavigate} />

      <main className="max-w-[1360px] mx-auto px-6 sm:px-12 lg:px-20 pt-20 sm:pt-28 pb-24 sm:pb-32">
        <h1 className="text-4xl sm:text-6xl lg:text-[86px] font-normal tracking-[-0.03em] leading-[1.06] max-w-4xl">
          Creating next level digital products
        </h1>

        {/* Filter Pills & View Switcher */}
        <div className="mt-14 sm:mt-20 flex flex-wrap items-center justify-between gap-6">
          <div className="flex flex-wrap items-center gap-3">
            {(['All', 'AI & Security', 'Web & UX'] as FilterType[]).map((cat) => {
              const active = filter === cat
              return (
                <MagneticButton
                  key={cat}
                  onClick={() => setFilter(cat)}
                  fillClass={active ? 'fill-blue-dark' : ''}
                  className={`h-[4em] px-7 rounded-[2em] text-sm font-normal flex items-center justify-center transition-colors ${
                    active
                      ? 'bg-[var(--color-dark)] text-white'
                      : 'shadow-[inset_0_0_0_1px_var(--color-border)] text-[var(--color-dark)] hover:text-white hover:shadow-none'
                  }`}
                >
                  <span>{cat}</span>
                  {cat !== 'All' && (
                    <sup className="text-[11px] opacity-65 ml-0.5">{counts[cat]}</sup>
                  )}
                </MagneticButton>
              )
            })}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                viewMode === 'list'
                  ? 'bg-[var(--color-dark)] text-white'
                  : 'shadow-[inset_0_0_0_1px_var(--color-border)] text-[var(--color-dark)] hover:bg-[var(--color-lightgray)]'
              }`}
            >
              <List className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-[var(--color-dark)] text-white'
                  : 'shadow-[inset_0_0_0_1px_var(--color-border)] text-[var(--color-dark)] hover:bg-[var(--color-lightgray)]'
              }`}
            >
              <LayoutGrid className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* List View */}
        {viewMode === 'list' ? (
          <div className="mt-14 sm:mt-20">
            <div className="hidden md:grid grid-cols-12 gap-4 pb-5 text-[11px] uppercase tracking-[0.1em] text-[var(--color-dark)]/45 border-b border-[var(--color-border)]">
              <span className="col-span-5">Project</span>
              <span className="col-span-3">Location</span>
              <span className="col-span-3">Services</span>
              <span className="col-span-1 text-right">Year</span>
            </div>

            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onNavigate(`/work/${project.slug}`, project.title)}
                className="group w-full py-8 sm:py-10 border-b border-[var(--color-border)] grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center text-left transition-all duration-300 md:hover:px-4 cursor-pointer focus:outline-none"
              >
                <span className="md:col-span-5 text-2xl sm:text-3xl font-normal tracking-tight group-hover:opacity-50 transition-opacity">
                  {project.title}
                </span>
                <span className="md:col-span-3 text-sm text-[var(--color-dark)]/75">
                  {project.location}
                </span>
                <span className="md:col-span-3 text-sm text-[var(--color-dark)]/75">
                  {project.services}
                </span>
                <span className="md:col-span-1 text-sm text-[var(--color-dark)]/75 md:text-right">
                  {project.year}
                </span>
              </button>
            ))}
          </div>
        ) : (
          /* Grid / Tile View */
          <div className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12">
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onNavigate(`/work/${project.slug}`, project.title)}
                className="group text-left cursor-pointer focus:outline-none space-y-5"
              >
                <div className="aspect-[4/4.2] w-full overflow-hidden shadow-md group-hover:shadow-xl transition-shadow">
                  <ProjectFrame project={project} />
                </div>
                <div className="space-y-3 border-b border-[var(--color-border)] pb-4">
                  <h3 className="text-3xl font-normal tracking-tight group-hover:opacity-65 transition-opacity">
                    {project.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-[var(--color-dark)]/70">
                    <span>{project.services}</span>
                    <span>{project.year}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </main>

      <SiteFooter onNavigate={onNavigate} reducedMotion={reducedMotion} />
    </div>
  )
}
