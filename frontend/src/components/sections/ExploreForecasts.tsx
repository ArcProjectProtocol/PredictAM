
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

function ExploreForecasts() {
  const navigate = useNavigate()

  const [activeCategory, setActiveCategory] = useState('All')
  const [savedForecasts, setSavedForecasts] = useState<string[]>([])

  const filteredForecasts = useMemo(() => {
    if (activeCategory === 'All') return forecasts.slice(0, 30)

    return forecasts
      .filter((forecast) => forecast.category === activeCategory)
      .slice(0, 6)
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
    <section className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#00A87D]/15 bg-[#00A87D]/10">
                <Flame size={14} className="text-[#00A87D]" />
              </span>

              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#00A87D]">
                Discover forecasts
              </span>
            </div>

            <h2 className="text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
              Explore the markets
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
              Discover questions worth thinking about. Make your forecast and
              build your reputation.
            </p>
          </div>

          <Link
            to="/explore"
            className="group inline-flex w-fit items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-800 transition hover:border-[#00A87D]/40 hover:bg-[#00A87D]/5"
          >
            Explore all
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Category filters */}
        <div className="mb-7 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ">
          {categories.map((category) => {
            const Icon = category.icon
            const isActive = activeCategory === category.name

            return (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`flex shrink-0 items-center gap-2 rounded-xl cursor-pointer hover:text-green-700 border px-3.5 py-2 text-xs font-medium transition ${
                  isActive
                    ? 'border-[#00A87D]/30 bg-[#00A87D]/10 text-[#008A66]'
                    : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:text-gray-900'
                }`}
              >
                <Icon size={14} />
                {category.name}
              </button>
            )
          })}
        </div>

        {/* Forecast cards */}
        {filteredForecasts.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredForecasts.map((forecast, index) => {
              const isSaved = savedForecasts.includes(String(forecast.id))

              const yesPercentage = Number(forecast.yesPercentage ?? 50)
              const noPercentage = Number(forecast.noPercentage ?? 50)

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
                    delay: index * 0.045,
                  }}
                  className="group relative flex min-w-0 flex-col rounded-2xl border border-gray-200 bg-white p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#00A87D]/30 hover:shadow-lg hover:shadow-gray-200/60"
                >
                  {/* Card top */}
                  <div className="flex items-start gap-3">
                    <Link
                      to={`/explore/forecast/${forecast.id}`}
                      className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-50"
                    >
                      <img
                        src={forecast.image}
                        alt=""
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="mb-1.5 flex items-center gap-2">
                        <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-[#008A66]">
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
                        className="line-clamp-2 text-[13px] font-semibold leading-[1.45] text-[#111827] transition hover:text-[#008A66]"
                      >
                        {forecast.question}
                      </Link>
                    </div>

                    <button
                      onClick={() => toggleSaved(String(forecast.id))}
                      aria-label={
                        isSaved ? 'Remove bookmark' : 'Bookmark forecast'
                      }
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition ${
                        isSaved
                          ? 'border-[#00A87D]/30 bg-[#00A87D]/10 text-[#008A66]'
                          : 'border-transparent text-gray-400 hover:border-gray-200 hover:text-gray-700'
                      }`}
                    >
                      <Bookmark
                        size={14}
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  {/* Sentiment */}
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

                    <div className="mb-2 flex h-1.5 overflow-hidden rounded-full bg-gray-100">
                      <div
                        className="rounded-full bg-[#00A87D] transition-all"
                        style={{ width: `${yesPercentage}%` }}
                      />
                      <div
                        className="rounded-full bg-red-500 transition-all"
                        style={{ width: `${noPercentage}%` }}
                      />
                    </div>

                    {/* YES / NO */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() =>
                          handleForecastChoice(String(forecast.id), 'yes')
                        }
                        className="flex items-center justify-between rounded-lg border  cursor-pointer border-[#00A87D]/15 bg-[#00A87D]/[0.06] px-2.5 py-2 transition hover:border-[#00A87D]/40 hover:bg-[#00A87D]/[0.12]"
                      >
                        <span className="text-[11px] font-semibold text-[#008A66]">
                          YES
                        </span>
                        <span className="text-xs font-bold tabular-nums text-gray-900">
                          {yesPercentage}%
                        </span>
                      </button>

                      <button
                        onClick={() =>
                          handleForecastChoice(String(forecast.id), 'no')
                        }
                        className="flex items-center justify-between rounded-lg  cursor-pointer border border-red-500/15 bg-red-50 px-2.5 py-2 transition hover:border-red-500/40 hover:bg-red-100"
                      >
                        <span className="text-[11px] font-semibold text-red-500">
                          NO
                        </span>
                        <span className="text-xs font-bold tabular-nums text-gray-900">
                          {noPercentage}%
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Crypto options */}
                  {isCrypto && (
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {cryptoOptions.map((option) => {
                        const Icon = option.icon

                        return (
                          <button
                            key={option.symbol}
                            onClick={() =>
                              handleCryptoChoice(
                                option.id,
                                'yes',
                                option.symbol,
                              )
                            }
                            className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-2.5 py-2 text-left transition hover:border-[#00A87D]/30 hover:bg-[#00A87D]/5"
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

                  {/* Card footer */}
                  <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-3">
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
                      className="inline-flex items-center gap-1 text-[10px] font-semibold text-gray-500 transition hover:text-[#008A66]"
                    >
                      View market
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </motion.article>
              )
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 py-14 text-center">
            <Sparkles size={22} className="mx-auto mb-3 text-gray-400" />
            <p className="text-sm font-medium text-gray-900">
              No forecasts in this category yet
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Try another category to discover more forecasts.
            </p>
          </div>
        )}

        {/* Bottom link */}
        <div className="mt-7 flex justify-center">
          <Link
            to="/explore"
            className="group inline-flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-600 transition hover:border-[#00A87D]/30 hover:text-[#008A66]"
          >
            Discover more forecasts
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
