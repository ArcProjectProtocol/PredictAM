
import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import {
  Clock3,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react'

import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

import {
  forecasts,
  forecastCategories,
} from '../data/forecasts'

function ExplorePage() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [selections, setSelections] = useState<Record<number, string>>({})

  const filteredForecasts = useMemo(() => {
    return forecasts.filter((forecast) => {
      const matchesCategory =
        activeCategory === 'All' ||
        forecast.category === activeCategory

      const searchTerm = search.toLowerCase().trim()

      const matchesSearch =
        forecast.question.toLowerCase().includes(searchTerm) ||
        forecast.category.toLowerCase().includes(searchTerm) ||
        forecast.creator.toLowerCase().includes(searchTerm)

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, search])

  const handleSelection = (id: number, choice: string) => {
    setSelections((previous) => ({
      ...previous,
      [id]: previous[id] === choice ? '' : choice,
    }))
  }

  return (
    <main className="min-h-screen bg-[var(--bg)]">
      <Navbar />

      {/* Page intro */}
      <section className="mx-auto max-w-7xl px-5 pb-8 pt-12 sm:px-8 sm:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3 py-1.5 text-xs font-medium text-[var(--accent)]">
            <Sparkles size={13} />
            Discover what comes next
          </div>

          <h1 className="mb-4 text-4xl font-semibold tracking-tight text-[var(--text-h)] sm:text-5xl">
            Explore forecasts.
            <span className="block">Find your next insight.</span>
          </h1>

          <p className="max-w-xl text-sm leading-7 text-[var(--text)] sm:text-base">
            Explore questions about the future, compare community perspectives,
            and discover opportunities to build your forecasting reputation.
          </p>
        </motion.div>

        {/* Search */}
        <div className="mt-9 flex max-w-2xl items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] px-4 py-3.5 transition focus-within:border-[var(--accent-border)]">
          <Search size={19} className="shrink-0 text-[var(--text)]" />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search forecasts, topics or creators..."
            className="w-full bg-transparent text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)]"
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              className="cursor-pointer text-[var(--text)] transition hover:text-[var(--text-h)]"
              aria-label="Clear search"
            >
              <X size={17} />
            </button>
          )}
        </div>
      </section>

      {/* Category filters */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex gap-2 overflow-x-auto pb-3">
          {forecastCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition ${
                activeCategory === category
                  ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--accent)]'
                  : 'border-[var(--border)] text-[var(--text)] hover:border-[var(--accent-border)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Forecast results */}
      <section className="mx-auto max-w-7xl px-5 pb-20 pt-7 sm:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-[var(--text-h)]">
              {activeCategory === 'All'
                ? 'Discover forecasts'
                : activeCategory}
            </h2>

            <p className="mt-1 text-sm text-[var(--text)]">
              Explore questions and community perspectives.
            </p>
          </div>

          <span className="text-xs text-[var(--text)]">
            {filteredForecasts.length}{' '}
            {filteredForecasts.length === 1 ? 'forecast' : 'forecasts'} found
          </span>
        </div>

        {filteredForecasts.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {filteredForecasts.map((forecast, index) => {
              const selected = selections[forecast.id]

              return (
                <motion.article
                  key={forecast.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.04, 0.25),
                  }}
                  className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] transition duration-300 hover:-translate-y-1 hover:border-[var(--accent-border)]"
                >
                  {/* Image */}
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={forecast.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

                    <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-black/40 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      {forecast.category}
                    </span>

                    <span className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-[10px] text-white backdrop-blur-md">
                      <Clock3 size={11} />
                      {forecast.deadline}
                    </span>
                  </div>

                  {/* Card content */}
                  <div className="p-4">
                    <h3 className="min-h-[54px] text-base font-semibold leading-6 text-[var(--text-h)]">
                      {forecast.question}
                    </h3>

                    {/* Community consensus */}
                    <div className="mt-5">
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="text-[var(--text)]">
                          Community consensus
                        </span>

                        <span className="font-medium text-[var(--text-h)]">
                          {forecast.yesPercentage}% Yes
                        </span>
                      </div>

                      <div className="flex h-2 overflow-hidden rounded-full bg-[var(--border)]">
                        <div
                          className="rounded-full bg-[var(--accent)] transition-all"
                          style={{
                            width: `${forecast.yesPercentage}%`,
                          }}
                        />

                        <div
                          className="bg-[#64746D]"
                          style={{
                            width: `${forecast.noPercentage}%`,
                          }}
                        />
                      </div>

                      <div className="mt-2 flex justify-between text-[11px]">
                        <span className="text-[var(--accent)]">
                          Yes {forecast.yesPercentage}%
                        </span>

                        <span className="text-[var(--text)]">
                          No {forecast.noPercentage}%
                        </span>
                      </div>
                    </div>

                    {/* Yes / No selection */}
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleSelection(forecast.id, 'Yes')
                        }
                        className={`cursor-pointer rounded-xl border py-2.5 text-sm font-semibold transition ${
                          selected === 'Yes'
                            ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--accent)]'
                            : 'border-[var(--border)] text-[var(--text)] hover:border-[var(--accent-border)]'
                        }`}
                      >
                        Yes
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleSelection(forecast.id, 'No')
                        }
                        className={`cursor-pointer rounded-xl border py-2.5 text-sm font-semibold transition ${
                          selected === 'No'
                            ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--accent)]'
                            : 'border-[var(--border)] text-[var(--text)] hover:border-[var(--accent-border)]'
                        }`}
                      >
                        No
                      </button>
                    </div>

                    {selected && (
                      <p className="mt-2 text-center text-[11px] text-[var(--accent)]">
                        {selected} selected · Demo only, not submitted
                      </p>
                    )}

                    {/* Creator details */}
                    <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                      <div>
                        <p className="text-[10px] text-[var(--text)]">
                          Created by
                        </p>

                        <p className="mt-0.5 text-xs font-medium text-[var(--text-h)]">
                          {forecast.creator}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-[var(--text)]">
                        <Users size={14} />
                        {forecast.participants}
                      </div>
                    </div>
                  </div>
                </motion.article>
              )
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[var(--border)] px-5 py-16 text-center">
            <Search
              size={28}
              className="mx-auto mb-4 text-[var(--text)]"
            />

            <h3 className="text-lg font-semibold text-[var(--text-h)]">
              No forecasts found
            </h3>

            <p className="mt-2 text-sm text-[var(--text)]">
              Try another search term or choose a different category.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch('')
                setActiveCategory('All')
              }}
              className="mt-5 cursor-pointer text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Demo disclaimer */}
        <p className="mt-10 text-center text-xs leading-6 text-[var(--text)]">
          Forecasts, consensus percentages and participant counts shown here
          are illustrative demo data. Selecting Yes or No does not submit a
          forecast.
        </p>
      </section>

      <Footer />
    </main>
  )
}

export default ExplorePage
