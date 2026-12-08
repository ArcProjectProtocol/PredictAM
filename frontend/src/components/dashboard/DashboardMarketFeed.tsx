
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

type SortOption =
  | 'Trending'
  | 'Most Participants'
  | 'Highest YES'
  | 'Lowest YES'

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
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Flame size={17} className="text-[#052449]" />

            <h2 className="text-lg font-bold tracking-tight text-[var(--text-h)] sm:text-xl">
              All Forecasts
            </h2>
          </div>

          <p className="mt-1 text-xs text-[var(--text)] sm:text-sm">
            Discover what the community is forecasting.
          </p>
        </div>

        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#052449] transition hover:opacity-70"
        >
          Explore all
          <ArrowUpRight size={14} />
        </Link>
      </div>

      {/* Search and sorting */}
      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text)]"
          />

          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search forecasts, topics or creators..."
            className="h-9 w-full rounded-lg border border-[var(--border)] bg-white pl-9 pr-3 text-xs text-[var(--text-h)] outline-none transition placeholder:text-[var(--text)] focus:border-[#052449]"
          />
        </div>

        <div className="relative sm:w-52">
          <SlidersHorizontal
            size={14}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text)]"
          />

          <select
            value={sortBy}
            onChange={(event) =>
              setSortBy(event.target.value as SortOption)
            }
            className="h-9 w-full appearance-none rounded-lg border border-[var(--border)] bg-white pl-9 pr-3 text-xs text-[var(--text-h)] outline-none transition focus:border-[#052449]"
          >
            <option value="Trending">Trending</option>
            <option value="Most Participants">Most Participants</option>
            <option value="Highest YES">Highest YES sentiment</option>
            <option value="Lowest YES">Lowest YES sentiment</option>
          </select>
        </div>
      </div>

      {/* Category navigation */}
      <div className="mt-3 flex gap-1.5 overflow-x-auto pb-2">
        {forecastCategories.map((category) => {
          const isActive = activeCategory === category

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-lg border px-3 py-1.5 text-[10px] font-semibold transition sm:text-xs ${
                isActive
                  ? 'border-[#052449] bg-[#052449] text-white'
                  : 'border-[var(--border)] bg-white text-[var(--text)] hover:border-[#052449] hover:text-[var(--text-h)]'
              }`}
            >
              {category}
            </button>
          )
        })}
      </div>

      {/* Feed count */}
      <div className="mt-3 flex items-center justify-between border-b border-[var(--border)] pb-2.5">
        <span className="text-[11px] text-[var(--text)]">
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

      {/* Compact four-column forecast grid */}
      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {filteredForecasts.map((forecast, index) => {
          const isSaved = savedForecasts.includes(forecast.id)

          return (
            <article
              key={forecast.id}
              className="group min-w-0 overflow-hidden rounded-xl border border-[var(--border)] bg-white transition duration-200 hover:border-[#052449]/40 hover:shadow-sm"
            >
              {/* Forecast image */}
              <Link
                to={`/explore/forecast/${forecast.id}`}
                className="relative block h-28 overflow-hidden bg-[#F8F8F8]"
              >
                <img
                  src={forecast.image}
                  alt=""
                  loading={index > 3 ? 'lazy' : 'eager'}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />

                <span className="absolute bottom-2 left-2 rounded-md border border-white/15 bg-black/50 px-2 py-0.5 text-[9px] font-semibold text-white backdrop-blur-sm">
                  {forecast.category}
                </span>

                {index === 0 && (
                  <span className="absolute right-2 top-2 rounded-md border border-white/20 bg-[#052449]/90 px-2 py-0.5 text-[9px] font-semibold text-white backdrop-blur-sm">
                    Featured
                  </span>
                )}
              </Link>

              <div className="p-3">
                {/* Question and bookmark */}
                <div className="flex items-start justify-between gap-1.5">
                  <Link
                    to={`/explore/forecast/${forecast.id}`}
                    className="min-w-0 flex-1"
                  >
                    <h3 className="line-clamp-2 min-h-[2.5rem] text-xs font-bold leading-5 text-[var(--text-h)] transition group-hover:text-[#052449]">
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
                    className={`shrink-0 rounded-md p-1 transition ${
                      isSaved
                        ? 'bg-[#00A87D]/10 text-[#00A87D]'
                        : 'text-[var(--text)] hover:bg-[#F1F1F1] hover:text-[var(--text-h)]'
                    }`}
                  >
                    <Bookmark
                      size={14}
                      fill={isSaved ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>

                {/* YES and NO sentiment */}
                <div className="mt-3">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[9px] font-semibold uppercase tracking-wide text-[var(--text)]">
                      Sentiment
                    </span>

                    <span className="text-[10px] font-bold tabular-nums text-[#00A87D]">
                      {forecast.yesPercentage}% YES
                    </span>
                  </div>

                  <div className="mt-1.5 flex h-1.5 overflow-hidden rounded-full bg-[#F1F1F1]">
                    <div
                      className="h-full bg-[#00A87D] transition-all"
                      style={{ width: `${forecast.yesPercentage}%` }}
                    />

                    <div
                      className="h-full bg-[#EF4444] transition-all"
                      style={{ width: `${forecast.noPercentage}%` }}
                    />
                  </div>

                  <div className="mt-1.5 flex items-center justify-between text-[9px]">
                    <span className="font-semibold text-[#00A87D]">
                      YES {forecast.yesPercentage}%
                    </span>

                    <span className="font-semibold text-[#EF4444]">
                      NO {forecast.noPercentage}%
                    </span>
                  </div>
                </div>

                {/* Metadata */}
                <div className="mt-3 flex items-center justify-between gap-1 border-t border-[var(--border)] pt-2.5">
                  <span className="flex min-w-0 items-center gap-1 text-[9px] text-[var(--text)]">
                    <Users size={11} className="shrink-0" />
                    <span className="truncate">
                      {forecast.participants.toLocaleString()}
                    </span>
                  </span>

                  <span className="flex min-w-0 items-center gap-1 text-[9px] text-[var(--text)]">
                    <Clock3 size={11} className="shrink-0" />
                    <span className="truncate">
                      {forecast.deadline}
                    </span>
                  </span>
                </div>

                <div className="mt-2 truncate text-[9px] text-[var(--text)]">
                  by {forecast.creator}
                </div>

                {/* View forecast */}
                <Link
                  to={`/explore/forecast/${forecast.id}`}
                  className="mt-3 flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border)] py-2 text-[10px] font-semibold text-[var(--text-h)] transition hover:border-[#052449] hover:bg-[#052449] hover:text-white"
                >
                  View forecast
                  <ArrowUpRight size={12} />
                </Link>
              </div>
            </article>
          )
        })}
      </div>

      {/* Empty state */}
      {filteredForecasts.length === 0 && (
        <div className="mt-5 rounded-xl border border-dashed border-[var(--border)] px-5 py-12 text-center">
          <Search
            size={24}
            className="mx-auto text-[var(--text)]"
          />

          <h3 className="mt-3 text-sm font-bold text-[var(--text-h)]">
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
            className="mt-3 text-xs font-semibold text-[#052449] hover:opacity-70"
          >
            Clear filters
          </button>
        </div>
      )}

      <p className="mt-4 text-center text-[10px] leading-5 text-[var(--text)]">
        Forecast percentages represent community sentiment and are not
        guaranteed outcomes.
      </p>
    </section>
  )
}
