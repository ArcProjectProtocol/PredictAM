
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  Users,
  Sparkles,
} from 'lucide-react'

const featuredForecasts = [
  {
    id: 1,
    category: 'AI & Technology',
    question: 'Will AI agents become mainstream in everyday business by 2027?',
    sentiment: 68,
    participants: '2,481',
    deadline: 'Dec 31, 2027',
  },
  {
    id: 2,
    category: 'Crypto & Finance',
    question: 'Will Bitcoin reach $150,000 before the end of 2027?',
    sentiment: 64,
    participants: '1,840',
    deadline: 'Dec 31, 2027',
  },
  {
    id: 3,
    category: 'Sports',
    question: 'Will Nigeria reach the AFCON 2027 final?',
    sentiment: 72,
    participants: '1,205',
    deadline: 'Aug 2027',
  },
  {
    id: 4,
    category: 'Science',
    question: 'Will humans return to the Moon before 2030?',
    sentiment: 81,
    participants: '956',
    deadline: 'Dec 31, 2029',
  },
]

export default function FeaturedForecastSlider() {
  const [activeIndex, setActiveIndex] = useState(0)

  const activeForecast = featuredForecasts[activeIndex]

  const goToPrevious = () => {
    setActiveIndex((current) =>
      current === 0 ? featuredForecasts.length - 1 : current - 1,
    )
  }

  const goToNext = () => {
    setActiveIndex((current) =>
      current === featuredForecasts.length - 1 ? 0 : current + 1,
    )
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]">

      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-3.5 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <Sparkles size={16} className="shrink-0 text-[var(--accent)]" />

          <div>
            <h3 className="text-sm font-bold text-[var(--text-h)]">
              More Featured Forecasts
            </h3>
            <p className="mt-0.5 text-[10px] text-[var(--text)]">
              Discover forecasts worth following
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="mr-1 text-[10px] font-medium tabular-nums text-[var(--text)]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(featuredForecasts.length).padStart(2, '0')}
          </span>

          <button
            type="button"
            onClick={goToPrevious}
            aria-label="Previous featured forecast"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text)] transition hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]"
          >
            <ArrowLeft size={14} />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label="Next featured forecast"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text)] transition hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]"
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* Forecast */}
      <div className="grid grid-cols-1 gap-4 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_180px] sm:items-center sm:px-5">

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-[var(--social-bg)] px-2 py-1 text-[10px] font-semibold text-[var(--text)]">
              {activeForecast.category}
            </span>

            <span className="flex items-center gap-1 text-[10px] font-medium text-[var(--accent)]">
              <Sparkles size={11} />
              Featured
            </span>
          </div>

          <Link
            to={`/explore/forecast/${activeForecast.id}`}
            className="mt-2.5 block text-sm font-bold leading-6 text-[var(--text-h)] transition hover:text-[var(--accent)] sm:text-base"
          >
            {activeForecast.question}
          </Link>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] text-[var(--text)]">
            <span className="flex items-center gap-1.5">
              <Users size={13} />
              {activeForecast.participants} participants
            </span>

            <span className="flex items-center gap-1.5">
              <Clock3 size={13} />
              {activeForecast.deadline}
            </span>
          </div>
        </div>

        {/* Sentiment */}
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-medium text-[var(--text)]">
              YES sentiment
            </span>

            <span className="text-lg font-bold tabular-nums text-[#00A87D]">
              {activeForecast.sentiment}%
            </span>
          </div>

          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--social-bg)]">
            <div
              className="h-full rounded-full bg-[#00A87D] transition-all duration-300"
              style={{ width: `${activeForecast.sentiment}%` }}
            />
          </div>

          <Link
            to={`/explore/forecast/${activeForecast.id}`}
            className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-2.5 text-[10px] font-semibold text-[var(--accent)] transition hover:opacity-75"
          >
            View forecast
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>

      {/* Slider indicators */}
      <div className="flex items-center justify-between border-t border-[var(--border)] px-4 py-3 sm:px-5">
        <span className="text-[10px] text-[var(--text)]">
          {activeIndex + 1} of {featuredForecasts.length} forecasts
        </span>

        <div className="flex items-center gap-1.5">
          {featuredForecasts.map((forecast, index) => (
            <button
              key={forecast.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`Show featured forecast ${index + 1}`}
              aria-current={activeIndex === index ? 'true' : undefined}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === index
                  ? 'w-6 bg-[var(--accent)]'
                  : 'w-1.5 bg-[var(--border)] hover:bg-[var(--text)]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
