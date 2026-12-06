
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Clock3,
  Users,
  Bookmark,
  Share2,
  TrendingUp,
  Sparkles,
  ExternalLink,
} from 'lucide-react'

export default function FeaturedForecast() {
  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]">
      {/* Featured header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-[var(--accent)]" />
          <span className="text-sm font-bold text-[var(--text-h)]">
            Featured Forecast
          </span>
          <span className="rounded-full border border-[var(--accent)]/20 bg-[var(--accent)]/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--accent)]">
            Editor's pick
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Bookmark forecast"
            className="rounded-lg border border-[var(--border)] p-2 text-[var(--text)] transition hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]"
          >
            <Bookmark size={16} />
          </button>

          <button
            type="button"
            aria-label="Share forecast"
            className="rounded-lg border border-[var(--border)] p-2 text-[var(--text)] transition hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]"
          >
            <Share2 size={16} />
          </button>
        </div>
      </div>

      {/* Forecast content */}
      <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="min-w-0">
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[var(--social-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--text)]">
              AI & Technology
            </span>

            <span className="flex items-center gap-1.5 text-xs text-[var(--text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              Trending forecast
            </span>
          </div>

          <h2 className="max-w-2xl text-2xl font-bold leading-tight tracking-tight text-[var(--text-h)] sm:text-3xl">
            Will AI agents become mainstream in everyday business by 2027?
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--text)]">
            A look at whether autonomous AI agents will become a standard
            part of everyday business operations, from customer service to
            workflow automation.
          </p>

          {/* Forecast statistics */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:max-w-md">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
              <span className="text-xs text-[var(--text)]">YES sentiment</span>
              <div className="mt-1 text-2xl font-bold text-[#00D6A0]">
                68%
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
              <span className="text-xs text-[var(--text)]">NO sentiment</span>
              <div className="mt-1 text-2xl font-bold text-[#EF4444]">
                32%
              </div>
            </div>
          </div>

          {/* Sentiment bar */}
          <div className="mt-4">
            <div className="mb-2 flex h-2 overflow-hidden rounded-full bg-[var(--social-bg)]">
              <div className="h-full bg-[#00D6A0]" style={{ width: '68%' }} />
              <div className="h-full bg-[#EF4444]" style={{ width: '32%' }} />
            </div>

            <div className="flex justify-between text-[11px] text-[var(--text)]">
              <span>68% leaning YES</span>
              <span>32% leaning NO</span>
            </div>
          </div>

          {/* Forecast metadata */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-[var(--text)]">
            <span className="flex items-center gap-1.5">
              <Users size={14} />
              2,481 participants
            </span>

            <span className="flex items-center gap-1.5">
              <Clock3 size={14} />
              Resolves December 31, 2027
            </span>

            <span className="flex items-center gap-1.5">
              <TrendingUp size={14} />
              High engagement
            </span>
          </div>

          <Link
            to="/explore/forecast/1"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-bold text-[#06130E] transition hover:brightness-110"
          >
            View forecast analysis
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Chart panel */}
        <div className="flex min-w-0 flex-col rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-h)]">
              Sentiment trend
            </span>
            <ExternalLink size={14} className="text-[var(--text)]" />
          </div>

          <div className="mt-5 flex items-end justify-between">
            <div>
              <div className="text-3xl font-bold text-[#00D6A0]">68%</div>
              <div className="mt-1 text-[11px] text-[var(--text)]">
                Current YES sentiment
              </div>
            </div>
            <span className="mb-1 rounded-md bg-[var(--accent)]/10 px-2 py-1 text-[10px] font-bold text-[var(--accent)]">
              +6.4%
            </span>
          </div>

          <div className="mt-5 h-28 w-full">
            <svg
              viewBox="0 0 300 110"
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
              role="img"
              aria-label="Illustrative upward sentiment trend"
            >
              <defs>
                <linearGradient id="featuredArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00D6A0" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#00D6A0" stopOpacity="0" />
                </linearGradient>
              </defs>

              <path
                d="M0 85 C20 78 25 88 45 70 S75 76 95 58 S120 65 145 43 S175 55 195 34 S225 43 245 24 S275 30 300 8 L300 110 L0 110 Z"
                fill="url(#featuredArea)"
              />

              <path
                d="M0 85 C20 78 25 88 45 70 S75 76 95 58 S120 65 145 43 S175 55 195 34 S225 43 245 24 S275 30 300 8"
                fill="none"
                stroke="#00D6A0"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <circle cx="300" cy="8" r="4" fill="#00D6A0" />
            </svg>
          </div>

          <div className="mt-3 flex justify-between border-t border-[var(--border)] pt-3 text-[10px] text-[var(--text)]">
            <span>7 days ago</span>
            <span>Today</span>
          </div>

          <div className="mt-auto pt-5">
            <div className="rounded-lg bg-[var(--social-bg)] p-3">
              <p className="text-[11px] leading-5 text-[var(--text)]">
                Forecast sentiment represents participant opinions, not a
                guaranteed outcome.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
