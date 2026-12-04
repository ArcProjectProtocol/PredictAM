
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Mail,
  TrendingUp,
  MoveUpRight,
} from 'lucide-react'

const footerLinks = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Explore forecasts', href: '/explore' },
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
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg)]">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-[var(--accent)] opacity-[0.04] blur-[100px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[var(--accent)] opacity-[0.04] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">

        {/* Top call to action */}
        <div className="border-b border-[var(--border)] py-14 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between gap-7 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3 py-1.5 text-xs font-medium text-[var(--accent)]">
                <Sparkles size={13} />
                Your perspective matters
              </div>

              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[var(--text-h)] sm:text-4xl lg:text-5xl">
                The future is
                <span className="block text-[var(--accent)]">
                  yours to forecast.
                </span>
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--text)]">
                Explore what comes next, share your predictions, and build a
                reputation through the power of your insights.
              </p>
            </div>

            <Link
              to="/explore"
              className="group inline-flex w-fit shrink-0 items-center gap-3 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1 hover:opacity-90"
            >
              Explore forecasts
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </div>

        {/* Main footer content */}
        <div className="grid gap-12 py-12 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-16">

          {/* Brand */}
          <div className="max-w-sm">
            <Link to="/" className="group inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-bg)] transition group-hover:rotate-6">
                <Sparkles size={21} className="text-[var(--accent)]" />
              </span>

              <span className="text-xl font-bold tracking-tight text-[var(--text-h)]">
                PredictAM
              </span>
            </Link>

            <p className="mt-5 text-sm leading-7 text-[var(--text)]">
              A creator-driven forecasting and reputation ecosystem.
              Explore possibilities, challenge perspectives, and let your
              predictions speak for themselves.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3.5 py-2 text-xs font-medium text-[var(--accent)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              Built with the Arc ecosystem
              <ArrowUpRight size={13} />
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-h)]">
              Platform
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {footerLinks.map((link) =>
                link.href.startsWith('/#') ? (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleSectionNavigation(link.href)}
                    className="group flex w-fit items-center gap-2 text-left text-sm text-[var(--text)] transition hover:text-[var(--accent)]"
                  >
                    {link.label}
                    <MoveUpRight
                      size={13}
                      className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </button>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="group flex w-fit items-center gap-2 text-sm text-[var(--text)] transition hover:text-[var(--accent)]"
                  >
                    {link.label}
                    <MoveUpRight
                      size={13}
                      className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                ),
              )}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-h)]">
              Connect with us
            </h3>

            <p className="mt-6 max-w-xs text-sm leading-6 text-[var(--text)]">
              Stay connected and follow the latest updates from PredictAM.
            </p>

            <div className="mt-5 flex flex-col gap-4">
              <a
                href="https://x.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-3 text-sm text-[var(--text)] transition hover:text-[var(--accent)]"
                aria-label="Follow PredictAM on X"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] transition group-hover:border-[var(--accent-border)] group-hover:bg-[var(--accent-bg)]">
                  <span className="text-base font-semibold">𝕏</span>
                </span>
                Follow us on X
                <ArrowUpRight size={14} />
              </a>

              <a
                href="mailto:hello@yourdomain.com"
                className="group inline-flex w-fit items-center gap-3 text-sm text-[var(--text)] transition hover:text-[var(--accent)]"
                aria-label="Email PredictAM"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] transition group-hover:border-[var(--accent-border)] group-hover:bg-[var(--accent-bg)]">
                  <Mail size={16} />
                </span>
                Get in touch
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-[var(--border)] py-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--text)]">
            © {new Date().getFullYear()} PredictAM. All rights reserved.
          </p>

          <div className="flex items-center gap-2 text-xs text-[var(--text)]">
            <TrendingUp size={14} className="text-[var(--accent)]" />
            <span>Forecast thoughtfully. Build a reputation that lasts.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
