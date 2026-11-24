import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { repoDetectiveCaseStudy } from '../data/prototypeData'
import { ArrowLeft, ArrowUpRight, Folder, FileCode, Check, Search } from 'lucide-react'

interface RepoDetectiveCaseStudyProps {
  onReturn: () => void
  reducedMotion: boolean
}

const sampleTreeNodes = [
  {
    id: 'src',
    path: 'src/analyzers/clueExtractor.ts',
    kind: 'file',
    signalType: 'Architecture Clue',
    finding: 'Modular separation between raw GitHub API fetchers and pure AST/tree evaluators.',
  },
  {
    id: 'ci',
    path: '.github/workflows/ci.yml',
    kind: 'file',
    signalType: 'Hygiene Signal',
    finding: 'Automated build and verification workflow detected in repository root.',
  },
  {
    id: 'pkg',
    path: 'package.json',
    kind: 'file',
    signalType: 'Dependency Manifest',
    finding: 'Inspected for runtime vs. dev dependency boundaries and script entrypoints.',
  },
  {
    id: 'readme',
    path: 'README.md',
    kind: 'file',
    signalType: 'Documentation Check',
    finding: 'Verified setup guidance and project intent visibility for incoming contributors.',
  },
]

export function RepoDetectiveCaseStudy({ onReturn, reducedMotion }: RepoDetectiveCaseStudyProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [activeStageId, setActiveStageId] = useState(repoDetectiveCaseStudy.architectureStages[0].id)
  const [selectedNodeId, setSelectedNodeId] = useState(sampleTreeNodes[0].id)

  const activeStage =
    repoDetectiveCaseStudy.architectureStages.find((s) => s.id === activeStageId) ||
    repoDetectiveCaseStudy.architectureStages[0]

  const selectedNode =
    sampleTreeNodes.find((n) => n.id === selectedNodeId) || sampleTreeNodes[0]

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onReturn()
    }
    window.addEventListener('keydown', handleKey)

    if (!reducedMotion && containerRef.current) {
      const ctx = gsap.context(() => {
        gsap.from('.case-reveal', {
          y: 24,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
        })
      }, containerRef)
      return () => {
        window.removeEventListener('keydown', handleKey)
        ctx.revert()
      }
    }

    return () => window.removeEventListener('keydown', handleKey)
  }, [onReturn, reducedMotion])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-40 bg-[#090b0b] text-[#ece8e1] overflow-y-auto editorial-scroll"
      role="dialog"
      aria-modal="true"
      aria-label="RepoDetective Case Study"
    >
      {/* Ambient Verdigris Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full blur-[140px] opacity-25"
        style={{ background: 'radial-gradient(circle, #7ba694 0%, transparent 70%)' }}
      />

      {/* Sticky Minimalist Header */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[#090b0b]/80 border-b border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
          <button
            type="button"
            onClick={onReturn}
            className="inline-flex items-center gap-2.5 text-xs font-mono-label uppercase tracking-[0.16em] text-[#8e8a82] hover:text-[#ece8e1] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#7ba694]" />
            <span>Return to Blueprint</span>
          </button>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#7ba694]">
              Destination 01 // Case Study
            </span>
            <a
              href={repoDetectiveCaseStudy.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-white/15 hover:border-[#7ba694] text-xs font-mono-label text-[#ece8e1] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#7ba694]" />
            </a>
          </div>
        </div>
      </header>

      {/* Cinematic Case Study Narrative */}
      <article className="relative max-w-5xl mx-auto px-6 sm:px-10 py-16 sm:py-24 space-y-24">
        
        {/* Opening Hero Chapter */}
        <section className="space-y-8 border-b border-white/[0.08] pb-16">
          <div className="case-reveal flex items-center gap-3 font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#7ba694]">
            <span>Act I</span>
            <span className="text-white/20">—</span>
            <span>Repository Investigation Interface</span>
          </div>

          <h1 className="case-reveal text-5xl sm:text-7xl md:text-8xl font-light tracking-tight leading-[0.98]">
            Repo<span className="font-display italic text-[#7ba694]">Detective</span>
          </h1>

          <p className="case-reveal text-xl sm:text-2xl text-[#ece8e1]/85 font-light max-w-3xl leading-relaxed">
            {repoDetectiveCaseStudy.tagline}
          </p>

          <p className="case-reveal text-base text-[#8e8a82] max-w-2xl leading-loose">
            {repoDetectiveCaseStudy.intro}
          </p>
        </section>

        {/* Chapter II: Problem & Technical Approach */}
        <section className="case-reveal grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-5 space-y-3">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#d4a373]">
              01 // The Problem
            </span>
            <h2 className="font-display italic text-3xl sm:text-4xl text-[#ece8e1]">
              Why standard repository pages hide structural clarity.
            </h2>
          </div>
          <div className="md:col-span-7 space-y-6 text-base text-[#ece8e1]/80 font-light leading-relaxed">
            <p>{repoDetectiveCaseStudy.problem}</p>
            <div className="pt-4 border-t border-white/[0.08]">
              <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#7ba694] block mb-2">
                Technical Approach
              </span>
              <p>{repoDetectiveCaseStudy.approach}</p>
            </div>
          </div>
        </section>

        {/* Chapter III: Interactive Architecture & Visual Demonstration */}
        <section className="case-reveal space-y-10 pt-8 border-t border-white/[0.08]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#7ba694]">
                02 // Interactive Architecture &amp; Visual Demo
              </span>
              <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
                How a repository becomes an <span className="font-display italic text-[#7ba694]">investigative model</span>
              </h2>
            </div>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#8e8a82]">
              Select stages to inspect data flow
            </span>
          </div>

          {/* Stage Flow Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {repoDetectiveCaseStudy.architectureStages.map((stage) => {
              const isSelected = stage.id === activeStageId
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStageId(stage.id)}
                  className={`text-left p-5 transition-all duration-300 border cursor-pointer ${
                    isSelected
                      ? 'bg-[#7ba694]/10 border-[#7ba694]/60 text-[#ece8e1]'
                      : 'bg-white/[0.02] border-white/[0.07] text-[#8e8a82] hover:border-white/20 hover:text-[#ece8e1]'
                  }`}
                >
                  <span className="font-mono-label text-[10px] tracking-[0.2em] text-[#7ba694] block mb-2">
                    STAGE {stage.step}
                  </span>
                  <span className="text-sm font-medium block leading-snug">{stage.title}</span>
                  <span className="font-mono-label text-[10px] text-[#8e8a82] block mt-2">
                    {stage.module}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Active Architecture Detail + Interactive Tree Clue Demonstration */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left: Pipeline Stage Explanation */}
            <div className="lg:col-span-5 p-7 bg-[#111414] border border-white/[0.08] flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#d4a373]">
                  Module // {activeStage.module}
                </span>
                <h3 className="text-2xl font-light text-[#ece8e1]">{activeStage.title}</h3>
                <p className="text-sm text-[#8e8a82] leading-relaxed font-light">
                  {activeStage.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/[0.07] font-mono-label text-[11px]">
                <div className="flex justify-between gap-2">
                  <span className="text-[#8e8a82]">Input:</span>
                  <span className="text-[#ece8e1] text-right">{activeStage.inputShape}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#8e8a82]">Output:</span>
                  <span className="text-[#7ba694] text-right">{activeStage.outputShape}</span>
                </div>
              </div>
            </div>

            {/* Right: Interactive Clue-Lens Demonstration */}
            <div className="lg:col-span-7 p-7 bg-[#0d1010] border border-white/[0.08] space-y-6">
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-[#7ba694]" />
                  <span className="font-mono-label text-xs text-[#ece8e1]">
                    Structural Clue Demonstration (Interactive Sample)
                  </span>
                </div>
                <span className="font-mono-label text-[10px] text-[#8e8a82] uppercase">
                  Illustrative Logic
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Sample File Tree */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 px-2 py-1 text-xs font-mono-label text-[#8e8a82]">
                    <Folder className="w-3.5 h-3.5 text-[#d4a373]" />
                    <span>repository-root/</span>
                  </div>
                  {sampleTreeNodes.map((node) => {
                    const active = node.id === selectedNodeId
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`w-full flex items-center gap-2 px-3 py-2 text-left text-xs font-mono-label transition-colors cursor-pointer border-l-2 ${
                          active
                            ? 'border-[#7ba694] bg-[#7ba694]/10 text-[#ece8e1]'
                            : 'border-transparent text-[#8e8a82] hover:text-[#ece8e1] hover:bg-white/[0.02]'
                        }`}
                      >
                        <FileCode className="w-3.5 h-3.5 shrink-0 text-[#7ba694]" />
                        <span className="truncate">{node.path}</span>
                      </button>
                    )
                  })}
                </div>

                {/* Extracted Signal Output */}
                <div className="p-5 bg-[#121616] border border-white/[0.06] flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#7ba694]">
                      <Check className="w-3 h-3" />
                      {selectedNode.signalType}
                    </span>
                    <p className="text-sm text-[#ece8e1]/90 font-light leading-relaxed">
                      {selectedNode.finding}
                    </p>
                  </div>
                  <div className="font-mono-label text-[10px] text-[#8e8a82] pt-3 border-t border-white/[0.06]">
                    Evaluated without executing untrusted repository code.
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Chapter IV: Engineering Decisions */}
        <section className="case-reveal space-y-8 pt-8 border-t border-white/[0.08]">
          <div className="space-y-2">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#d4a373]">
              03 // Architectural Trade-Offs
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
              Key engineering decisions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {repoDetectiveCaseStudy.engineeringDecisions.map((item, idx) => (
              <div
                key={item.title}
                className="p-6 border-t border-white/15 space-y-3 bg-white/[0.015]"
              >
                <span className="font-mono-label text-[10px] text-[#7ba694]">0{idx + 1}</span>
                <h3 className="text-lg font-medium text-[#ece8e1]">{item.title}</h3>
                <p className="text-sm text-[#8e8a82] leading-relaxed font-light">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Closing Reflection */}
        <section className="case-reveal pt-12 border-t border-white/[0.08] flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#7ba694]">
              04 // Reflection
            </span>
            <p className="font-display italic text-2xl sm:text-3xl text-[#ece8e1]/90 leading-snug">
              “{repoDetectiveCaseStudy.learnings}”
            </p>
          </div>

          <button
            type="button"
            onClick={onReturn}
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#ece8e1]/25 hover:border-[#7ba694] hover:bg-[#7ba694]/10 text-xs font-mono-label uppercase tracking-[0.16em] text-[#ece8e1] transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4 text-[#7ba694]" />
            <span>Back to Spatial Blueprint</span>
          </button>
        </section>

      </article>
    </div>
  )
}
