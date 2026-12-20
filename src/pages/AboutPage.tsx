import { siteProfile } from '../data/siteData'
import { TopHeader } from '../components/dennis/TopHeader'
import { SiteFooter } from '../components/dennis/SiteFooter'
import { TopographicCanvas } from '../components/dennis/TopographicCanvas'

interface AboutPageProps {
  onNavigate: (path: string, label?: string) => void
  reducedMotion: boolean
}

export function AboutPage({ onNavigate, reducedMotion }: AboutPageProps) {
  return (
    <div className="min-h-screen bg-white text-[var(--color-dark)]">
      <TopHeader theme="light" onNavigate={onNavigate} />

      <main className="max-w-[1360px] mx-auto px-6 sm:px-12 lg:px-20 pt-20 sm:pt-28 pb-24 sm:pb-32 space-y-24 sm:space-y-32">
        {/* Headline + Rotating Globe Divider */}
        <section className="space-y-14">
          <h1 className="text-4xl sm:text-6xl lg:text-[86px] font-normal tracking-[-0.03em] leading-[1.06] max-w-4xl">
            {siteProfile.aboutHeadline}
          </h1>

          <div className="relative flex items-center">
            <div className="w-full h-px bg-[var(--color-border)]" />
            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-[var(--color-blue)] text-white flex items-center justify-center shrink-0 -ml-24 sm:-ml-32 mr-6 sm:mr-16 shadow-xl">
              <svg
                viewBox="0 0 36 36"
                className="w-10 h-10 sm:w-12 sm:h-12 stroke-white fill-none animate-globe"
                strokeWidth="1.25"
                aria-hidden="true"
              >
                <circle cx="18" cy="18" r="15" />
                <ellipse cx="18" cy="18" rx="7" ry="15" />
                <line x1="3" y1="18" x2="33" y2="18" />
                <path d="M5.5 11.5h25M5.5 24.5h25" />
              </svg>
            </div>
          </div>
        </section>

        {/* Bio + Portrait Frame */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-6 text-base sm:text-lg leading-relaxed text-[var(--color-dark)]/85">
            {siteProfile.aboutBio.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            <p className="text-sm text-[var(--color-dark)]/55 pt-2">
              {siteProfile.degree} · {siteProfile.institution}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-[4/4.3] w-full bg-[var(--color-dark)] overflow-hidden">
              <TopographicCanvas variant="about" reducedMotion={reducedMotion} />
            </div>
          </div>
        </section>

        {/* 3-Column Capabilities */}
        <section className="space-y-12 sm:space-y-16">
          <h2 className="text-3xl sm:text-5xl font-normal tracking-[-0.02em]">
            I can help you with ...
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12">
            {siteProfile.capabilities.map((cap) => (
              <div key={cap.index} className="space-y-6">
                <span className="text-xs text-[var(--color-dark)]/40 block border-b border-[var(--color-border)] pb-4">
                  {cap.index}
                </span>
                <h3 className="text-2xl font-normal tracking-tight">{cap.title}</h3>
                <p className="text-sm sm:text-base text-[var(--color-dark)]/75 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter onNavigate={onNavigate} reducedMotion={reducedMotion} />
    </div>
  )
}
