
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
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
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] px-4 py-4 sm:px-5">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-[var(--accent)]" />
          <h3 className="text-sm font-bold text-[var(--text-h)]">
            More Featured Forecasts
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <span className="mr-2 text-xs text-[var(--text)]">
            {activeIndex + 1} / {featuredForecasts.length}
          </span>

          <button
            type="button"
            onClick={goToPrevious}
            aria-label="Previous featured forecast"
            className="rounded-lg border border-[var(--border)] p-2 text-[var(--text)] transition hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]"
          >
            <ArrowLeft size={15} />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label="Next featured forecast"
            className="rounded-lg border border-[var(--border)] p-2 text-[var(--text)] transition hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]"
          >
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:p-5">
        <div className="min-w-0">
          <span className="inline-flex rounded-md bg-[var(--social-bg)] px-2.5 py-1 text-[10px] font-semibold text-[var(--text)]">
            {activeForecast.category}
          </span>

          <Link
            to={`/explore/forecast/${activeForecast.id}`}
            className="mt-3 block max-w-2xl text-base font-bold leading-6 text-[var(--text-h)] transition hover:text-[var(--accent)] sm:text-lg"
          >
            {activeForecast.question}
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[var(--text)]">
            <span className="flex items-center gap-1.5">
              <Users size={14} />
              {activeForecast.participants} participants
            </span>

            <span className="flex items-center gap-1.5">
              <Clock3 size={14} />
              {activeForecast.deadline}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-5 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:min-w-[150px] sm:flex-col sm:items-end">
          <div>
            <span className="text-[10px] text-[var(--text)]">
              YES sentiment
            </span>
            <div className="mt-1 text-2xl font-bold text-[#00D6A0]">
              {activeForecast.sentiment}%
            </div>
          </div>

          <Link
            to={`/explore/forecast/${activeForecast.id}`}
            className="text-xs font-semibold text-[var(--accent)] transition hover:opacity-80"
          >
            View analysis →
          </Link>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2 border-t border-[var(--border)] px-4 py-3">
        {featuredForecasts.map((forecast, index) => (
          <button
            key={forecast.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Show featured forecast ${index + 1}`}
            aria-current={activeIndex === index ? 'true' : undefined}
            className={`h-1.5 rounded-full transition-all ${
              activeIndex === index
                ? 'w-7 bg-[var(--accent)]'
                : 'w-1.5 bg-[var(--border)] hover:bg-[var(--text)]'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
