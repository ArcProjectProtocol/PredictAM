
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  SlidersHorizontal,
  Clock3,
  Users,
  Bookmark,
  ArrowUpRight,
  Flame,
} from 'lucide-react'

import {
  forecasts,
  forecastCategories,
} from '../../data/forecasts'

type SortOption = 'Trending' | 'Most Participants' | 'Highest YES' | 'Lowest YES'

export default function DashboardMarketFeed() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('Trending')
  const [savedForecasts, setSavedForecasts] = useState<number[]>([])

  const filteredForecasts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    const result = forecasts.filter((forecast) => {
      const matchesCategory =
        activeCategory === 'All' ||
        forecast.category === activeCategory

      const matchesSearch =
        !query ||
        forecast.question.toLowerCase().includes(query) ||
        forecast.category.toLowerCase().includes(query) ||
        forecast.creator.toLowerCase().includes(query)

      return matchesCategory && matchesSearch
    })

    return [...result].sort((a, b) => {
      switch (sortBy) {
        case 'Most Participants':
          return b.participants - a.participants
        case 'Highest YES':
          return b.yesPercentage - a.yesPercentage
        case 'Lowest YES':
          return a.yesPercentage - b.yesPercentage
        default:
          return b.participants - a.participants
      }
    })
  }, [activeCategory, searchQuery, sortBy])

  const toggleSaved = (id: number) => {
    setSavedForecasts((current) =>
      current.includes(id)
        ? current.filter((savedId) => savedId !== id)
        : [...current, id],
    )
  }

  return (
    <section className="min-w-0">
      {/* Section heading */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Flame size={18} className="text-[var(--accent)]" />

            <h2 className="text-xl font-bold tracking-tight text-[var(--text-h)] sm:text-2xl">
              All Forecasts
            </h2>
          </div>

          <p className="mt-1 text-sm text-[var(--text)]">
            Discover what the community is forecasting.
          </p>
        </div>

        <Link
          to="/explore"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent)] transition hover:opacity-80"
        >
          Explore all
          <ArrowUpRight size={15} />
        </Link>
      </div>

      {/* Search and sorting */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search
            size={17}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text)]"
          />

          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search forecasts, topics or creators..."
            className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--card-bg)] pl-10 pr-4 text-sm text-[var(--text-h)] outline-none transition placeholder:text-[var(--text)] focus:border-[var(--accent)]"
          />
        </div>

        <div className="relative sm:w-56">
          <SlidersHorizontal
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text)]"
          />

          <select
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value as SortOption)
            }
            className="h-11 w-full appearance-none rounded-xl border border-[var(--border)] bg-[var(--card-bg)] pl-10 pr-4 text-sm text-[var(--text-h)] outline-none transition focus:border-[var(--accent)]"
          >
            <option value="Trending">Trending</option>
            <option value="Most Participants">Most Participants</option>
            <option value="Highest YES">Highest YES sentiment</option>
            <option value="Lowest YES">Lowest YES sentiment</option>
          </select>
        </div>
      </div>

      {/* Category navigation */}
      <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
        {forecastCategories.map((category) => {
          const isActive = activeCategory === category

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-lg border px-3.5 py-2 text-xs font-semibold transition ${
                isActive
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[#06130E]'
                  : 'border-[var(--border)] bg-[var(--card-bg)] text-[var(--text)] hover:border-[var(--text)] hover:text-[var(--text-h)]'
              }`}
            >
              {category}
            </button>
          )
        })}
      </div>

      {/* Feed count */}
      <div className="mt-5 flex items-center justify-between border-b border-[var(--border)] pb-3">
        <span className="text-xs text-[var(--text)]">
          Showing{' '}
          <span className="font-semibold text-[var(--text-h)]">
            {filteredForecasts.length}
          </span>{' '}
          forecasts
        </span>

        <span className="text-[10px] text-[var(--text)]">
          Community sentiment
        </span>
      </div>

      {/* Forecast cards */}
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {filteredForecasts.map((forecast, index) => {
          const isSaved = savedForecasts.includes(forecast.id)

          return (
            <article
              key={forecast.id}
              className="group min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] transition duration-200 hover:border-[var(--accent)]/50"
            >
              {/* Forecast image */}
              <Link
                to={`/explore/forecast/${forecast.id}`}
                className="relative block h-40 overflow-hidden bg-[var(--code-bg)]"
              >
                <img
                  src={forecast.image}
                  alt=""
                  loading={index > 3 ? 'lazy' : 'eager'}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                <span className="absolute bottom-3 left-3 rounded-md border border-white/15 bg-black/50 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-sm">
                  {forecast.category}
                </span>

                {index === 0 && (
                  <span className="absolute right-3 top-3 rounded-md border border-[var(--accent)]/30 bg-black/60 px-2 py-1 text-[10px] font-semibold text-[var(--accent)] backdrop-blur-sm">
                    Featured
                  </span>
                )}
              </Link>

              <div className="p-4 sm:p-5">
                {/* Card header */}
                <div className="flex items-start justify-between gap-3">
                  <Link
                    to={`/explore/forecast/${forecast.id}`}
                    className="min-w-0 flex-1"
                  >
                    <h3 className="text-sm font-bold leading-6 text-[var(--text-h)] transition group-hover:text-[var(--accent)] sm:text-base">
                      {forecast.question}
                    </h3>
                  </Link>

                  <button
                    type="button"
                    onClick={() => toggleSaved(forecast.id)}
                    aria-label={
                      isSaved ? 'Remove saved forecast' : 'Save forecast'
                    }
                    aria-pressed={isSaved}
                    className={`shrink-0 rounded-lg p-2 transition ${
                      isSaved
                        ? 'bg-[var(--accent)]/10 text-[var(--accent)]'
                        : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                    }`}
                  >
                    <Bookmark
                      size={17}
                      fill={isSaved ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                {/* Sentiment */}
                <div className="mt-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text)]">
                      Community sentiment
                    </span>

                    <span className="text-xs font-bold text-[#00D6A0]">
                      {forecast.yesPercentage}% YES
                    </span>
                  </div>

                  <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-[var(--social-bg)]">
                    <div
                      className="h-full bg-[#00D6A0]"
                      style={{ width: `${forecast.yesPercentage}%` }}
                    />

                    <div
                      className="h-full bg-[#EF4444]"
                      style={{ width: `${forecast.noPercentage}%` }}
                    />
                  </div>

                  <div className="mt-2 flex items-center justify-between text-[10px]">
                    <span className="font-semibold text-[#00D6A0]">
                      YES {forecast.yesPercentage}%
                    </span>

                    <span className="font-semibold text-[#EF4444]">
                      NO {forecast.noPercentage}%
                    </span>
                  </div>
                </div>

                {/* Forecast metadata */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                  <div className="flex flex-wrap items-center gap-3 text-[10px] text-[var(--text)]">
                    <span className="flex items-center gap-1">
                      <Users size={12} />
                      {forecast.participants.toLocaleString()}
                    </span>

                    <span className="flex items-center gap-1">
                      <Clock3 size={12} />
                      {forecast.deadline}
                    </span>
                  </div>

                  <span className="max-w-[120px] truncate text-[10px] text-[var(--text)]">
                    by {forecast.creator}
                  </span>
                </div>

                {/* Analysis link */}
                <Link
                  to={`/explore/forecast/${forecast.id}`}
                  className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-[var(--border)] py-2.5 text-xs font-semibold text-[var(--text-h)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)]/10 hover:text-[var(--accent)]"
                >
                  View analysis
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </article>
          )
        })}
      </div>

      {/* Empty state */}
      {filteredForecasts.length === 0 && (
        <div className="mt-5 rounded-2xl border border-dashed border-[var(--border)] px-5 py-14 text-center">
          <Search
            size={25}
            className="mx-auto text-[var(--text)]"
          />

          <h3 className="mt-4 text-sm font-bold text-[var(--text-h)]">
            No forecasts found
          </h3>

          <p className="mt-1 text-xs text-[var(--text)]">
            Try another search term or choose a different category.
          </p>

          <button
            type="button"
            onClick={() => {
              setSearchQuery('')
              setActiveCategory('All')
            }}
            className="mt-4 text-xs font-semibold text-[var(--accent)] hover:opacity-80"
          >
            Clear filters
          </button>
        </div>
      )}

      <p className="mt-5 text-center text-[10px] leading-5 text-[var(--text)]">
        Forecast percentages represent community sentiment and are not
        guaranteed outcomes.
      </p>
    </section>
  )
}
