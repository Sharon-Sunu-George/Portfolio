import { useState } from 'react'
import { projects } from '../data/portfolioData'
import type { Project } from '../data/portfolioData'
import { CaseStudyModal } from './CaseStudyModal'
import { GithubIcon } from './SocialIcons'
import { ArrowRight, ArrowUpRight, Search, Shield, Scale, Navigation } from 'lucide-react'

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  const getProjectArt = (id: string) => {
    switch (id) {
      case 'repo-detective':
        return (
          <div className="project-art-stage" style={{ background: 'var(--teal)' }} onClick={() => setActiveProject(projects[0])}>
            <div className="art-canvas-card">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-[var(--accent-dark)]" />
                  <span className="font-mono text-xs font-semibold text-[var(--ink)]">repo-detective.dossier</span>
                </div>
                <span className="font-mono text-[10px] text-[var(--muted)]">v1.0</span>
              </div>
              <div className="py-4 space-y-2">
                <span className="font-mono text-[11px] text-[var(--muted)] block">INSPECTION FOCUS</span>
                <p className="font-serif italic text-sm text-[var(--ink)] leading-snug">
                  "Auditing repository health, contributor dynamics, and dependency vitality."
                </p>
              </div>
              <div className="pt-2 flex justify-between items-center text-[10px] font-mono text-[var(--muted)] border-t border-[var(--line)]">
                <span>TypeScript • React</span>
                <span className="text-[var(--accent-dark)] font-semibold">Inspect Case Study ↗</span>
              </div>
            </div>
          </div>
        )
      case 'cyber-sentinel':
        return (
          <div className="project-art-stage" style={{ background: 'var(--slate-tint)' }} onClick={() => setActiveProject(projects[1])}>
            <div className="art-canvas-card">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[var(--accent-dark)]" />
                  <span className="font-mono text-xs font-semibold text-[var(--ink)]">cyber-sentinel.triage</span>
                </div>
                <span className="font-mono text-[10px] text-[var(--muted)]">CVSS v3.1</span>
              </div>
              <div className="py-4 space-y-2">
                <span className="font-mono text-[11px] text-[var(--muted)] block">RISK EVALUATION</span>
                <p className="font-serif italic text-sm text-[var(--ink)] leading-snug">
                  "Contextual vulnerability triage and prioritized remediation queue."
                </p>
              </div>
              <div className="pt-2 flex justify-between items-center text-[10px] font-mono text-[var(--muted)] border-t border-[var(--line)]">
                <span>Python • Security Logic</span>
                <span className="text-[var(--accent-dark)] font-semibold">Inspect Case Study ↗</span>
              </div>
            </div>
          </div>
        )
      case 'case-law-library':
        return (
          <div className="project-art-stage" style={{ background: 'var(--amber-tint)' }} onClick={() => setActiveProject(projects[2])}>
            <div className="art-canvas-card">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
                <div className="flex items-center gap-2">
                  <Scale className="w-4 h-4 text-[var(--accent-dark)]" />
                  <span className="font-mono text-xs font-semibold text-[var(--ink)]">caselaw.reader</span>
                </div>
                <span className="font-mono text-[10px] text-[var(--muted)]">Precedents</span>
              </div>
              <div className="py-4 space-y-2">
                <span className="font-mono text-[11px] text-[var(--muted)] block">LEGAL DISCOVERY UX</span>
                <p className="font-serif italic text-sm text-[var(--ink)] leading-snug">
                  "Structured judgment navigation, split-screen viewing, and citation links."
                </p>
              </div>
              <div className="pt-2 flex justify-between items-center text-[10px] font-mono text-[var(--muted)] border-t border-[var(--line)]">
                <span>TypeScript • Information UX</span>
                <span className="text-[var(--accent-dark)] font-semibold">Inspect Case Study ↗</span>
              </div>
            </div>
          </div>
        )
      case 'smart-tracking':
        return (
          <div className="project-art-stage" style={{ background: 'var(--soft)' }} onClick={() => setActiveProject(projects[3])}>
            <div className="art-canvas-card">
              <div className="flex items-center justify-between pb-3 border-b border-[var(--line)]">
                <div className="flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-[var(--accent-dark)]" />
                  <span className="font-mono text-xs font-semibold text-[var(--ink)]">smart-tracking.sync</span>
                </div>
                <span className="font-mono text-[10px] text-[var(--muted)]">Realtime</span>
              </div>
              <div className="py-4 space-y-2">
                <span className="font-mono text-[11px] text-[var(--muted)] block">COORDINATION</span>
                <p className="font-serif italic text-sm text-[var(--ink)] leading-snug">
                  "Collaborative travel tracking, itinerary planning, and rendezvous meetups."
                </p>
              </div>
              <div className="pt-2 flex justify-between items-center text-[10px] font-mono text-[var(--muted)] border-t border-[var(--line)]">
                <span>React • Firebase Firestore</span>
                <span className="text-[var(--accent-dark)] font-semibold">Inspect Case Study ↗</span>
              </div>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <section id="projects" className="section-container content-section">
      <div className="section-head">
        <span className="eyebrow">02 / SELECTED PROJECTS</span>
        <h2>
          Ideas built into<br />
          <em>working software.</em>
        </h2>
      </div>

      <div className="project-list-stack">
        {projects.map((project, idx) => (
          <article key={project.id} className="project-feature-card">
            
            {/* Narrative Info */}
            <div className="project-narrative">
              <span className="project-num">0{idx + 1} // {project.category}</span>
              
              <h3 className="project-title">
                {project.title}
              </h3>

              <p className="project-summary">
                {project.summary}
              </p>

              <div className="project-pill-list">
                {project.technologies.map((t) => (
                  <span key={t.name}>{t.name}</span>
                ))}
              </div>

              <div className="project-actions">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="project-case-btn"
                >
                  <span>Read Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-code-link"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3 text-[var(--muted)]" />
                </a>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-code-link"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3 h-3 text-[var(--accent-dark)]" />
                  </a>
                )}
              </div>
            </div>

            {/* Visual Canvas Stage */}
            <div>
              {getProjectArt(project.id)}
            </div>

          </article>
        ))}
      </div>

      <CaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  )
}
