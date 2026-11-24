import { skillTiers } from '../data/portfolioData'
import { CheckCircle2, Clock, Sparkles } from 'lucide-react'

export function SkillsSection() {
  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'Proficient':
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />
      case 'Familiar & In Practice':
        return <Clock className="w-4 h-4 text-[#00e5ff]" />
      case 'Currently Exploring':
        return <Sparkles className="w-4 h-4 text-amber-400" />
      default:
        return null
    }
  }

  return (
    <section id="toolkit" className="py-24 sm:py-32 border-b border-white/[0.08] bg-[#0c1017]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/[0.08]">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-400">
              <span className="text-[#00e5ff] font-bold">02</span>
              <span className="text-slate-600">/</span>
              <span>TECHNICAL TOOLKIT</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Honest Competencies<br />
              <span className="text-slate-400 font-light">&amp; Active Tooling.</span>
            </h2>
          </div>

          <div className="max-w-md font-mono text-xs text-slate-400 leading-relaxed">
            <p>
              Categorized transparently by hands-on proficiency, active project usage, and current technical study. 
              No inflated claims.
            </p>
          </div>
        </div>

        {/* Tiers Grid */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillTiers.map((tier) => (
            <div 
              key={tier.tier}
              className="p-6 rounded-xl bg-[#101622] border border-white/10 flex flex-col justify-between space-y-6 hover:border-white/20 transition-colors"
            >
              <div className="space-y-4">
                
                {/* Tier Header */}
                <div className="pb-4 border-b border-white/5 space-y-2">
                  <div className="flex items-center gap-2">
                    {getTierIcon(tier.tier)}
                    <h3 className="font-mono text-sm font-bold uppercase tracking-wider text-white">
                      {tier.tier}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                {/* Skills List */}
                <div className="space-y-3">
                  {tier.skills.map((skill) => (
                    <div 
                      key={skill.name}
                      className="p-3 rounded-lg bg-[#0c1017] border border-white/5 hover:border-[#00e5ff]/30 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-slate-200">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono uppercase text-slate-400 px-1.5 py-0.5 rounded bg-[#131924]">
                          {skill.category}
                        </span>
                      </div>
                      {skill.notes && (
                        <p className="text-[11px] text-slate-400 pt-1 leading-snug">
                          {skill.notes}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

              </div>

              <div className="pt-4 border-t border-white/5 text-[11px] font-mono text-slate-400 flex items-center justify-between">
                <span>{tier.skills.length} core tools</span>
                <span className="text-[#00e5ff]">Verified in code</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
