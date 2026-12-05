
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import {
  ArrowUpRight,
  ArrowRight,
  Search,
  Clock3,
  Users,
  TrendingUp,
  Sparkles,
  X,
  CheckCircle2,
  ArrowDownRight,
} from 'lucide-react'

import {
  forecasts,
  forecastCategories,
} from '../../data/forecasts'

function ExploreForecasts() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selections, setSelections] = useState<Record<number, 'Yes' | 'No'>>({})

  const filteredForecasts = useMemo(() => {
    return forecasts.filter((forecast) => {
      const matchesCategory =
        activeCategory === 'All' ||
        forecast.category === activeCategory

      const matchesSearch =
        forecast.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        forecast.category.toLowerCase().includes(searchQuery.toLowerCase())

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchQuery])

  // Only display six featured forecasts on the landing page.
  const featuredForecasts = filteredForecasts.slice(0, 8)

  const handleForecast = (id: number, answer: 'Yes' | 'No') => {
    setSelections((previous) => ({
      ...previous,
      [id]: answer,
    }))
  }

  return (
    <section
      id="explore"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:px-14"
    >
      <div className="pointer-events-none absolute right-0 top-20 -z-10 h-[350px] w-[350px] rounded-full bg-[var(--accent)]/[0.035] blur-[130px]" />

      <div className="mx-auto max-w-[1440px]">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-[650px]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[var(--text)]">
              <Sparkles size={13} className="text-[var(--accent)]" />
              Discover forecasts
            </span>

            <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-1.5px] text-[var(--text-h)] sm:text-4xl lg:text-5xl">
              Explore what the
              <span className="text-[var(--accent)]"> future holds.</span>
            </h2>

            <p className="mt-4 max-w-[530px] text-sm leading-7 text-[var(--text)] sm:text-base">
              Explore questions, compare perspectives, and discover
              what people think will happen next.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-[var(--text)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
            {forecasts.length} sample forecasts
          </div>
        </motion.div>

        {/* Search and filters */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-[320px]">
            <Search
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text)]"
            />

            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search featured forecasts..."
              className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--social-bg)] pl-11 pr-11 text-sm text-[var(--text-h)] outline-none transition-colors placeholder:text-[var(--text)] focus:border-[var(--accent-border)]"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg p-1 text-[var(--text)] hover:bg-[var(--accent-bg)]"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {forecastCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`cursor-pointer rounded-full border px-4 py-2 text-[10px] font-semibold transition-all duration-200 ${
                  activeCategory === category
                    ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--text-h)]'
                    : 'border-[var(--border)] bg-[var(--social-bg)] text-[var(--text)] hover:border-[var(--accent-border)]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Six featured forecast cards */}
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featuredForecasts.map((forecast, index) => {
            const selected = selections[forecast.id]

            return (
              <motion.article
                key={forecast.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
                className="group mx-auto w-full max-w-[390px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--social-bg)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-border)]"
              >
                {/* Image */}
                <div className="relative h-[140px] overflow-hidden bg-[var(--code-bg)]">
                  <img
                    src={forecast.image}
                    alt={forecast.category}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                  <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                    {forecast.category}
                  </span>

                  <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[9px] font-semibold text-white backdrop-blur-md">
                    DEMO
                  </span>
                </div>

                {/* Card content */}
                <div className="p-4">
                  <div className="flex items-center gap-2 text-[9px] text-[var(--text)]">
                    <TrendingUp size={12} className="text-[var(--accent)]" />
                    Forecast question
                  </div>

                  <h3 className="mt-2 min-h-[48px] text-[14px] font-semibold leading-[1.5] text-[var(--text-h)]">
                    {forecast.question}
                  </h3>

                  {/* Community consensus */}
                  <div className="mt-3">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[9px] font-semibold text-[var(--text)]">
                        Community consensus
                      </span>
                      <span className="text-[8px] text-[var(--text)]">
                        Illustrative
                      </span>
                    </div>

                    <div className="mb-1.5 flex items-center justify-between text-[10px] text-[var(--text)]">
                      <span className="font-semibold text-[var(--text-h)]">
                        Yes {forecast.yesPercentage}%
                      </span>
                      <span className="font-semibold text-[var(--text)]">
                        No {forecast.noPercentage}%
                      </span>
                    </div>

                    <div className="flex h-1.5 overflow-hidden rounded-full bg-[var(--border)]">
                      <div
                        style={{ width: `${forecast.yesPercentage}%` }}
                        className="h-full bg-[var(--accent)]"
                      />
                      <div
                        style={{ width: `${forecast.noPercentage}%` }}
                        className="h-full bg-[#64756D]"
                      />
                    </div>
                  </div>

                  {/* Prediction buttons */}
                  <div className="mt-4">
                    <p className="mb-2 text-[9px] font-semibold uppercase tracking-wider text-[var(--text)]">
                      What's your prediction?
                    </p>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => handleForecast(forecast.id, 'Yes')}
                        aria-pressed={selected === 'Yes'}
                        className={`flex h-9 cursor-pointer items-center justify-center gap-2 rounded-lg border text-[11px] font-bold transition-all duration-200 ${
                          selected === 'Yes'
                            ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--text-h)]'
                            : 'border-[var(--border)] bg-transparent text-[var(--text)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-bg)]'
                        }`}
                      >
                        <CheckCircle2 size={13} />
                        Yes
                      </button>

                      <button
                        type="button"
                        onClick={() => handleForecast(forecast.id, 'No')}
                        aria-pressed={selected === 'No'}
                        className={`flex h-9 cursor-pointer items-center justify-center gap-2 rounded-lg border text-[11px] font-bold transition-all duration-200 ${
                          selected === 'No'
                            ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--text-h)]'
                            : 'border-[var(--border)] bg-transparent text-[var(--text)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-bg)]'
                        }`}
                      >
                        <ArrowDownRight size={13} />
                        No
                      </button>
                    </div>

                    <AnimatePresence mode="wait">
                      {selected && (
                        <motion.div
                          key={selected}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-2 flex items-center gap-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3 py-2">
                            <CheckCircle2
                              size={13}
                              className="shrink-0 text-[var(--accent)]"
                            />
                            <p className="text-[9px] text-[var(--text)]">
                              Demo: You selected <strong>{selected}</strong>. Not submitted.
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Metadata */}
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                    <div className="flex items-center gap-1.5 text-[9px] text-[var(--text)]">
                      <Users size={11} />
                      {forecast.participants.toLocaleString()} participants
                    </div>

                    <div className="flex items-center gap-1.5 text-[9px] text-[var(--text)]">
                      <Clock3 size={11} />
                      {forecast.deadline}
                    </div>
                  </div>

                  {/* Creator */}
                  <div className="mt-3 flex items-center justify-between">
                    <div>
                      <p className="text-[8px] text-[var(--text)]">
                        Created by
                      </p>
                      <p className="mt-0.5 text-[10px] font-semibold text-[var(--text-h)]">
                        {forecast.creator}
                      </p>
                    </div>

                    <ArrowUpRight
                      size={16}
                      className="text-[var(--accent)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>

        {/* Empty state */}
        {featuredForecasts.length === 0 && (
          <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--social-bg)] px-5 py-16 text-center">
            <Search size={28} className="mx-auto text-[var(--text)]" />

            <h3 className="mt-4 text-lg font-semibold text-[var(--text-h)]">
              No forecasts found
            </h3>

            <p className="mt-2 text-sm text-[var(--text)]">
              Try another search or choose a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery('')
                setActiveCategory('All')
              }}
              className="mt-5 cursor-pointer rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--text-h)]"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Explore all button */}
        <div className="mt-12 flex flex-col items-center gap-3">
          <Link
            to="/explore"
            className="group inline-flex h-12 cursor-pointer items-center justify-center gap-3 rounded-xl bg-[var(--accent)] px-7 text-sm font-bold text-[#080D0B] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(0,214,160,0.15)]"
          >
            Explore all forecasts
            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

          <p className="text-[10px] text-[var(--text)]">
            Discover more questions across every category.
          </p>
        </div>

        {/* Footer note */}
        <div className="mt-8 text-center">
          <p className="text-[10px] leading-6 text-[var(--text)]">
            Sample forecasts and consensus figures are illustrative.
            Your selections are only local demo interactions.
          </p>
        </div>
      </div>
    </section>
  )
}

export default ExploreForecasts
