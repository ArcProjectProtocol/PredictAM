
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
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
type Direction = 'yes' | 'no'

interface CryptoOption {
  id: string
  label: string
  yes: number
  no: number
}

const cryptoOptions: Record<number, CryptoOption[]> = {
  10: [
    { id: 'btc-ath', label: 'New all-time high', yes: 72, no: 28 },
    { id: 'btc-120k', label: 'Above $120K', yes: 58, no: 42 },
    { id: 'btc-150k', label: 'Above $150K', yes: 34, no: 66 },
  ],
  11: [
    { id: 'eth-ath', label: 'New all-time high', yes: 61, no: 39 },
    { id: 'eth-5k', label: 'Above $5K', yes: 57, no: 43 },
    { id: 'eth-7k', label: 'Above $7K', yes: 32, no: 68 },
  ],
  12: [
    { id: 'sol-top3', label: 'Enter top 3', yes: 47, no: 53 },
    { id: 'sol-top5', label: 'Remain top 5', yes: 68, no: 32 },
    { id: 'sol-ath', label: 'New all-time high', yes: 55, no: 45 },
  ],
  13: [
    { id: 'xrp-ath', label: 'New all-time high', yes: 55, no: 45 },
    { id: 'xrp-3', label: 'Above $3', yes: 63, no: 37 },
    { id: 'xrp-5', label: 'Above $5', yes: 31, no: 69 },
  ],
  14: [
    { id: 'bnb-top5', label: 'Remain top 5', yes: 69, no: 31 },
    { id: 'bnb-top3', label: 'Enter top 3', yes: 38, no: 62 },
    { id: 'bnb-ath', label: 'New all-time high', yes: 51, no: 49 },
  ],
  15: [
    { id: 'doge-ath', label: 'New all-time high', yes: 34, no: 66 },
    { id: 'doge-050', label: 'Above $0.50', yes: 46, no: 54 },
    { id: 'doge-1', label: 'Above $1', yes: 24, no: 76 },
  ],
  16: [
    { id: 'market-5t', label: 'Above $5T', yes: 62, no: 38 },
    { id: 'market-6t', label: 'Above $6T', yes: 48, no: 52 },
    { id: 'market-7t', label: 'Above $7T', yes: 29, no: 71 },
  ],
}

