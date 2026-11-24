import { useState } from 'react'
import { siteConfig, socialLinks } from '../data/portfolioData'
import { GithubIcon, LinkedinIcon } from './SocialIcons'
import { Mail, Copy, Check, ArrowUpRight } from 'lucide-react'

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div id="contact" className="contact-section-wrapper">
      <div className="section-container">
        <div className="contact-layout">
          <div>
            <span className="eyebrow text-[var(--accent)] mb-4 block">04 / CONTACT</span>
            <h2>
              Let’s build<br />
              <em>something useful.</em>
            </h2>
            <p className="text-base text-[rgba(255,255,255,0.7)] mt-6 max-w-md font-light leading-relaxed">
              Have an internship opportunity, an interesting problem to solve, or a practical project to discuss? Find me here.
            </p>
          </div>

          <div className="contact-links-grid">
            {/* Copy Email Row */}
            <div className="p-5 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] flex items-center justify-between">
              <div className="flex items-center gap-3 truncate">
                <Mail className="w-5 h-5 text-[var(--accent)] shrink-0" />
                <span className="font-mono text-sm truncate text-[var(--paper)]">{siteConfig.email}</span>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="button button-ghost text-xs py-2 px-3 shrink-0 ml-3 text-[var(--paper)] border-[rgba(255,255,255,0.2)]"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Profile Links */}
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="contact-link-row"
              >
                <div className="flex items-center gap-3">
                  {link.type === 'github' && <GithubIcon className="w-4 h-4" />}
                  {link.type === 'linkedin' && <LinkedinIcon className="w-4 h-4" />}
                  {link.type === 'email' && <Mail className="w-4 h-4" />}
                  <span>{link.name}</span>
                </div>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ))}

            <div className="pt-2 text-xs font-mono text-[rgba(255,255,255,0.5)] flex items-center justify-between">
              <span>Bengaluru, India</span>
              <span className="text-[var(--accent)]">Replies within 24 hours</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
