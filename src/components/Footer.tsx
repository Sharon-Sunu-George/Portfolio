import { siteConfig } from '../data/portfolioData'
import { ArrowUp } from 'lucide-react'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="section-container">
      <div className="site-footer-bar">
        <div>
          <span>© 2026 {siteConfig.name}</span>
          <span className="mx-2">—</span>
          <span>Made with curiosity / React + TypeScript</span>
        </div>

        <button
          onClick={scrollToTop}
          className="back-to-top-btn flex items-center gap-1.5"
          type="button"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </div>
    </footer>
  )
}
