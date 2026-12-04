
import { Link, useNavigate } from 'react-router-dom'
import { ArrowUpRight, Sparkles, Mail } from 'lucide-react'

const footerLinks = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Explore', href: '/explore' },
  { label: 'For creators', href: '/#for-creators' },
  { label: 'Reputation', href: '/#reputation' },
]

function Footer() {
  const navigate = useNavigate()

  const handleSectionNavigation = (href: string) => {
    if (href.startsWith('/#')) {
      const sectionId = href.replace('/#', '')
      navigate(href)

      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }, 150)
    }
  }

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 border-b border-[var(--border)] pb-10 md:grid-cols-[1.5fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-bg)]">
                <Sparkles size={18} className="text-[var(--accent)]" />
              </span>

              <span className="text-base font-semibold text-[var(--text-h)]">
                PredictAM
              </span>
            </Link>

            <p className="mt-4 text-sm leading-7 text-[var(--text)]">
              A creator-driven forecasting and reputation ecosystem.
              Explore the future, share your insight, and build a track record
              that speaks for itself.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3 py-1.5 text-xs text-[var(--accent)]">
              Built with the Arc ecosystem
              <ArrowUpRight size={13} />
            </div>
          </div>

          {/* Navigation and social links */}
          <div className="md:justify-self-end">
            <h3 className="text-sm font-semibold text-[var(--text-h)]">
              Explore PredictAM
            </h3>

            <div className="mt-4 flex flex-col gap-3">
              {footerLinks.map((link) =>
                link.href.startsWith('/#') ? (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleSectionNavigation(link.href)}
                    className="w-fit cursor-pointer text-left text-sm text-[var(--text)] transition hover:text-[var(--accent)]"
                  >
                    {link.label}
                  </button>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="w-fit text-sm text-[var(--text)] transition hover:text-[var(--accent)]"
                  >
                    {link.label}
                  </Link>
                ),
              )}
            </div>
            
          </div>
          {/* Connect with us */}
            <div className="mt-6 border-t border-[var(--border)] pt-5">
              <h3 className="text-sm font-semibold text-[var(--text-h)]">
                Connect with us
              </h3>

              <div className="mt-4 flex flex-col gap-3">
                <a
                  href="https://x.com/yourusername"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 text-sm text-[var(--text)] transition hover:text-[var(--accent)]"
                  aria-label="Follow PredictAM on X"
                >
                  <span className="font-semibold">𝕏</span>
                  Twitter
                  <ArrowUpRight size={13} />
                </a>

                <a
                  href="mailto:hello@yourdomain.com"
                  className="inline-flex w-fit items-center gap-2 text-sm text-[var(--text)] transition hover:text-[var(--accent)]"
                  aria-label="Email PredictAM"
                >
                  <Mail size={14} />
                  Email
                </a>
              </div>
            </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col justify-between gap-3 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--text)]">
            © {new Date().getFullYear()} PredictAM. All rights reserved.
          </p>

          <p className="text-xs text-[var(--text)]">
            Forecast thoughtfully. Build a reputation that lasts.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
