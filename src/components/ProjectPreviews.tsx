import { useState } from 'react'
import { 
  ShieldAlert, 
  Scale, 
  Navigation, 
  AlertTriangle,
  FileCode,
  CheckCircle2
} from 'lucide-react'

// Badge indicating that this visual module is an illustrative simulation
function PreviewBadge() {
  return (
    <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 bg-[#0b0f17]/90 px-2 py-1 rounded border border-white/10">
      <span className="w-1.5 h-1.5 rounded-full bg-[#00e5ff]" />
      <span>CONCEPTUAL UI PREVIEW</span>
    </div>
  )
}

/**
 * 01 / RepoDetective Illustrative Preview
 */
export function RepoDetectivePreview() {
  const [activeTab, setActiveTab] = useState<'dossier' | 'cadence' | 'clues'>('dossier')

  return (
    <div className="rounded-lg bg-[#0d121c] border border-white/10 p-4 font-mono text-xs select-none">
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <FileCode className="w-4 h-4 text-[#00e5ff]" />
          <span className="text-slate-200 font-semibold">repo-detective // inspector</span>
        </div>
        <PreviewBadge />
      </div>

      {/* Mini Inspector Tabs */}
      <div className="flex gap-2 pt-3 pb-3 border-b border-white/5">
        {(['dossier', 'cadence', 'clues'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-2.5 py-1 rounded capitalize transition-colors ${
              activeTab === tab
                ? 'bg-[#182335] text-[#00e5ff] border border-[#00e5ff]/30 font-medium'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="pt-3 min-h-[160px]">
        {activeTab === 'dossier' && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2 rounded bg-[#131a26] border border-white/5">
                <span className="text-[10px] text-slate-400 block">COMMIT CADENCE</span>
                <span className="text-slate-200 font-bold text-sm">34 commits/mo</span>
              </div>
              <div className="p-2 rounded bg-[#131a26] border border-white/5">
                <span className="text-[10px] text-slate-400 block">BUS FACTOR</span>
                <span className="text-amber-400 font-bold text-sm">Medium (3 key)</span>
              </div>
              <div className="p-2 rounded bg-[#131a26] border border-white/5">
                <span className="text-[10px] text-slate-400 block">CODE HEALTH</span>
                <span className="text-[#00e5ff] font-bold text-sm">92 / 100</span>
              </div>
            </div>
            <div className="p-2 rounded bg-[#111722] text-slate-300 space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">Primary Language:</span>
                <span className="text-[#00e5ff]">TypeScript (84.2%)</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-slate-400">License Verification:</span>
                <span className="text-emerald-400">MIT Permissive (Verified)</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'cadence' && (
          <div className="space-y-2">
            <span className="text-[10px] text-slate-400 block">TEMPORAL COMMIT DENSITY (LAST 12 WEEKS)</span>
            <div className="grid grid-cols-12 gap-1 h-12 items-end pt-2">
              {[40, 65, 80, 30, 95, 75, 50, 85, 90, 60, 70, 100].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className="bg-[#00e5ff]/60 hover:bg-[#00e5ff] rounded-t transition-all"
                  title={`Week ${i + 1}: ${h}% activity`}
                />
              ))}
            </div>
            <div className="flex justify-between text-[10px] text-slate-400 pt-1">
              <span>Week 01</span>
              <span>Week 06</span>
              <span>Week 12 (Current)</span>
            </div>
          </div>
        )}

        {activeTab === 'clues' && (
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 p-1.5 rounded bg-[#131c2a] text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>CI/CD Workflow present and passing</span>
            </div>
            <div className="flex items-center gap-2 p-1.5 rounded bg-[#131c2a] text-slate-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Security policy (SECURITY.md) located</span>
            </div>
            <div className="flex items-center gap-2 p-1.5 rounded bg-[#1c1813] text-amber-300 border border-amber-500/20">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Dependency audit: 2 minor outdated packages</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * 02 / CyberSentinel Illustrative Preview
 */
export function CyberSentinelPreview() {
  const [filter, setFilter] = useState<'all' | 'critical' | 'high'>('all')

  const vulns = [
    { id: 'CVE-2026-1044', name: 'JWT Signature Bypass in Auth Gateway', score: 9.8, tier: 'critical', patch: 'Upgrade to v2.4.1' },
    { id: 'CVE-2026-0812', name: 'Path Traversal in Static Asset Router', score: 8.2, tier: 'high', patch: 'Sanitize file URI' },
    { id: 'CVE-2025-4421', name: 'Excessive Memory Allocation on Upload', score: 6.5, tier: 'medium', patch: 'Set 10MB payload limit' },
  ]

  const filtered = filter === 'all' ? vulns : vulns.filter((v) => v.tier === filter)

  return (
    <div className="rounded-lg bg-[#0d121c] border border-white/10 p-4 font-mono text-xs select-none">
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-400" />
          <span className="text-slate-200 font-semibold">cybersentinel // threat-matrix</span>
        </div>
        <PreviewBadge />
      </div>

      <div className="flex items-center justify-between pt-3 pb-3 border-b border-white/5">
        <span className="text-[10px] text-slate-400">PRIORITIZED REMEDIATION QUEUE</span>
        <div className="flex gap-1.5">
          {(['all', 'critical', 'high'] as const).map((lvl) => (
            <button
              key={lvl}
              onClick={() => setFilter(lvl)}
              className={`px-2 py-0.5 rounded text-[10px] uppercase ${
                filter === lvl
                  ? 'bg-[#182335] text-[#00e5ff] border border-[#00e5ff]/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-3 space-y-2 min-h-[160px]">
        {filtered.map((item) => (
          <div key={item.id} className="p-2.5 rounded bg-[#131926] border border-white/5 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[#00e5ff] font-semibold">{item.id}</span>
              <span className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold ${
                item.tier === 'critical' 
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' 
                  : item.tier === 'high'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'bg-blue-500/20 text-blue-300'
              }`}>
                CVSS {item.score} • {item.tier}
              </span>
            </div>
            <p className="text-slate-300 text-[11px] truncate">{item.name}</p>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-400 pt-0.5">
              <span className="text-emerald-400">Action:</span>
              <span>{item.patch}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/**
 * 03 / CaseLawLibrary Illustrative Preview
 */
export function CaseLawPreview() {
  const [selectedCitation, setSelectedCitation] = useState<string | null>(null)

  return (
    <div className="rounded-lg bg-[#0d121c] border border-white/10 p-4 font-mono text-xs select-none">
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-[#00e5ff]" />
          <span className="text-slate-200 font-semibold">caselaw // semantic-reader</span>
        </div>
        <PreviewBadge />
      </div>

      <div className="pt-3 grid grid-cols-12 gap-3 min-h-[160px]">
        {/* Document pane */}
        <div className="col-span-7 bg-[#111724] p-2.5 rounded border border-white/5 space-y-2 text-[11px] leading-relaxed text-slate-300">
          <div className="text-[10px] text-slate-400 border-b border-white/5 pb-1">
            SUPREME COURT // BENCH PRECEDENT
          </div>
          <p>
            "The standard established under{' '}
            <button
              onClick={() => setSelectedCitation('AIR 1978 SC 597')}
              className="text-[#00e5ff] underline underline-offset-2 hover:bg-[#00e5ff]/10 px-0.5 rounded cursor-pointer"
            >
              AIR 1978 SC 597
            </button>{' '}
            dictates that arbitrary administrative action directly infringes procedural fairness..."
          </p>
        </div>

        {/* Citation inspector pane */}
        <div className="col-span-5 bg-[#141d2d] p-2.5 rounded border border-white/5 space-y-1.5">
          <span className="text-[10px] text-slate-400 block font-semibold">CITATION INSPECTOR</span>
          {selectedCitation ? (
            <div className="space-y-1.5 pt-1">
              <span className="text-[#00e5ff] font-bold block">{selectedCitation}</span>
              <p className="text-[10px] text-slate-300 leading-normal">
                Landmark judgment affirming procedural reasonableness and equality principles.
              </p>
              <div className="text-[9px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded inline-block">
                Status: Good Law (Followed in 142 cases)
              </div>
            </div>
          ) : (
            <div className="pt-3 text-[10px] text-slate-400 text-center">
              Click the highlighted citation on the left to inspect precedent links.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/**
 * 04 / SmartTracking Illustrative Preview
 */
export function SmartTrackingPreview() {
  return (
    <div className="rounded-lg bg-[#0d121c] border border-white/10 p-4 font-mono text-xs select-none">
      <div className="flex items-center justify-between pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <Navigation className="w-4 h-4 text-emerald-400" />
          <span className="text-slate-200 font-semibold">smart-tracking // sync-engine</span>
        </div>
        <PreviewBadge />
      </div>

      <div className="pt-3 grid grid-cols-2 gap-3 min-h-[160px]">
        <div className="bg-[#121824] p-2.5 rounded border border-white/5 space-y-2">
          <span className="text-[10px] text-slate-400 block">BROADCAST TELEMETRY</span>
          <div className="space-y-1 text-[11px] text-slate-300">
            <div className="flex justify-between">
              <span className="text-slate-400">Lat / Lon:</span>
              <span className="text-[#00e5ff]">13.0827° N, 77.4883° E</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Throttled Stream:</span>
              <span className="text-emerald-400">Active (5s pulse)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Firebase Latency:</span>
              <span className="text-slate-200">~68 ms</span>
            </div>
          </div>
        </div>

        <div className="bg-[#121824] p-2.5 rounded border border-white/5 space-y-1.5">
          <span className="text-[10px] text-slate-400 block">GROUP COORDINATION</span>
          <div className="space-y-1 text-[10px]">
            <div className="flex items-center justify-between p-1 bg-[#172030] rounded text-slate-200">
              <span>Rendezvous Hub</span>
              <span className="text-emerald-400">Reached</span>
            </div>
            <div className="flex items-center justify-between p-1 bg-[#172030] rounded text-slate-200">
              <span>Member A (Transit)</span>
              <span className="text-amber-400">4 mins away</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
