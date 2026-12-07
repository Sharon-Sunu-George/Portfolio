import { useEffect, useState } from 'react'
import { siteProfile } from '../data/siteData'
import { TopHeader } from '../components/dennis/TopHeader'
import { MagneticButton } from '../components/dennis/MagneticButton'

interface ContactPageProps {
  onNavigate: (path: string, label?: string) => void
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [organization, setOrganization] = useState('')
  const [services, setServices] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateClock = () => {
      setTime(
        new Intl.DateTimeFormat('en-US', {
          timeZone: siteProfile.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
      )
    }
    updateClock()
    const timer = setInterval(updateClock, 10000)
    return () => clearInterval(timer)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nOrganization: ${organization}\nServices: ${services}\n\nMessage:\n${message}`
    )
    window.location.href = `mailto:${siteProfile.email}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[var(--color-dark)] text-white flex flex-col justify-between">
      <TopHeader theme="dark" onNavigate={onNavigate} />

      <main className="max-w-[1280px] w-full mx-auto px-6 sm:px-12 lg:px-16 pt-20 sm:pt-28 pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 sm:pb-24">
          <h1 className="text-5xl sm:text-7xl lg:text-[88px] font-normal tracking-[-0.03em] leading-[1.03] max-w-3xl">
            Let’s start a project together
          </h1>
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[var(--color-gray)] text-white flex items-center justify-center text-2xl sm:text-3xl font-medium shrink-0">
            S
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
          {/* Numbered 01-05 Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-8">
            {[
              {
                num: '01',
                label: "What's your name?",
                placeholder: 'Sharon Sunu George *',
                value: name,
                onChange: setName,
                required: true,
                type: 'text',
              },
              {
                num: '02',
                label: "What's your email?",
                placeholder: 'hello@domain.com *',
                value: email,
                onChange: setEmail,
                required: true,
                type: 'email',
              },
              {
                num: '03',
                label: "What's the name of your organization?",
                placeholder: 'Company or Team',
                value: organization,
                onChange: setOrganization,
                required: false,
                type: 'text',
              },
              {
                num: '04',
                label: 'What services are you looking for?',
                placeholder: 'Web Engineering, AI Systems, UI Design...',
                value: services,
                onChange: setServices,
                required: false,
                type: 'text',
              },
            ].map((field) => (
              <div
                key={field.num}
                className="py-8 border-t border-[var(--color-border-light)] flex items-start gap-6 sm:gap-10"
              >
                <span className="text-xs text-white/35 pt-1.5">{field.num}</span>
                <div className="flex-1 space-y-3">
                  <label className="block text-lg sm:text-xl font-normal text-white">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    required={field.required}
                    value={field.value}
                    onChange={(e) => field.onChange(e.target.value)}
                    placeholder={field.placeholder}
                    className="w-full bg-transparent text-base sm:text-lg text-white placeholder:text-white/30 focus:outline-none"
                  />
                </div>
              </div>
            ))}

            <div className="py-8 border-t border-b border-[var(--color-border-light)] flex items-start gap-6 sm:gap-10">
              <span className="text-xs text-white/35 pt-1.5">05</span>
              <div className="flex-1 space-y-3">
                <label className="block text-lg sm:text-xl font-normal text-white">
                  Your message
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hello Sharon, can you help me with ... *"
                  className="w-full bg-transparent text-base sm:text-lg text-white placeholder:text-white/30 focus:outline-none resize-none"
                />
              </div>
            </div>

            <div className="mt-12 flex items-center justify-end gap-6">
              {submitted && (
                <span className="text-sm text-[#24C958]">
                  Opening your email client...
                </span>
              )}
              <MagneticButton
                type="submit"
                strength={0.42}
                fillClass="fill-blue-dark"
                className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[var(--color-blue)] text-white flex items-center justify-center text-sm sm:text-base font-normal shadow-2xl"
              >
                <span>Send it!</span>
              </MagneticButton>
            </div>
          </form>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-12 text-sm">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.12em] text-white/40 block">
                Contact Details
              </span>
              <a
                href={`mailto:${siteProfile.email}`}
                className="block text-base hover:text-[var(--color-blue)] transition-colors"
              >
                {siteProfile.email}
              </a>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-[0.12em] text-white/40 block">
                Details
              </span>
              <p className="text-base text-white/85">{siteProfile.fullName}</p>
              <p className="text-white/65">{siteProfile.degree}</p>
              <p className="text-white/65">{siteProfile.institution}</p>
              <p className="text-white/65">Location: {siteProfile.locationPlace}</p>
            </div>

            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.12em] text-white/40 block">
                Socials
              </span>
              <div className="flex flex-col gap-2.5 text-base">
                <a
                  href={siteProfile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--color-blue)] transition-colors"
                >
                  GitHub
                </a>
                <a
                  href={siteProfile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--color-blue)] transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Bottom Metadata Bar */}
      <footer className="max-w-[1440px] w-full mx-auto px-6 sm:px-10 lg:px-14 py-6 border-t border-[var(--color-border-light)] flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6">
        <div className="flex flex-wrap gap-10">
          <div>
            <span className="text-[11px] uppercase tracking-[0.12em] text-white/45 block">
              Version
            </span>
            <span className="text-sm text-white">2026 © Edition</span>
          </div>
          <div>
            <span className="text-[11px] uppercase tracking-[0.12em] text-white/45 block">
              Local Time
            </span>
            <span className="text-sm text-white">
              {time || 'IST'} {siteProfile.timezoneLabel}
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
