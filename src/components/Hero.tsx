import { useState } from 'react'
import { siteConfig } from '../data/portfolioData'
import { ArrowDownRight, Mail } from 'lucide-react'

export function Hero() {
  const [activeDeckTab, setActiveDeckTab] = useState<'philosophy' | 'work' | 'curiosity'>('philosophy')

  const deckData = {
    philosophy: {
      tag: '01 // Builder Mindset',
      statement: '“I believe in turning ideas into working software rather than simply accumulating theory. Clean architecture, high usability, and genuine utility.”',
      details: ['Practical Software', 'Working Systems', 'High Usability'],
    },
    work: {
      tag: '02 // Core Explorations',
      statement: '“Building developer tools like RepoDetective, security triage systems with CyberSentinel, and legal discovery readers with CaseLawLibrary.”',
      details: ['Developer Tooling', 'Vulnerability Triage', 'Information UX'],
    },
    curiosity: {
      tag: '03 // Ongoing Learning',
      statement: '“Currently deepening foundations in Data Structures, Relational Modeling, Network protocols, and modern React performance patterns.”',
      details: ['Algorithms', 'Systems & DBs', 'React & TypeScript'],
    },
  }

  const currentDeck = deckData[activeDeckTab]

  return (
    <section className="section-container">
      <div className="hero">
        {/* Left Column: Monumental Editorial Identity */}
        <div>
          <div className="hero-kicker">
            <span className="pulse-dot" />
            <span>PORTFOLIO / 2026 — STUDENT &amp; BUILDER</span>
          </div>

          <h1 className="hero-title">
            Sharon Sunu<br />
            <em>George.</em>
          </h1>

          <p className="hero-role">
            {siteConfig.title}
          </p>

          <p className="hero-intro">
            Exploring <strong>Web Development</strong>, <strong>Artificial Intelligence &amp; ML</strong>, and <strong>Software Engineering</strong> through hands-on building, thoughtful interfaces, and a steady curiosity for how things work.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              <span>View Projects</span>
              <ArrowDownRight className="w-4 h-4 text-[var(--accent)]" />
            </a>
            <a href="#contact" className="button button-ghost">
              <span>Let’s Connect</span>
              <Mail className="w-4 h-4 text-[var(--muted)]" />
            </a>
          </div>
        </div>

        {/* Right Column: Tactile Studio Deck (Inspired by The Reference) */}
        <div className="hero-visual-stage rounded-sm">
          <div className="visual-grid-layer" />

          <div className="ability-card-deck">
            <div className="deck-tabs">
              {(['philosophy', 'work', 'curiosity'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveDeckTab(tab)}
                  className={`deck-tab-btn ${activeDeckTab === tab ? 'active' : ''}`}
                >
                  {tab === 'philosophy' ? 'Mindset' : tab === 'work' ? 'Builds' : 'Curiosity'}
                </button>
              ))}
            </div>

            <div className="deck-body">
              <span className="hero-kicker text-[10px] pb-2 block">
                {currentDeck.tag}
              </span>
              <p className="deck-statement">
                {currentDeck.statement}
              </p>

              <div className="deck-tags">
                {currentDeck.details.map((item) => (
                  <span key={item} className="deck-tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
