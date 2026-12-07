import { Terminal, Shield, BookOpen } from 'lucide-react'
import type { PortfolioProject } from '../../data/siteData'

interface ProjectFrameProps {
  project: PortfolioProject
  compact?: boolean
}

export function ProjectFrame({ project, compact = false }: ProjectFrameProps) {
  return (
    <div
      style={{ backgroundColor: project.matColor }}
      className={`w-full h-full flex items-center justify-center p-6 sm:p-10 select-none ${
        compact ? 'min-h-[240px]' : 'min-h-[300px]'
      }`}
    >
      <div className="w-full h-full bg-[#1C1D20] text-white rounded-md shadow-2xl p-5 sm:p-7 flex flex-col justify-between overflow-hidden relative">
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-white/50">
          <span>{project.index} / {project.title}</span>
          <span>{project.year}</span>
        </div>

        <div className="my-auto py-4 space-y-2.5">
          <div className="flex items-center gap-2.5 text-xs text-[var(--color-blue)] font-medium">
            {project.previewMotif === 'detective' && <Terminal className="w-4 h-4" />}
            {project.previewMotif === 'sentinel' && <Shield className="w-4 h-4" />}
            {project.previewMotif === 'caselaw' && <BookOpen className="w-4 h-4" />}
            <span>{project.services}</span>
          </div>
          <p className="text-sm sm:text-base text-white/90 leading-snug line-clamp-2">
            {project.tagline}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[11px] text-white/50">
          <span className="truncate">{project.stack.slice(0, 3).join(' · ')}</span>
          <span className="text-white shrink-0 ml-2">View ↗</span>
        </div>
      </div>
    </div>
  )
}
