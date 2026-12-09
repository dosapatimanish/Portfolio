import { useState } from 'react'
import { ArrowUpRight } from '@/components/ui/ArrowUpRight'
import { ResumeLink } from '@/components/ui/ResumeLink'
import { site } from '@/data/site'

const currentYear = new Date().getFullYear()

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    await navigator.clipboard.writeText(site.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="contact" className="contact-section">
      <div className="frame">
        <span className="section-index" data-reveal>
          06 / Contact
        </span>
        <div className="contact-title" data-reveal>
          <p>Have a system to build or scale?</p>
          <h2>
            Let’s talk<span className="accent-dot">.</span>
          </h2>
        </div>
        <div className="contact-resume" data-reveal>
          <ResumeLink />
        </div>
        <div className="contact-row" data-reveal>
          <button type="button" className="email-button" onClick={copyEmail}>
            <span>{copied ? 'Copied to clipboard' : site.email}</span>
            <span className="copy-label">{copied ? 'Done' : 'Copy email'}</span>
          </button>
          <div className="socials" aria-label="Social links">
            {site.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                {social.label} <ArrowUpRight />
              </a>
            ))}
          </div>
        </div>
        <footer>
          <span>
            © {currentYear} {site.name}
          </span>
          <span>Status: all systems operational</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </section>
  )
}
