
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  ArrowUpRight,
  Sparkles,
  Mail,
  TrendingUp,
  MoveUpRight,
  Compass,
  PlusCircle,
  Trophy,
  Users,
  ShieldCheck,
} from 'lucide-react'
import { GitBranch } from 'lucide-react'

const platformLinks = [
  { label: 'Explore forecasts', href: '/explore', icon: Compass },
  { label: 'Create a forecast', href: '/create', icon: PlusCircle },
  { label: 'Leaderboard', href: '/leaderboard', icon: Trophy },
]

const communityLinks = [
  { label: 'For creators', href: '/#for-creators', icon: Users },
  { label: 'Reputation', href: '/#reputation', icon: ShieldCheck },
]

function Footer() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleSectionNavigation = (href: string) => {
    const sectionId = href.replace('/#', '')

    if (location.pathname === '/') {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
      return
    }

    navigate('/')

    window.setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }, 300)
  }

  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg)]">
      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-[var(--accent)] opacity-[0.04] blur-[100px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[var(--accent)] opacity-[0.04] blur-[100px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Main footer content */}
        <div className="grid gap-12 py-14 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_0.9fr_0.9fr_1fr] lg:gap-12">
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
              forecasts build your reputation.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3.5 py-2 text-xs font-medium text-[var(--accent)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              Built on the Arc ecosystem
              <ArrowUpRight size={13} />
            </div>
          </div>

          {/* Platform navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-h)]">
              Platform
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {platformLinks.map((link) => {
                const Icon = link.icon

                return (
                  <Link
                    key={link.label}
                    to={link.href}
                    className="group flex w-fit items-center gap-3 text-sm text-[var(--text)] transition hover:text-[var(--accent)]"
                  >
                    <Icon
                      size={15}
                      className="text-[var(--text)] transition group-hover:text-[var(--accent)]"
                    />
                    {link.label}
                    <MoveUpRight
                      size={13}
                      className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Community navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-h)]">
              Community
            </h3>

            <div className="mt-6 flex flex-col gap-4">
              {communityLinks.map((link) => {
                const Icon = link.icon

                return (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleSectionNavigation(link.href)}
                    className="group flex w-fit items-center gap-3 text-left text-sm text-[var(--text)] transition hover:text-[var(--accent)]"
                  >
                    <Icon
                      size={15}
                      className="text-[var(--text)] transition group-hover:text-[var(--accent)]"
                    />
                    {link.label}
                    <MoveUpRight
                      size={13}
                      className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                    />
                  </button>
                )
              })}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--text-h)]">
              Stay connected
            </h3>

            <p className="mt-6 max-w-xs text-sm leading-6 text-[var(--text)]">
              Follow PredictAM and stay up to date with what's happening
              across the community.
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

              <a
                href="https://github.com/ArcProjectProtocol/PredictAM"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex w-fit items-center gap-3 text-sm text-[var(--text)] transition hover:text-[var(--accent)]"
                aria-label="View PredictAM on GitHub"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] transition group-hover:border-[var(--accent-border)] group-hover:bg-[var(--accent-bg)]">
                <GitBranch size={18} />
                </span>
                GitHub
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
            <span>
              Forecast thoughtfully. Build a reputation that lasts.
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
