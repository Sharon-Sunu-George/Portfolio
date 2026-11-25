import type { VerifiedProject } from '../../data/direction3Data'
import { Terminal, Shield, BookOpen } from 'lucide-react'

interface ProjectArtworkProps {
  project: VerifiedProject
  compact?: boolean
}

/**
 * Cohesive Monochrome Charcoal + Soft Ivory + Restrained Muted Sage visual plates
 * capturing the genuine architecture of each project without invented metrics.
 */
export function ProjectArtwork({ project, compact = false }: ProjectArtworkProps) {
  return (
    <div
      className={`w-full h-full flex flex-col justify-between p-6 sm:p-8 select-none relative overflow-hidden bg-[var(--color-charcoal)] text-[var(--color-ivory)] charcoal-grain ${
        compact ? 'min-h-[210px]' : 'min-h-[260px]'
      }`}
    >
      {/* Subtle monochrome hairline grid overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #f4f3ef 1px, transparent 1px), linear-gradient(to bottom, #f4f3ef 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Top Index Strip */}
      <div className="relative z-10 flex items-center justify-between font-mono-meta text-[10px] uppercase tracking-[0.18em]">
        <span className="text-[var(--color-sage)]">
          {project.index} // {project.title}
        </span>
        <span className="text-[var(--color-ink-subtle)]">{project.year}</span>
      </div>

      {/* Central Architectural Composition */}
      {project.previewMotif === 'detective' && (
        <div className="relative z-10 my-auto py-4 space-y-3">
          <div className="flex items-center gap-2.5 text-xs font-mono-meta text-[var(--color-sage)]">
            <Terminal className="w-4 h-4" />
            <span>CRT Detective Office · Multi-Agent Pipeline</span>
          </div>
          <div className="grid grid-cols-3 gap-2 font-mono-meta text-[10px]">
            <div className="p-2.5 border border-[var(--color-sage)]/30 bg-white/[0.03]">
              <span className="text-[var(--color-sage)] block">Analyst</span>
              <span className="text-[var(--color-ivory)]/65 text-[9px]">Tree &amp; Entrypoints</span>
            </div>
            <div className="p-2.5 border border-[var(--color-sage)]/30 bg-white/[0.03]">
              <span className="text-[var(--color-sage)] block">AI Teacher</span>
              <span className="text-[var(--color-ivory)]/65 text-[9px]">Guided Quests</span>
            </div>
            <div className="p-2.5 border border-[var(--color-sage)]/30 bg-white/[0.03]">
              <span className="text-[var(--color-sage)] block">Sarvam AI</span>
              <span className="text-[var(--color-ivory)]/65 text-[9px]">Voice Agent</span>
            </div>
          </div>
        </div>
      )}

      {project.previewMotif === 'sentinel' && (
        <div className="relative z-10 my-auto py-4 space-y-3">
          <div className="flex items-center gap-2.5 text-xs font-mono-meta text-[var(--color-sage)]">
            <Shield className="w-4 h-4" />
            <span>Paired Agent Risk Architecture</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 font-mono-meta text-[10px]">
            <div className="p-3 border border-[var(--color-sage)]/30 bg-white/[0.03]">
              <span className="text-[var(--color-sage)] block uppercase">Attacker Agent</span>
              <span className="text-[var(--color-ivory)]/65 text-[9px] block mt-1">
                Playwright Crawler · SSRF Guard · MITRE ATT&amp;CK
              </span>
            </div>
            <div className="p-3 border border-[var(--color-sage)]/30 bg-white/[0.03]">
              <span className="text-[var(--color-sage)] block uppercase">Defender Agent</span>
              <span className="text-[var(--color-ivory)]/65 text-[9px] block mt-1">
                FAIR Risk Model · Remediation Prioritization
              </span>
            </div>
          </div>
        </div>
      )}

      {project.previewMotif === 'caselaw' && (
        <div className="relative z-10 my-auto py-4 space-y-3">
          <div className="flex items-center gap-2.5 text-xs font-mono-meta text-[var(--color-sage)]">
            <BookOpen className="w-4 h-4" />
            <span>Structured Ledger &amp; Case Reader</span>
          </div>
          <div className="p-3.5 border border-[var(--color-sage)]/30 bg-white/[0.03] space-y-2">
            <div className="h-1.5 w-2/5 bg-[var(--color-sage)]/70" />
            <div className="font-serif-display italic text-base text-[var(--color-ivory)]/90 leading-snug">
              Distraction-free legal judgment typography &amp; responsive discovery.
            </div>
            <div className="flex gap-2 pt-1">
              <span className="h-1 w-12 bg-white/20" />
              <span className="h-1 w-8 bg-white/15" />
            </div>
          </div>
        </div>
      )}

      {/* Bottom Stack Strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-[var(--color-hairline-dark)] pt-3 font-mono-meta text-[10px] text-[var(--color-ink-subtle)]">
        <span className="truncate">{project.stack.slice(0, 3).join(' · ')}</span>
        <span className="text-[var(--color-sage)] shrink-0 ml-2">View ↗</span>
      </div>
    </div>
  )
}
