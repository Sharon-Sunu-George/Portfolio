import { useState, useEffect } from 'react'
import { siteConfig } from '../data/portfolioData'
import { Sun, Moon } from 'lucide-react'

export function Header() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('sharon_theme') as 'light' | 'dark' | null
      if (saved) return saved
    }
    return 'light'
  })
  const [time, setTime] = useState('')

  useEffect(() => {
    // Synchronize DOM attribute with current theme
    document.documentElement.setAttribute('data-theme', theme)
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme])

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: siteConfig.timezone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
      setTime(formatter.format(now))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    localStorage.setItem('sharon_theme', next)
  }

  return (
    <header className="site-header">
      <div className="section-container flex items-center justify-between w-full">
        {/* Brand Mark */}
        <a href="#top" className="brand" aria-label="Sharon Sunu George Homepage">
          <div className="brand-mark">S</div>
          <span>SSG<span className="brand-dot">/</span></span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex desktop-nav" aria-label="Main Navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#toolkit">Toolkit</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        {/* Header Right Actions */}
        <div className="header-meta">
          <div className="hidden sm:flex time-capsule" aria-label="Local Time">
            <span className="pulse-dot" />
            <span>Bengaluru</span>
            <span className="font-semibold text-[var(--ink)]">{time || '9:41 AM'}</span>
          </div>

          <button
            onClick={toggleTheme}
            className="theme-switch-pill"
            type="button"
            aria-label={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5 text-[var(--ink)]" />
                <span>Night</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>Linen</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
