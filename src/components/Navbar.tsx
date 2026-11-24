import { useState, useEffect } from 'react'
import { siteConfig } from '../data/portfolioData'
import { Copy, Check, Menu, X, ArrowUpRight } from 'lucide-react'

export function Navbar() {
  const [copied, setCopied] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [time, setTime] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: siteConfig.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      })
      setTime(formatter.format(now))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const copyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const navLinks = [
    { label: 'Projects', href: '#projects' },
    { label: 'Focus', href: '#focus' },
    { label: 'Toolkit', href: '#toolkit' },
    { label: 'Education', href: '#education' },
    { label: 'Lab', href: '#lab' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#0b0e14]/85 border-b border-white/[0.08] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Monogram */}
        <a 
          href="#top" 
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff] rounded px-1"
        >
          <div className="w-8 h-8 rounded bg-[#151d2a] border border-white/10 flex items-center justify-center font-mono text-xs font-semibold text-[#00e5ff] group-hover:border-[#00e5ff]/50 transition-colors">
            SSG
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-xs tracking-wider text-slate-200 uppercase font-semibold">
              {siteConfig.name}
            </span>
            <span className="text-[10px] text-slate-400 font-mono">
              ISE / Portfolio 2026
            </span>
          </div>
        </a>

        {/* Live Telemetry / Bengaluru Time (Desktop) */}
        <div className="hidden lg:flex items-center gap-4 px-3 py-1.5 rounded-full bg-[#101520] border border-white/[0.08] text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00e5ff] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00e5ff]"></span>
            </span>
            <span className="text-slate-300">Bengaluru, IN:</span>
            <span className="text-[#00e5ff] font-medium min-w-[75px]">{time || '12:00:00 PM'}</span>
          </div>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400 truncate max-w-[210px]">{siteConfig.status}</span>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs uppercase tracking-wider font-mono text-slate-300" aria-label="Desktop Navigation">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-[#00e5ff] transition-colors focus:outline-none focus-visible:text-[#00e5ff]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Action Pills */}
        <div className="hidden sm:flex items-center gap-2.5">
          <button
            onClick={copyEmail}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono rounded bg-[#151c27] hover:bg-[#1a2332] border border-white/10 text-slate-200 hover:border-[#00e5ff]/40 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
            title="Copy email address"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>Copy Email</span>
              </>
            )}
          </button>
          
          <a
            href="#contact"
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-mono font-medium rounded bg-[#00e5ff] hover:bg-[#38bdf8] text-[#0b0e14] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#00e5ff]"
          >
            <span>Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded bg-[#151d2a] border border-white/10 text-slate-300 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00e5ff]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-white/10 bg-[#0c1017] px-4 pt-3 pb-6 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 py-2 border-b border-white/5">
            <span className="flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 rounded-full bg-[#00e5ff]" />
              Bengaluru (IST)
            </span>
            <span className="text-[#00e5ff]">{time}</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-mono uppercase">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded bg-[#131924] border border-white/5 text-slate-200 hover:text-[#00e5ff] hover:border-[#00e5ff]/30 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <button
              onClick={copyEmail}
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-mono rounded bg-[#151c27] border border-white/10 text-slate-200"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
              {copied ? 'Copied Email to Clipboard' : 'Copy Email Address'}
            </button>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2 text-xs font-mono font-medium rounded bg-[#00e5ff] text-[#0b0e14]"
            >
              Reach Out Directly
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
