
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Clock3,
  Flame,
  Sparkles,
  TrendingUp,
  Users,
  Bitcoin,
  Trophy,
  BriefcaseBusiness,
  Globe2,
  Cpu,
  Landmark,
  ChartNoAxesCombined,
} from 'lucide-react'

import { forecasts } from '../../data/forecasts'

type Direction = 'yes' | 'no'

const categories = [
  { name: 'All', icon: Sparkles },
  { name: 'AI & Technology', icon: Cpu },
  { name: 'Crypto & Finance', icon: Bitcoin },
  { name: 'Politics', icon: Landmark },
  { name: 'Sports', icon: Trophy },
  { name: 'Business', icon: BriefcaseBusiness },
  { name: 'World', icon: Globe2 },
]

const cryptoOptions = [
  {
    id: '10',
    symbol: 'BTC',
    icon: Bitcoin,
    color: 'text-orange-500',
    bg: 'bg-orange-50',
  },
  {
    id: '11',
    symbol: 'ETH',
    icon: ChartNoAxesCombined,
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
  },
]

const YES_COLOR = '#00A87D'
const NO_COLOR = '#EF4444'
const ARC_NAVY = '#052449'

function ExploreForecasts() {
  const navigate = useNavigate()

  const [activeCategory, setActiveCategory] = useState('All')
  const [savedForecasts, setSavedForecasts] = useState<string[]>([])

  const filteredForecasts = useMemo(() => {
    const matchingForecasts =
      activeCategory === 'All'
        ? forecasts
        : forecasts.filter(
            (forecast) => forecast.category === activeCategory,
          )

    return matchingForecasts.slice(0, 12)
  }, [activeCategory])

  const toggleSaved = (id: string) => {
    setSavedForecasts((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )
  }

  const handleForecastChoice = (
    forecastId: string,
    direction: Direction,
  ) => {
    navigate(`/explore/forecast/${forecastId}`, {
      state: {
        selectedSide: direction.toUpperCase(),
      },
    })
  }

  const handleCryptoChoice = (
    forecastId: string,
    direction: Direction,
    symbol: string,
  ) => {
    navigate(`/explore/forecast/${forecastId}`, {
      state: {
        selectedSide: direction.toUpperCase(),
        selectedOption: symbol,
      },
    })
  }

  return (
    <section className="relative overflow-hidden  py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* SECTION HEADING */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#052449]/15 bg-[#052449]/[0.07]">
                <Flame size={14} className="text-[#052449]" />
              </span>

              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#052449]">
                Discover forecasts
              </span>
            </div>

            <h2 className="text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
              Explore the markets
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
              Discover questions worth thinking about. Make your forecast
              and build your reputation.
            </p>
          </div>

          <Link
            to="/explore"
            className="group inline-flex w-fit items-center gap-2 rounded-xl border border-[#D8D5CC] bg-[#F5F1E8] px-4 py-2.5 text-sm font-medium text-gray-800 transition hover:border-[#052449]/30 hover:bg-[#E7E2D7]"
          >
            Explore all
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="mb-7 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => {
            const Icon = category.icon
            const isActive = activeCategory === category.name

            return (
              <button
                key={category.name}
                type="button"
                onClick={() => setActiveCategory(category.name)}
                className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                  isActive
                    ? 'border-[#052449]/20 bg-[#052449] text-white'
                    : 'border-[#D8D5CC] bg-[#F5F1E8] text-gray-500 hover:border-[#052449]/30 hover:bg-[#E7E2D7] hover:text-gray-900'
                }`}
              >
                <Icon size={14} />
                {category.name}
              </button>
            )
          })}
        </div>

        {/* FORECAST CARDS */}
        {filteredForecasts.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredForecasts.map((forecast, index) => {
              const isSaved = savedForecasts.includes(String(forecast.id))

              const yesPercentage = Math.min(
                100,
                Math.max(0, Number(forecast.yesPercentage ?? 50)),
              )

              const noPercentage = Math.min(
                100,
                Math.max(0, Number(forecast.noPercentage ?? 50)),
              )

              const isCrypto =
                forecast.category === 'Crypto & Finance' &&
                ['10', '11'].includes(String(forecast.id))

              return (
                <motion.article
                  key={forecast.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: (index % 4) * 0.045,
                  }}
                  className="group relative flex min-w-0 flex-col rounded-2xl border border-[#D8D5CC] bg-[#F5F1E8] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#052449]/30 hover:shadow-lg hover:shadow-[#020D25]/[0.07]"
                >
                  {/* CARD TOP */}
                  <div className="flex items-start gap-3">
                    <Link
                      to={`/explore/forecast/${forecast.id}`}
                      className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#E7E2D7] bg-[#E7E2D7]"
                    >
                      <img
                        src={forecast.image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="mb-1.5 flex items-center gap-2">
                        <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-[#052449]">
                          {forecast.category}
                        </span>

                        {index === 0 && (
                          <span className="flex shrink-0 items-center gap-1 rounded-md bg-orange-50 px-1.5 py-0.5 text-[9px] font-semibold text-orange-600">
                            <Flame size={10} />
                            HOT
                          </span>
                        )}
                      </div>

                      <Link
                        to={`/explore/forecast/${forecast.id}`}
                        className="line-clamp-2 text-[13px] font-semibold leading-[1.45] text-[#111827] transition hover:text-[#052449]"
                      >
                        {forecast.question}
                      </Link>
                    </div>

                    {/* BOOKMARK */}
                    <button
                      type="button"
                      onClick={() => toggleSaved(String(forecast.id))}
                      aria-label={
                        isSaved ? 'Remove bookmark' : 'Bookmark forecast'
                      }
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition ${
                        isSaved
                          ? 'border-[#052449]/20 bg-[#052449]/[0.08] text-[#052449]'
                          : 'border-transparent text-gray-400 hover:border-[#D8D5CC] hover:bg-[#E7E2D7] hover:text-gray-700'
                      }`}
                    >
                      <Bookmark
                        size={14}
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  {/* SENTIMENT */}
                  <div className="mt-4">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400">
                        Current sentiment
                      </span>

                      <span className="flex items-center gap-1 text-[10px] text-gray-400">
                        <TrendingUp size={11} />
                        Forecast split
                      </span>
                    </div>

                    {/* SENTIMENT BAR */}
                    <div className="mb-2 flex h-1.5 overflow-hidden rounded-full bg-[#E7E2D7]">
                      <div
                        className="rounded-full transition-all"
                        style={{
                          width: `${yesPercentage}%`,
                          backgroundColor: YES_COLOR,
                        }}
                      />
                      <div
                        className="rounded-full transition-all"
                        style={{
                          width: `${noPercentage}%`,
                          backgroundColor: NO_COLOR,
                        }}
                      />
                    </div>

                    {/* YES / NO */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleForecastChoice(String(forecast.id), 'yes')
                        }
                        className="flex cursor-pointer items-center justify-between rounded-lg border border-[#00A87D]/20 bg-[#00A87D]/[0.07] px-2.5 py-2 transition hover:border-[#00A87D]/40 hover:bg-[#00A87D]/[0.13]"
                      >
                        <span className="text-[11px] font-semibold text-[#008A66]">
                          YES
                        </span>

                        <span className="text-xs font-bold tabular-nums text-gray-900">
                          {yesPercentage}%
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          handleForecastChoice(String(forecast.id), 'no')
                        }
                        className="flex cursor-pointer items-center justify-between rounded-lg border border-[#EF4444]/20 bg-[#EF4444]/[0.06] px-2.5 py-2 transition hover:border-[#EF4444]/40 hover:bg-[#EF4444]/[0.12]"
                      >
                        <span className="text-[11px] font-semibold text-[#EF4444]">
                          NO
                        </span>

                        <span className="text-xs font-bold tabular-nums text-gray-900">
                          {noPercentage}%
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* CRYPTO OPTIONS */}
                  {isCrypto && (
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {cryptoOptions.map((option) => {
                        const Icon = option.icon

                        return (
                          <button
                            key={option.symbol}
                            type="button"
                            onClick={() =>
                              handleCryptoChoice(
                                option.id,
                                'yes',
                                option.symbol,
                              )
                            }
                            className="flex items-center gap-2 rounded-lg border border-[#D8D5CC] bg-[#EDE9DF] px-2.5 py-2 text-left transition hover:border-[#052449]/30 hover:bg-[#E7E2D7]"
                          >
                            <span
                              className={`flex h-6 w-6 items-center justify-center rounded-md ${option.bg}`}
                            >
                              <Icon size={13} className={option.color} />
                            </span>

                            <span className="text-[10px] font-semibold text-gray-600">
                              {option.symbol}
                            </span>

                            <ArrowUpRight
                              size={11}
                              className="ml-auto text-gray-400"
                            />
                          </button>
                        )
                      })}
                    </div>
                  )}

                  {/* CARD FOOTER */}
                  <div className="mt-3 flex items-center justify-between border-t border-[#E7E2D7] pt-3">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-[10px] text-gray-400">
                        <Users size={12} />
                        {forecast.participants ?? 0}
                      </span>

                      <span className="flex items-center gap-1 text-[10px] text-gray-400">
                        <Clock3 size={12} />
                        {forecast.deadline ?? 'Ongoing'}
                      </span>
                    </div>

                    <Link
                      to={`/explore/forecast/${forecast.id}`}
                      className="inline-flex items-center gap-1 text-[10px] font-semibold text-gray-500 transition hover:text-[#052449]"
                    >
                      View forecast
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </motion.article>
              )
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#D8D5CC] bg-[#F5F1E8] py-14 text-center">
            <Sparkles size={22} className="mx-auto mb-3 text-gray-400" />

            <p className="text-sm font-medium text-gray-900">
              No forecasts in this category yet
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Try another category to discover more forecasts.
            </p>
          </div>
        )}

        {/* EXPLORE MORE */}
        <div className="mt-8 flex justify-center">
          <Link
            to="/explore"
            className="group inline-flex items-center gap-2 rounded-xl bg-[#052449] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_12px_rgba(2,13,37,0.12)] transition hover:-translate-y-0.5 hover:bg-[#082F52] hover:shadow-[0_7px_18px_rgba(2,13,37,0.18)]"
          >
            Explore more forecasts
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
