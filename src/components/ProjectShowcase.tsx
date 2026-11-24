import { useState } from 'react'
import { projects } from '../data/portfolioData'
import type { Project } from '../data/portfolioData'
import { CaseStudyModal } from './CaseStudyModal'
import { GithubIcon } from './SocialIcons'
import { 
  RepoDetectivePreview, 
  CyberSentinelPreview, 
  CaseLawPreview, 
  SmartTrackingPreview 
} from './ProjectPreviews'
import { ArrowUpRight, BookOpen } from 'lucide-react'

export function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const renderPreview = (type: Project['illustrativePreviewType']) => {
    switch (type) {
      case 'repo-detective':
        return <RepoDetectivePreview />
      case 'cyber-sentinel':
        return <CyberSentinelPreview />
      case 'case-law':
        return <CaseLawPreview />
      case 'smart-tracking':
        return <SmartTrackingPreview />
      default:
        return null
    }
  }

  return (
    <section id="projects" className="py-24 sm:py-32 border-b border-white/[0.08] bg-[#0b0e14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Swiss Editorial Index */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/[0.08]">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-400">
              <span className="text-[#00e5ff] font-bold">01</span>
              <span className="text-slate-600">/</span>
              <span>SELECTED PROJECTS</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Practical Engineering<br />
              <span className="text-slate-400 font-light">&amp; Product Prototypes.</span>
            </h2>
          </div>

          <div className="max-w-md font-mono text-xs text-slate-400 leading-relaxed">
            <p>
              Four focal projects showcasing software engineering, analytical tooling, security triage, and legal discovery. 
              Each project features a dedicated technical case study.
            </p>
          </div>
        </div>

        {/* Projects List with Substantial Visual Space */}
        <div className="divide-y divide-white/[0.08]">
          {projects.map((project, index) => (
            <article 
              key={project.id}
              className="py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start group"
            >
              {/* Left Column: Project Metadata, Problem & Solution */}
              <div className="lg:col-span-6 space-y-6">
                
                {/* Number & Category */}
                <div className="flex items-center justify-between font-mono text-xs pb-2 border-b border-white/5">
                  <span className="text-[#00e5ff] font-bold">0{index + 1} // {project.category}</span>
                  <span className="px-2 py-0.5 rounded bg-[#131a26] text-slate-300 border border-white/5">
                    {project.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight group-hover:text-[#00e5ff] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-mono text-slate-400">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                  {project.summary}
                </p>

                {/* Key Technical Highlights */}
                <div className="p-4 rounded-lg bg-[#101522] border border-white/5 space-y-2 text-xs font-mono">
                  <span className="text-slate-400 uppercase tracking-wider block text-[11px]">
                    Core Engineering Highlights:
                  </span>
                  <ul className="space-y-1.5 text-slate-300">
                    {project.engineeringDecisions.slice(0, 2).map((dec, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#00e5ff]">•</span>
                        <span>{dec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Pills */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase text-slate-400 block">
                    Technologies Applied:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((t) => (
                      <span 
                        key={t.name}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-[#151c28] border border-white/5 text-slate-300"
                      >
                        {t.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded text-xs font-mono font-medium bg-[#141d2c] hover:bg-[#1a2538] text-[#00e5ff] border border-[#00e5ff]/30 hover:border-[#00e5ff]/60 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Read Full Case Study</span>
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded text-xs font-mono text-slate-300 hover:text-white bg-[#101520] hover:bg-[#151d2c] border border-white/10 transition-colors"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-400" />
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded text-xs font-mono text-slate-300 hover:text-white bg-[#101520] hover:bg-[#151d2c] border border-white/10 transition-colors"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3 h-3 text-[#00e5ff]" />
                    </a>
                  )}
                </div>

              </div>

              {/* Right Column: Illustrative Preview UI */}
              <div className="lg:col-span-6 space-y-3">
                <div className="rounded-xl bg-[#0f1420] border border-white/10 p-2 sm:p-3 shadow-xl">
                  {renderPreview(project.illustrativePreviewType)}
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 px-1">
                  <span>Simulated interface module</span>
                  <button 
                    onClick={() => setSelectedProject(project)}
                    className="text-[#00e5ff] hover:underline"
                  >
                    Inspect architectural specs ↗
                  </button>
                </div>
              </div>

            </article>
          ))}
        </div>

      </div>

      {/* Case Study Modal Dialog */}
      <CaseStudyModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </section>
  )
}
