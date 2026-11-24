import { labExperiments } from '../data/portfolioData'

export function LabSection() {
  return (
    <section id="lab" className="py-24 sm:py-32 border-b border-white/[0.08] bg-[#0c1017]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/[0.08]">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-400">
              <span className="text-[#00e5ff] font-bold">04</span>
              <span className="text-slate-600">/</span>
              <span>CURRENTLY IN THE LAB</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Active Experiments<br />
              <span className="text-slate-400 font-light">&amp; Micro-Prototypes.</span>
            </h2>
          </div>

          <div className="max-w-md font-mono text-xs text-slate-400 leading-relaxed">
            <p>
              Tinkering with ideas outside formal coursework. Easily updated notes on current technical explorations.
            </p>
          </div>
        </div>

        {/* Experiments Grid */}
        <div className="pt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {labExperiments.map((exp) => (
            <div 
              key={exp.id}
              className="p-6 rounded-xl bg-[#101522] border border-white/10 hover:border-[#00e5ff]/30 transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#162030] text-[#00e5ff] border border-[#00e5ff]/20">
                    {exp.tag}
                  </span>
                  <span className="text-[10px] font-mono text-amber-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                    {exp.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white tracking-tight">
                  {exp.title}
                </h3>

                <p className="text-xs text-slate-300 font-light leading-relaxed">
                  {exp.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5">
                <div className="flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <span 
                      key={t}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0b0e14] text-slate-400 border border-white/5"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
