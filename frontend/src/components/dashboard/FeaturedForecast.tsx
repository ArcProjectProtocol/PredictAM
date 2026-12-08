
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Clock3,
  Users,
  Bookmark,
  Share2,
  TrendingUp,
  Sparkles,
  Check,
  Copy,
} from 'lucide-react'

const YES_COLOR = '#00A87D'
const NO_COLOR = '#EF4444'

export default function FeaturedForecast() {
  const [saved, setSaved] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleShare = async () => {
    const url = `${window.location.origin}/explore/forecast/1`

    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Will AI agents become mainstream in everyday business by 2027?',
          url,
        })
      } else {
        await navigator.clipboard.writeText(url)
        setCopied(true)
        window.setTimeout(() => setCopied(false), 2000)
      }
    } catch {
      // Ignore cancelled share actions.
    }
  }

  return (
    <section className="min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#052449]/[0.07]">
            <Sparkles size={16} className="text-[#052449]" />
          </div>

          <div>
            <p className="text-sm font-bold text-[var(--text-h)]">
              Featured forecast
            </p>
            <p className="text-[10px] text-[var(--text)]">
              Selected for the community
            </p>
          </div>

          <span className="ml-1 hidden rounded-full bg-[#052449]/[0.06] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#052449] sm:inline-flex">
            Editor's pick
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSaved((previous) => !previous)}
            aria-label={saved ? 'Remove bookmark' : 'Bookmark forecast'}
            aria-pressed={saved}
            className={`rounded-lg border p-2 transition ${
              saved
                ? 'border-[#052449]/20 bg-[#052449]/[0.06] text-[#052449]'
                : 'border-[var(--border)] text-[var(--text)] hover:bg-[var(--social-bg)]'
            }`}
          >
            {saved ? (
              <Check size={16} />
            ) : (
              <Bookmark size={16} />
            )}
          </button>

          <button
            type="button"
            onClick={handleShare}
            aria-label="Share forecast"
            className="rounded-lg border border-[var(--border)] p-2 text-[var(--text)] transition hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]"
          >
            {copied ? <Copy size={16} /> : <Share2 size={16} />}
          </button>
        </div>
      </div>

      {/* Forecast content */}
      <div className="grid grid-cols-1 gap-7 p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_220px]">
        <div className="min-w-0">
          {/* Category */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[var(--social-bg)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text)]">
              AI & Technology
            </span>

            <span className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--text)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#00A87D]" />
              Trending
            </span>
          </div>

          {/* Question */}
          <h2 className="max-w-2xl text-2xl font-bold leading-[1.2] tracking-tight text-[var(--text-h)] sm:text-[30px]">
            Will AI agents become mainstream in everyday business by 2027?
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--text)]">
            A look at whether autonomous AI agents will become a standard
            part of everyday business operations, from customer service to
            workflow automation.
          </p>

          {/* Sentiment */}
          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold text-[var(--text-h)]">
                Community sentiment
              </span>
              <span className="text-[10px] text-[var(--text)]">
                Current forecast
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#00A87D]/20 bg-[#00A87D]/[0.045] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--text)]">
                    YES
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#00A87D]" />
                </div>
                <p className="mt-1.5 text-2xl font-bold tabular-nums text-[#00A87D]">
                  68%
                </p>
              </div>

              <div className="rounded-xl border border-[#EF4444]/20 bg-[#EF4444]/[0.045] p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--text)]">
                    NO
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#EF4444]" />
                </div>
                <p className="mt-1.5 text-2xl font-bold tabular-nums text-[#EF4444]">
                  32%
                </p>
              </div>
            </div>

            <div
              className="mt-3 flex h-2 overflow-hidden rounded-full bg-[var(--social-bg)]"
              role="img"
              aria-label="Community sentiment: 68 percent YES and 32 percent NO"
            >
              <div
                className="h-full rounded-l-full transition-all"
                style={{ width: '68%', backgroundColor: YES_COLOR }}
              />
              <div
                className="h-full rounded-r-full transition-all"
                style={{ width: '32%', backgroundColor: NO_COLOR }}
              />
            </div>
          </div>

          {/* Metadata */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[11px] text-[var(--text)]">
            <span className="flex items-center gap-1.5">
              <Users size={14} />
              2,481 participants
            </span>

            <span className="flex items-center gap-1.5">
              <Clock3 size={14} />
              Resolves Dec 31, 2027
            </span>

            <span className="flex items-center gap-1.5">
              <TrendingUp size={14} />
              High engagement
            </span>
          </div>

          {/* Action */}
          <Link
            to="/explore/forecast/1"
            className="mt-7 inline-flex h-11 items-center gap-2 rounded-xl bg-[#052449] px-5 text-sm font-semibold text-white transition hover:bg-[#082F52]"
          >
            View forecast analysis
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Sentiment chart */}
        <div className="flex min-w-0 flex-col rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-h)]">
              Sentiment trend
            </span>
            <span className="rounded-md bg-[#00A87D]/[0.08] px-2 py-1 text-[10px] font-bold text-[#00A87D]">
              +6.4%
            </span>
          </div>

          <div className="mt-6">
            <p className="text-3xl font-bold tabular-nums text-[#00A87D]">
              68%
            </p>
            <p className="mt-1 text-[10px] text-[var(--text)]">
              Current YES sentiment
            </p>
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
                <linearGradient
                  id="featuredArea"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor={YES_COLOR}
                    stopOpacity="0.22"
                  />
                  <stop
                    offset="100%"
                    stopColor={YES_COLOR}
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>

              <path
                d="M0 85 C20 78 25 88 45 70 S75 76 95 58 S120 65 145 43 S175 55 195 34 S225 43 245 24 S275 30 300 8 L300 110 L0 110 Z"
                fill="url(#featuredArea)"
              />

              <path
                d="M0 85 C20 78 25 88 45 70 S75 76 95 58 S120 65 145 43 S175 55 195 34 S225 43 245 24 S275 30 300 8"
                fill="none"
                stroke={YES_COLOR}
                strokeWidth="3"
                strokeLinecap="round"
              />

              <circle cx="300" cy="8" r="4" fill={YES_COLOR} />
            </svg>
          </div>

          <div className="mt-3 flex justify-between border-t border-[var(--border)] pt-3 text-[10px] text-[var(--text)]">
            <span>7 days ago</span>
            <span>Today</span>
          </div>

          <div className="mt-auto pt-5">
            <div className="rounded-lg bg-[var(--social-bg)] p-3">
              <p className="text-[10px] leading-5 text-[var(--text)]">
                Sentiment reflects participant opinions, not a guaranteed
                outcome.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
