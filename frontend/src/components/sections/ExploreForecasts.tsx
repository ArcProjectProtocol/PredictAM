
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  Search,
  SlidersHorizontal,
  Bookmark,
  Clock3,
  Users,
  X,
  ArrowUpRight,
  Flame,
  ChevronDown,
  TrendingUp,
  ArrowRight,
} from 'lucide-react'

import {
  forecasts,
  forecastCategories,
} from '../../data/forecasts'

type SortMode = 'trending' | 'latest' | 'ending'

function ExploreForecasts() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [sortMode, setSortMode] = useState<SortMode>('trending')
  const [showFilters, setShowFilters] = useState(false)
  const [savedOnly, setSavedOnly] = useState(false)
  const [savedMarkets, setSavedMarkets] = useState<number[]>([])

  const categories = useMemo(() => {
    const preferred = [
      'All',
      'AI & Technology',
      'Crypto & Finance',
      'Sports',
      'Politics & World',
      'Business',
      'Science',
      'Technology',
      'Environment',
      'Entertainment',
    ]

    return preferred.filter(
      (category) =>
        category === 'All' ||
        forecastCategories.includes(category),
    )
  }, [])

  const filteredForecasts = useMemo(() => {
    const query = search.toLowerCase().trim()

    let results = forecasts.filter((forecast) => {
      const matchesCategory =
        activeCategory === 'All' ||
        forecast.category === activeCategory

      const matchesSearch =
        forecast.question.toLowerCase().includes(query) ||
        forecast.category.toLowerCase().includes(query) ||
        forecast.creator.toLowerCase().includes(query)

      const matchesSaved =
        !savedOnly || savedMarkets.includes(forecast.id)

      return matchesCategory && matchesSearch && matchesSaved
    })

    if (sortMode === 'trending') {
      results = [...results].sort(
        (a, b) => b.participants - a.participants,
      )
    } else if (sortMode === 'latest') {
      results = [...results].reverse()
    } else {
      results = [...results].sort((a, b) => {
        const dateA = new Date(a.deadline).getTime()
        const dateB = new Date(b.deadline).getTime()

        return (
          (Number.isNaN(dateA) ? Infinity : dateA) -
          (Number.isNaN(dateB) ? Infinity : dateB)
        )
      })
    }

    return results
  }, [
    activeCategory,
    search,
    sortMode,
    savedOnly,
    savedMarkets,
  ])

  // Keep the homepage section compact.
  const displayedForecasts = filteredForecasts.slice(0, 8)

  const toggleSaved = (id: number) => {
    setSavedMarkets((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    )
  }

  const clearFilters = () => {
    setSearch('')
    setActiveCategory('All')
    setSortMode('trending')
    setSavedOnly(false)
  }

  return (
    <section
      id="explore"
      className="relative overflow-hidden px-5 py-14 sm:px-8 sm:py-16 lg:px-14"
    >
      <div className="pointer-events-none absolute right-0 top-20 -z-10 h-[350px] w-[350px] rounded-full bg-[var(--accent)]/[0.035] blur-[130px]" />

      <div className="mx-auto max-w-[1440px]">

        {/* SECTION HEADER */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <TrendingUp
                size={15}
                className="text-[var(--accent)]"
              />

              <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[var(--text)]">
                Market discovery
              </span>
            </div>

            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold tracking-tight text-[var(--text-h)] sm:text-3xl">
                {savedOnly ? 'Saved markets' : 'Explore markets'}
              </h2>

              <span className="rounded-full bg-[var(--social-bg)] px-2.5 py-1 text-[10px] font-semibold text-[var(--text)]">
                {filteredForecasts.length}
              </span>
            </div>

            <p className="mt-2 max-w-[520px] text-sm leading-6 text-[var(--text)]">
              Discover opportunities and explore what people think
              will happen next.
            </p>
          </div>

          <div className="flex items-center gap-1.5 self-start">
            {/* SEARCH TOGGLE */}
            <button
              type="button"
              aria-label="Search markets"
              onClick={() => {
                setSearchOpen((value) => !value)
                setSavedOnly(false)
              }}
              className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition ${
                searchOpen
                  ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                  : 'text-[var(--text)] hover:bg-[var(--social-bg)]'
              }`}
            >
              {searchOpen ? <X size={18} /> : <Search size={18} />}
            </button>

            {/* SORT FILTER */}
            <div className="relative">
              <button
                type="button"
                aria-label="Sort markets"
                onClick={() => setShowFilters((value) => !value)}
                className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition ${
                  showFilters
                    ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                    : 'text-[var(--text)] hover:bg-[var(--social-bg)]'
                }`}
              >
                <SlidersHorizontal size={18} />
              </button>

              <AnimatePresence>
                {showFilters && (
                  <>
                    <button
                      type="button"
                      aria-label="Close sort menu"
                      onClick={() => setShowFilters(false)}
                      className="fixed inset-0 z-20 cursor-default"
                    />

                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      className="absolute right-0 top-12 z-30 w-52 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-2 shadow-xl"
                    >
                      <p className="px-3 py-2 text-xs font-bold text-[var(--text-h)]">
                        Sort markets
                      </p>

                      {[
                        { value: 'trending', label: 'Trending' },
                        { value: 'latest', label: 'Recently added' },
                        { value: 'ending', label: 'Ending soon' },
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => {
                            setSortMode(option.value as SortMode)
                            setShowFilters(false)
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs transition ${
                            sortMode === option.value
                              ? 'bg-[var(--accent-bg)] font-semibold text-[var(--accent)]'
                              : 'text-[var(--text)] hover:bg-[var(--social-bg)]'
                          }`}
                        >
                          {option.label}

                          {sortMode === option.value && (
                            <span>✓</span>
                          )}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* SAVED MARKETS */}
            <button
              type="button"
              aria-label="Show saved markets"
              onClick={() => setSavedOnly((value) => !value)}
              className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl transition ${
                savedOnly
                  ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                  : 'text-[var(--text)] hover:bg-[var(--social-bg)]'
              }`}
            >
              <Bookmark
                size={18}
                fill={savedOnly ? 'currentColor' : 'none'}
              />
            </button>

            <Link
              to="/explore"
              className="group ml-1 hidden items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-xs font-bold text-[#080D0B] transition hover:-translate-y-0.5 sm:inline-flex"
            >
              View all
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        {/* EXPANDABLE SEARCH */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -5 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -5 }}
              className="overflow-hidden"
            >
              <div className="mb-5 flex h-11 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--social-bg)] px-4 transition focus-within:border-[var(--accent-border)]">
                <Search
                  size={16}
                  className="shrink-0 text-[var(--text)]"
                />

                <input
                  autoFocus
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search markets, topics or creators..."
                  className="w-full bg-transparent text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)]"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    aria-label="Clear search"
                    className="cursor-pointer text-[var(--text)] hover:text-[var(--text-h)]"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CATEGORY NAVIGATION */}
        <div className="mb-6 flex items-center gap-1 overflow-x-auto border-b border-[var(--border)] pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category)
                setSavedOnly(false)
              }}
              aria-pressed={activeCategory === category}
              className={`shrink-0 cursor-pointer rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                activeCategory === category
                  ? 'bg-[var(--social-bg)] text-[var(--text-h)]'
                  : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
              }`}
            >
              {category === 'All' && (
                <Flame
                  size={13}
                  className="mr-1.5 inline text-[var(--accent)]"
                />
              )}

              {category}
            </button>
          ))}
        </div>

        {/* MARKET GRID HEADER */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />

            <h3 className="text-sm font-bold text-[var(--text-h)]">
              {search
                ? 'Search results'
                : savedOnly
                  ? 'Your bookmarks'
                  : activeCategory === 'All'
                    ? 'Trending markets'
                    : activeCategory}
            </h3>

            <span className="text-[10px] text-[var(--text)]">
              {filteredForecasts.length} markets
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setSortMode((current) =>
                current === 'trending' ? 'latest' : 'trending',
              )
            }}
            className="flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-[var(--text)] transition hover:text-[var(--accent)]"
          >
            {sortMode === 'trending'
              ? 'Trending'
              : sortMode === 'latest'
                ? 'Latest'
                : 'Ending soon'}

            <ChevronDown size={13} />
          </button>
        </div>

        {/* MARKET CARDS */}
        {displayedForecasts.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {displayedForecasts.map((forecast, index) => {
              const isSaved = savedMarkets.includes(forecast.id)

              return (
                <motion.article
                  key={forecast.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(index * 0.025, 0.2),
                  }}
                  className="group relative min-w-0 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:shadow-lg"
                >
                  {/* MARKET LINK */}
                  <Link
                    to={`/explore/${forecast.id}`}
                    className="block"
                  >
                    {/* CARD TOP */}
                    <div className="flex items-start gap-3 p-4 pb-3">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--social-bg)]">
                        <img
                          src={forecast.image}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                        />
                      </div>

                      <div className="min-w-0 flex-1 pr-6">
                        <div className="mb-1.5 flex items-center gap-2">
                          <span className="truncate text-[10px] font-semibold text-[var(--accent)]">
                            {forecast.category}
                          </span>

                          {index === 0 && sortMode === 'trending' && (
                            <span className="flex shrink-0 items-center gap-1 rounded-md bg-[var(--accent-bg)] px-1.5 py-0.5 text-[9px] font-bold text-[var(--accent)]">
                              <Flame size={10} />
                              HOT
                            </span>
                          )}
                        </div>

                        <h3 className="line-clamp-2 text-sm font-bold leading-5 text-[var(--text-h)] transition group-hover:text-[var(--accent)]">
                          {forecast.question}
                        </h3>
                      </div>
                    </div>

                    {/* COMMUNITY SENTIMENT */}
                    <div className="px-4 pb-3">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <span className="text-xs font-medium text-[var(--text)]">
                          Community sentiment
                        </span>

                        <span className="text-xs font-bold text-[var(--text-h)]">
                          {forecast.yesPercentage}% YES
                        </span>
                      </div>

                      <div className="mb-3 flex h-2 overflow-hidden rounded-full bg-red-500/20">
                        <div
                          className="h-full rounded-full bg-green-500 transition-all duration-500"
                          style={{
                            width: `${forecast.yesPercentage}%`,
                          }}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div className="flex items-center justify-between rounded-lg border border-green-500/20 bg-green-500/[0.07] px-3 py-2.5 transition group-hover:bg-green-500/[0.11]">
                          <span className="text-xs font-semibold text-green-500">
                            Yes
                          </span>

                          <span className="text-sm font-bold text-green-500">
                            {forecast.yesPercentage}%
                          </span>
                        </div>

                        <div className="flex items-center justify-between rounded-lg border border-red-500/20 bg-red-500/[0.06] px-3 py-2.5 transition group-hover:bg-red-500/[0.10]">
                          <span className="text-xs font-semibold text-red-400">
                            No
                          </span>

                          <span className="text-sm font-bold text-red-400">
                            {forecast.noPercentage}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>

                  {/* CARD FOOTER */}
                  <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] px-4 py-3">
                    <div className="flex min-w-0 items-center gap-3 text-[10px] text-[var(--text)]">
                      <span className="flex items-center gap-1 whitespace-nowrap">
                        <Users size={12} />
                        {forecast.participants.toLocaleString()}
                      </span>

                      <span className="flex min-w-0 items-center gap-1 truncate">
                        <Clock3 size={12} />

                        <span className="truncate">
                          {forecast.deadline}
                        </span>
                      </span>
                    </div>

                    <button
                      type="button"
                      aria-label={
                        isSaved ? 'Remove bookmark' : 'Save market'
                      }
                      aria-pressed={isSaved}
                      onClick={() => toggleSaved(forecast.id)}
                      className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition ${
                        isSaved
                          ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                          : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                      }`}
                    >
                      <Bookmark
                        size={16}
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  {/* VIEW MARKET */}
                  <Link
                    to={`/explore/${forecast.id}`}
                    className="flex items-center justify-between border-t border-[var(--border)] px-4 py-2.5 text-[11px] font-semibold text-[var(--text)] transition group-hover:text-[var(--accent)]"
                  >
                    <span>View market</span>
                    <ArrowUpRight size={14} />
                  </Link>
                </motion.article>
              )
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[var(--border)] px-5 py-16 text-center">
            <Search
              size={28}
              className="mx-auto text-[var(--text)] opacity-40"
            />

            <h3 className="mt-4 text-base font-bold text-[var(--text-h)]">
              No markets found
            </h3>

            <p className="mt-2 text-xs text-[var(--text)]">
              Try another search, category or filter.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 cursor-pointer text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* DEMO DATA NOTE */}
        <p className="mt-5 text-center text-[10px] leading-5 text-[var(--text)]">
          Market probabilities and participant figures are illustrative
          sample data, not live market information.
        </p>

        {/* VIEW ALL MARKETS */}
        <div className="mt-7 flex justify-center">
          <Link
            to="/explore"
            className="group inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 text-xs font-bold text-[#080D0B] transition hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,214,160,0.15)]"
          >
            Explore all markets

            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ExploreForecasts