function ExploreForecasts() {
  const navigate = useNavigate()

  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [sortMode, setSortMode] = useState<SortMode>('trending')
  const [showFilters, setShowFilters] = useState(false)
  const [savedOnly, setSavedOnly] = useState(false)
  const [savedMarkets, setSavedMarkets] = useState<number[]>([])
  const [cryptoChoices, setCryptoChoices] = useState<
    Record<string, Direction>
  >({})

  const categories = useMemo(
    () => [
      'All',
      ...forecastCategories.filter((category) => category !== 'All'),
    ],
    [],
  )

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
      results = [...results].sort(
        (a, b) =>
          new Date(a.deadline).getTime() -
          new Date(b.deadline).getTime(),
      )
    }

    return results
  }, [
    activeCategory,
    search,
    sortMode,
    savedOnly,
    savedMarkets,
  ])

  const toggleSaved = (id: number) => {
    setSavedMarkets((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    )
  }

  const handleCryptoChoice = (
    forecastId: number,
    optionId: string,
    direction: Direction,
  ) => {
    setCryptoChoices((previous) => ({
      ...previous,
      [optionId]: direction,
    }))

    navigate(`/explore/${forecastId}`, {
      state: {
        selectedSide: direction,
        selectedOption: optionId,
      },
    })
  }

  const clearFilters = () => {
    setSearch('')
    setActiveCategory('All')
    setSortMode('trending')
    setSavedOnly(false)
    setSearchOpen(false)
  }

  return (
    <section
      id="explore"
      className="relative overflow-hidden px-5 py-12 sm:px-8 sm:py-14 lg:px-14"
    >
      <div className="pointer-events-none absolute right-0 top-20 -z-10 h-[300px] w-[300px] rounded-full bg-[var(--accent)]/[0.035] blur-[120px]" />

      <div className="mx-auto max-w-[1440px]">
        {/* HEADER */}
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <TrendingUp size={14} className="text-[var(--accent)]" />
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

            <p className="mt-1.5 text-sm text-[var(--text)]">
              Discover forecasts and share your view on what happens next.
            </p>
          </div>

          <div className="flex items-center gap-1.5 self-start">
            <button
              type="button"
              aria-label="Search markets"
              onClick={() => {
                setSearchOpen((value) => !value)
                setSavedOnly(false)
              }}
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl transition ${
                searchOpen
                  ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                  : 'text-[var(--text)] hover:bg-[var(--social-bg)]'
              }`}
            >
              {searchOpen ? <X size={17} /> : <Search size={17} />}
            </button>

            <div className="relative">
              <button
                type="button"
                aria-label="Sort markets"
                onClick={() => setShowFilters((value) => !value)}
                className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl transition ${
                  showFilters
                    ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                    : 'text-[var(--text)] hover:bg-[var(--social-bg)]'
                }`}
              >
                <SlidersHorizontal size={17} />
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
                      className="absolute right-0 top-11 z-30 w-48 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-2 shadow-xl"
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
                          className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition ${
                            sortMode === option.value
                              ? 'bg-[var(--accent-bg)] font-semibold text-[var(--accent)]'
                              : 'text-[var(--text)] hover:bg-[var(--social-bg)]'
                          }`}
                        >
                          {option.label}
                          {sortMode === option.value && <span>✓</span>}
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              aria-label="Show saved markets"
              onClick={() => setSavedOnly((value) => !value)}
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl transition ${
                savedOnly
                  ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                  : 'text-[var(--text)] hover:bg-[var(--social-bg)]'
              }`}
            >
              <Bookmark
                size={17}
                fill={savedOnly ? 'currentColor' : 'none'}
              />
            </button>

            <Link
              to="/explore"
              className="group ml-1 hidden items-center gap-1 rounded-xl bg-[var(--accent)] px-3.5 py-2.5 text-[11px] font-bold text-[#080D0B] transition hover:-translate-y-0.5 sm:inline-flex"
            >
              View all
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        {/* SEARCH */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -5 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -5 }}
              className="overflow-hidden"
            >
              <div className="mb-4 flex h-10 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--social-bg)] px-4 focus-within:border-[var(--accent-border)]">
                <Search size={15} className="text-[var(--text)]" />

                <input
                  autoFocus
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search markets, topics or creators..."
                  className="w-full bg-transparent text-xs text-[var(--text-h)] outline-none placeholder:text-[var(--text)]"
                />

                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    aria-label="Clear search"
                    className="cursor-pointer text-[var(--text)]"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CATEGORIES */}
        <div className="mb-5 flex items-center gap-1 overflow-x-auto border-b border-[var(--border)] pb-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category)
                setSavedOnly(false)
              }}
              aria-pressed={activeCategory === category}
              className={`shrink-0 cursor-pointer rounded-full px-3.5 py-2 text-[11px] font-semibold transition ${
                activeCategory === category
                  ? 'bg-[var(--social-bg)] text-[var(--text-h)]'
                  : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
              }`}
            >
              {category === 'All' && (
                <Flame
                  size={12}
                  className="mr-1 inline text-[var(--accent)]"
                />
              )}
              {category}
            </button>
          ))}
        </div>

        {/* FEED LABEL */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />

            <h3 className="text-xs font-bold text-[var(--text-h)]">
              {search
                ? 'Search results'
                : savedOnly
                  ? 'Your bookmarks'
                  : activeCategory === 'All'
                    ? 'All forecasts'
                    : activeCategory}
            </h3>

            <span className="text-[10px] text-[var(--text)]">
              {filteredForecasts.length} forecasts
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              setSortMode((current) =>
                current === 'trending'
                  ? 'latest'
                  : current === 'latest'
                    ? 'ending'
                    : 'trending',
              )
            }
            className="flex cursor-pointer items-center gap-1 text-[10px] font-semibold text-[var(--text)] hover:text-[var(--accent)]"
          >
            {sortMode === 'trending'
              ? 'Trending'
              : sortMode === 'latest'
                ? 'Latest'
                : 'Ending soon'}
            <ChevronDown size={12} />
          </button>
        </div>

        {/* MARKET CARDS */}
        {filteredForecasts.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {filteredForecasts.map((forecast, index) => {
              const isSaved = savedMarkets.includes(forecast.id)
              const isCrypto =
                forecast.category === 'Crypto & Finance'
              const options = cryptoOptions[forecast.id] ?? []

              return (
                <motion.article
                  key={forecast.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.25,
                    delay: Math.min(index * 0.02, 0.15),
                  }}
                  className="group relative min-w-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--code-bg)] transition duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:shadow-lg"
                >
                  {/* TITLE */}
                  <Link
                    to={`/explore/${forecast.id}`}
                    className="block"
                  >
                    <div className="flex items-center gap-2.5 p-3 pb-2.5">
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--social-bg)]">
                        <img
                          src={forecast.image}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                        />
                      </div>

                      <div className="min-w-0 flex-1 pr-5">
                        <div className="mb-1 flex items-center gap-1.5">
                          <span className="truncate text-[9px] font-semibold text-[var(--accent)]">
                            {forecast.category}
                          </span>

                          {index === 0 && sortMode === 'trending' && (
                            <span className="flex shrink-0 items-center gap-0.5 rounded bg-[var(--accent-bg)] px-1 py-0.5 text-[8px] font-bold text-[var(--accent)]">
                              <Flame size={9} />
                              HOT
                            </span>
                          )}
                        </div>

                        <h3 className="line-clamp-2 text-[12px] font-bold leading-[17px] text-[var(--text-h)] transition group-hover:text-[var(--accent)]">
                          {forecast.question}
                        </h3>
                      </div>
                    </div>
                  </Link>

                  {/* CRYPTO OUTCOMES */}
                  {isCrypto ? (
                    <div className="px-3 pb-2.5">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-[var(--text)]">
                          Outcomes
                        </span>

                        <span className="rounded bg-[var(--accent-bg)] px-1.5 py-0.5 text-[8px] font-semibold text-[var(--accent)]">
                          {forecast.timeframe ?? 'yearly'}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        {options.map((option) => {
                          const selected = cryptoChoices[option.id]

                          return (
                            <div
                              key={option.id}
                              className="flex items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--social-bg)] px-2 py-1.5"
                            >
                              <span className="min-w-0 flex-1 truncate text-[10px] font-medium text-[var(--text-h)]">
                                {option.label}
                              </span>

                              <div className="flex shrink-0 items-center gap-1">
                                <button
                                  type="button"
                                  aria-pressed={selected === 'yes'}
                                  onClick={() =>
                                    handleCryptoChoice(
                                      forecast.id,
                                      option.id,
                                      'yes',
                                    )
                                  }
                                  className={`flex h-7 min-w-[57px] cursor-pointer items-center justify-center gap-1 rounded-md border px-1.5 text-[9px] font-bold transition ${
                                    selected === 'yes'
                                      ? 'border-green-500 bg-green-500 text-white'
                                      : 'border-green-500/20 bg-green-500/[0.07] text-green-500 hover:bg-green-500/[0.15]'
                                  }`}
                                >
                                  YES
                                  <span>{option.yes}¢</span>
                                </button>

                                <button
                                  type="button"
                                  aria-pressed={selected === 'no'}
                                  onClick={() =>
                                    handleCryptoChoice(
                                      forecast.id,
                                      option.id,
                                      'no',
                                    )
                                  }
                                  className={`flex h-7 min-w-[57px] cursor-pointer items-center justify-center gap-1 rounded-md border px-1.5 text-[9px] font-bold transition ${
                                    selected === 'no'
                                      ? 'border-red-500 bg-red-500 text-white'
                                      : 'border-red-500/20 bg-red-500/[0.07] text-red-400 hover:bg-red-500/[0.15]'
                                  }`}
                                >
                                  NO
                                  <span>{option.no}¢</span>
                                </button>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ) : (
                    /* NON-CRYPTO SENTIMENT */
                    <div className="px-3 pb-2.5">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-[10px] font-medium text-[var(--text)]">
                          Community sentiment
                        </span>

                        <span className="text-[10px] font-bold text-[var(--text-h)]">
                          {forecast.yesPercentage}% YES
                        </span>
                      </div>

                      <div className="mb-2.5 flex h-1.5 overflow-hidden rounded-full bg-red-500/20">
                        <div
                          className="h-full rounded-full bg-green-500"
                          style={{
                            width: `${forecast.yesPercentage}%`,
                          }}
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-1.5">
                        <div className="flex items-center justify-between rounded-md border border-green-500/20 bg-green-500/[0.07] px-2.5 py-2">
                          <span className="text-[10px] font-semibold text-green-500">
                            Yes
                          </span>
                          <span className="text-xs font-bold text-green-500">
                            {forecast.yesPercentage}%
                          </span>
                        </div>

                        <div className="flex items-center justify-between rounded-md border border-red-500/20 bg-red-500/[0.06] px-2.5 py-2">
                          <span className="text-[10px] font-semibold text-red-400">
                            No
                          </span>
                          <span className="text-xs font-bold text-red-400">
                            {forecast.noPercentage}%
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* FOOTER */}
                  <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] px-3 py-2">
                    <div className="flex min-w-0 items-center gap-2.5 text-[9px] text-[var(--text)]">
                      <span className="flex items-center gap-1 whitespace-nowrap">
                        <Users size={11} />
                        {forecast.participants.toLocaleString()}
                      </span>

                      <span className="flex min-w-0 items-center gap-1 truncate">
                        <Clock3 size={11} />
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
                      className={`flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-md transition ${
                        isSaved
                          ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                          : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                      }`}
                    >
                      <Bookmark
                        size={14}
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  {/* MARKET LINK */}
                  <Link
                    to={`/explore/${forecast.id}`}
                    className="flex items-center justify-between border-t border-[var(--border)] px-3 py-2 text-[10px] font-semibold text-[var(--text)] transition group-hover:text-[var(--accent)]"
                  >
                    View market
                    <ArrowUpRight size={13} />
                  </Link>
                </motion.article>
              )
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-[var(--border)] px-5 py-12 text-center">
            <Search
              size={25}
              className="mx-auto text-[var(--text)] opacity-40"
            />

            <h3 className="mt-3 text-sm font-bold text-[var(--text-h)]">
              No forecasts found
            </h3>

            <p className="mt-1.5 text-xs text-[var(--text)]">
              Try another search, category or filter.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-3 cursor-pointer text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}

        <p className="mt-4 text-center text-[9px] leading-4 text-[var(--text)]">
          Crypto outcome prices are illustrative sample data for the frontend preview.
        </p>

        <div className="mt-6 flex justify-center">
          <Link
            to="/explore"
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 text-[11px] font-bold text-[#080D0B] transition hover:-translate-y-0.5"
          >
            Explore all markets
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ExploreForecasts
