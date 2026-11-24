import { education } from '../data/portfolioData'
import { GraduationCap, BookOpen, MapPin, CheckCircle } from 'lucide-react'

export function EducationSection() {
  return (
    <section id="education" className="py-24 sm:py-32 border-b border-white/[0.08] bg-[#0b0e14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/[0.08]">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-slate-400">
              <span className="text-[#00e5ff] font-bold">03</span>
              <span className="text-slate-600">/</span>
              <span>ACADEMIC FOUNDATION</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Information Science<br />
              <span className="text-slate-400 font-light">&amp; Engineering Core.</span>
            </h2>
          </div>

          <div className="max-w-md font-mono text-xs text-slate-400 leading-relaxed">
            <p>
              Grounded in computing fundamentals: systems, networks, data structures, and relational architecture at Acharya Institute of Technology.
            </p>
          </div>
        </div>

        {/* Education Details Card */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Institution Info */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl bg-[#101522] border border-white/10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-[#162030] border border-[#00e5ff]/20 flex items-center justify-center text-[#00e5ff]">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase text-[#00e5ff] font-medium block">
                  {education.degree}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {education.institution}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>{education.location}</span>
              <span className="text-slate-600">•</span>
              <span className="text-emerald-400">{education.status}</span>
            </div>

            <p className="text-sm text-slate-300 font-light leading-relaxed border-t border-white/5 pt-4">
              "{education.philosophy}"
            </p>
          </div>

          {/* Curriculum Focus Areas */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl bg-[#101522] border border-white/10 space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-white/5 font-mono text-xs uppercase tracking-wider text-slate-200">
              <BookOpen className="w-4 h-4 text-[#00e5ff]" />
              <span>Core Engineering Coursework</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {education.coreSubjects.map((subject) => (
                <div 
                  key={subject}
                  className="p-3 rounded-lg bg-[#0c1017] border border-white/5 flex items-center gap-2 text-xs text-slate-300"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-[#00e5ff] shrink-0" />
                  <span>{subject}</span>
                </div>
              ))}
            </div>

            <p className="text-xs font-mono text-slate-400 pt-3">
              Emphasis on writing code that connects textbook theory to functional web tools and data interfaces.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}
