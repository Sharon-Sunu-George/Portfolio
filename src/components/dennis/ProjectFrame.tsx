import type { PortfolioProject } from '../../data/siteData'

interface ProjectFrameProps {
  project: PortfolioProject
  compact?: boolean
}

export function ProjectFrame({ project, compact = false }: ProjectFrameProps) {
  return (
    <div
      style={{ backgroundColor: project.matColor }}
      className={`w-full h-full flex items-center justify-center p-4 sm:p-6 select-none ${
        compact ? 'min-h-[220px]' : 'min-h-[280px]'
      }`}
    >
      <div className="w-full h-full overflow-hidden rounded-sm shadow-2xl bg-[#121316]">
        <img
          src={project.previewImage}
          alt={`${project.title} preview`}
          className="w-full h-full object-cover object-top block"
          loading="eager"
          draggable={false}
        />
      </div>
    </div>
  )
}
