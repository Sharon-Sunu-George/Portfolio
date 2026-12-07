import { useLocation } from 'react-router-dom'
import { siteProfile } from '../../data/siteData'

interface TopHeaderProps {
  theme?: 'dark' | 'light'
  onNavigate: (path: string, label?: string) => void
}

export function TopHeader({ theme = 'light', onNavigate }: TopHeaderProps) {
  const { pathname } = useLocation()
  const isDark = theme === 'dark'

  const navItems = [
    { label: 'Work', path: '/work' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ]

  return (
    <header
      className={`relative z-20 w-full px-6 sm:px-10 lg:px-14 pt-7 sm:pt-9 flex items-center justify-between ${
        isDark ? 'text-white' : 'text-[var(--color-dark)]'
      }`}
    >
      {/* Brand Link with © spin & surname hover reveal */}
      <button
        type="button"
        onClick={() => onNavigate('/', 'Home')}
        className="group inline-flex items-center gap-1.5 text-[15px] font-medium tracking-tight cursor-pointer focus:outline-none"
      >
        <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:rotate-[360deg]">
          ©
        </span>
        <span className="relative inline-flex items-center overflow-hidden pr-1">
          <span className="transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:-translate-x-full">
            {siteProfile.shortMark}
          </span>
          <span className="absolute left-0 translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] group-hover:translate-x-0 whitespace-nowrap">
            {siteProfile.fullName}
          </span>
        </span>
      </button>

      {/* Desktop Inline Nav */}
      <nav className="hidden md:flex items-center gap-10 text-[15px] font-medium" aria-label="Primary Navigation">
        {navItems.map((item) => {
          const isActive =
            item.path === '/work' ? pathname.startsWith('/work') : pathname === item.path
          return (
            <button
              key={item.path}
              type="button"
              onClick={() => onNavigate(item.path, item.label)}
              className="group relative py-1 cursor-pointer focus:outline-none"
            >
              <span>{item.label}</span>
              <span
                className={`block h-[5px] w-[5px] rounded-full mx-auto mt-1 transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.3,1)] ${
                  isDark ? 'bg-white' : 'bg-[var(--color-dark)]'
                } ${isActive ? 'scale-100' : 'scale-0 group-hover:scale-100'}`}
              />
            </button>
          )
        })}
      </nav>
    </header>
  )
}
