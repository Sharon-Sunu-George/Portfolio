import { useEffect } from 'react'
import type { Project } from '../data/portfolioData'
import { GithubIcon } from './SocialIcons'
import { X, ExternalLink, ArrowRight } from 'lucide-react'

interface CaseStudyModalProps {
  project: Project | null
  onClose: () => void
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (project) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 overflow-y-auto bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative w-full max-w-3xl max-h-[90vh] bg-[var(--card)] border border-[var(--line)] shadow-2xl flex flex-col overflow-hidden z-10 transition-colors">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-[var(--line)] bg-[var(--paper)]">
          <div className="flex items-center gap-3 font-mono text-xs">
            <span className="text-[var(--accent-dark)] font-bold">CASE STUDY</span>
            <span className="text-[var(--muted)]">//</span>
            <span className="text-[var(--muted)] uppercase">{project.category}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--soft)] transition-colors focus:outline-none"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-8 sm:p-12 space-y-10 font-sans">
          
          {/* Header */}
          <div className="space-y-4 pb-6 border-b border-[var(--line)]">
            <span className="text-[var(--accent-dark)] font-mono text-xs uppercase tracking-wider block">
              {project.year} • {project.status}
            </span>
            <h2 id="modal-title" className="text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--ink)]">
              {project.title}
            </h2>
            <p className="text-base sm:text-lg text-[var(--muted)] font-serif italic leading-relaxed">
              {project.subtitle}
            </p>

            {/* Links */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="button button-primary"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub Repository</span>
                <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)]" />
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-ghost"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Live Demo</span>
                </a>
              )}
            </div>
          </div>

          {/* Essay Section: The Problem */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-dark)]">
              01 // The Problem &amp; Motivation
            </h3>
            <p className="text-base text-[var(--ink)] leading-relaxed font-light">
              {project.problemStatement}
            </p>
          </div>

          {/* Essay Section: The Architecture */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-dark)]">
              02 // Architectural Approach
            </h3>
            <p className="text-base text-[var(--ink)] leading-relaxed font-light">
              {project.architecturalSolution}
            </p>
          </div>

          {/* Essay Section: Key Technical Decisions */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--accent-dark)]">
              03 // Engineering Decisions &amp; Trade-Offs
            </h3>
            <ul className="space-y-2.5">
              {project.engineeringDecisions.map((decision, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-[var(--ink)]">
                  <span className="font-mono text-[var(--accent-dark)] font-bold shrink-0">[{i + 1}]</span>
                  <span className="leading-relaxed">{decision}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Essay Section: Learnings */}
          <div className="p-6 bg-[var(--soft)] border border-[var(--line)] space-y-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--ink)]">
              Key Takeaway &amp; Practical Learning
            </h3>
            <p className="text-sm text-[var(--muted)] font-serif italic leading-relaxed">
              "{project.caseStudy.learnings}"
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-8 py-4 border-t border-[var(--line)] bg-[var(--paper)]">
          <span className="text-xs font-mono text-[var(--muted)]">
            Press ESC or click outside to dismiss
          </span>
          <button
            onClick={onClose}
            className="button button-ghost py-2 px-4 text-xs"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  )
}
