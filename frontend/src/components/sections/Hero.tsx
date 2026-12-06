import { useEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flame,
  Globe2,
  Users,
  Gauge,
  SlidersHorizontal,
  Search,
  Menu,
  Trophy,
  Sparkles,
  ChartNoAxesCombined,
  CircleDot,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { forecasts, forecastCategories } from '../../data/forecasts'
import ActivityTicker from '../live-ticker/ActivityTicker'

const YES_COLOR = '#00A87D'
const NO_COLOR = '#EF4444'

const navigation = [
  { label: 'Trending', value: 'Trending' },
  ...forecastCategories.map((category) => ({
    label: category,
    value: category,
  })),
]

const chartMonths = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

const baseYes = [
  32, 38, 35, 43, 40, 47, 44, 53, 49, 57, 53,
  62, 58, 68, 64, 73, 68, 77, 73, 82, 78, 88,
]

const baseNo = [
  66, 61, 64, 58, 61, 54, 57, 50, 53, 46, 49,
  42, 45, 38, 41, 34, 37, 30, 33, 26, 29, 22,
]

type ProbabilityChartProps = {
  yesPercentage: number
  noPercentage: number
}

function ProbabilityChart({
  yesPercentage,
  noPercentage,
}: ProbabilityChartProps) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)

  const width = 560
  const height = 230

  const yesValues = useMemo(
    () =>
      baseYes.map((value) =>
        Math.max(
          0,
          Math.min(
            100,
            (value / baseYes[baseYes.length - 1]) * yesPercentage,
          ),
        ),
      ),
    [yesPercentage],
  )

  const noValues = useMemo(
    () =>
      baseNo.map((value) =>
        Math.max(
          0,
          Math.min(
            100,
            (value / baseNo[baseNo.length - 1]) * noPercentage,
          ),
        ),
      ),
    [noPercentage],
  )

  const getX = (index: number) =>
    (index / (yesValues.length - 1)) * width

  const getY = (value: number) =>
    height - (value / 100) * height

  const makePath = (values: number[]) =>
    values
      .map(
        (value, index) =>
          `${index === 0 ? 'M' : 'L'} ${getX(index)} ${getY(value)}`,
      )
      .join(' ')

  const handlePointerMove = (
    event: PointerEvent<SVGSVGElement>,
  ) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const relativeX = event.clientX - rect.left
    const percentage = Math.max(
      0,
      Math.min(1, relativeX / rect.width),
    )

    setHoverIndex(
      Math.round(percentage * (yesValues.length - 1)),
    )
  }

  const activeIndex = hoverIndex ?? yesValues.length - 1
  const activeX = getX(activeIndex)
  const activeYes = yesValues[activeIndex]
  const activeNo = noValues[activeIndex]

  const activeMonth =
    chartMonths[
      Math.min(
        chartMonths.length - 1,
        Math.floor(
          (activeIndex / (yesValues.length - 1)) *
            chartMonths.length,
        ),
      )
    ]

  const tooltipLeft = (activeX / width) * 100

  return (
    <div className="min-w-0">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#202923]">
            Probability history
          </p>
          <p className="mt-1 text-[10px] text-[#89928B]">
            {hoverIndex === null
              ? 'Move your cursor over the chart'
              : `${activeMonth} · Historical snapshot`}
          </p>
        </div>

        <div className="flex items-center gap-3 text-[10px]">
          <span className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: YES_COLOR }}
            />
            <span style={{ color: YES_COLOR }}>YES</span>
          </span>

          <span className="flex items-center gap-1.5">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: NO_COLOR }}
            />
            <span style={{ color: NO_COLOR }}>NO</span>
          </span>
        </div>
      </div>

      <div className="relative">
        {hoverIndex !== null && (
          <div
            className="pointer-events-none absolute top-1 z-10 min-w-[155px] rounded-lg border border-[#E5E2D9] bg-white p-3 shadow-xl"
            style={{
              left: `${tooltipLeft}%`,
              transform:
                tooltipLeft > 72
                  ? 'translateX(-100%)'
                  : tooltipLeft < 28
                    ? 'translateX(0)'
                    : 'translateX(-50%)',
            }}
          >
            <p className="mb-2 text-[10px] font-semibold text-[#68736C]">
              {activeMonth} · Market history
            </p>

            <div className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-[11px] text-[#68736C]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: YES_COLOR }}
                />
                YES
              </span>

              <strong
                className="text-sm tabular-nums"
                style={{ color: YES_COLOR }}
              >
                {activeYes.toFixed(1)}%
              </strong>
            </div>

            <div className="mt-1.5 flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-[11px] text-[#68736C]">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: NO_COLOR }}
                />
                NO
              </span>

              <strong
                className="text-sm tabular-nums"
                style={{ color: NO_COLOR }}
              >
                {activeNo.toFixed(1)}%
              </strong>
            </div>
          </div>
        )}

        <svg
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          className="h-[210px] w-full touch-pan-y overflow-visible sm:h-[245px]"
          role="img"
          aria-label="Illustrative probability history chart"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setHoverIndex(null)}
          onPointerDown={handlePointerMove}
        >
          {[0, 25, 50, 75, 100].map((value) => (
            <g key={value}>
              <line
                x1="0"
                y1={getY(value)}
                x2={width}
                y2={getY(value)}
                stroke="#A5B5AE"
                strokeOpacity="0.35"
                strokeDasharray="2 5"
              />

              <text
                x="550"
                y={getY(value) + 4}
                fill="#89928B"
                fontSize="11"
              >
                {value}%
              </text>
            </g>
          ))}

          <path
            d={makePath(yesValues)}
            fill="none"
            stroke={YES_COLOR}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />

          <path
            d={makePath(noValues)}
            fill="none"
            stroke={NO_COLOR}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />

          {hoverIndex !== null ? (
            <>
              <line
                x1={activeX}
                y1="0"
                x2={activeX}
                y2={height}
                stroke="#89928B"
                strokeDasharray="4 4"
              />

              <circle
                cx={activeX}
                cy={getY(activeYes)}
                r="5"
                fill={YES_COLOR}
                stroke="white"
                strokeWidth="2"
              />

              <circle
                cx={activeX}
                cy={getY(activeNo)}
                r="5"
                fill={NO_COLOR}
                stroke="white"
                strokeWidth="2"
              />
            </>
          ) : (
            <>
              <circle
                cx={getX(yesValues.length - 1)}
                cy={getY(yesPercentage)}
                r="5"
                fill={YES_COLOR}
              />

              <circle
                cx={getX(noValues.length - 1)}
                cy={getY(noPercentage)}
                r="5"
                fill={NO_COLOR}
              />
            </>
          )}

          <rect
            x="0"
            y="0"
            width={width}
            height={height}
            fill="transparent"
            pointerEvents="all"
          />
        </svg>
      </div>

      <div className="mt-2 flex justify-between pr-8 text-[10px] text-[#89928B]">
        {chartMonths.map((month) => (
          <span key={month}>{month}</span>
        ))}
      </div>

      <p className="mt-3 text-[10px] text-[#89928B]">
        Illustrative historical probabilities, not live market data.
      </p>
    </div>
  )
}

function CategoryNavigation({
  activeCategory,
  onChange,
}: {
  activeCategory: string
  onChange: (category: string) => void
}) {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scrollCategories = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current
    if (!container) return

    container.scrollBy({
      left: direction === 'left' ? -420 : 420,
      behavior: 'smooth',
    })
  }

  return (
    <div className="border-b border-[#E5E2D9] bg-[#F5F3ED]">
      <div className="mx-auto flex h-[54px] max-w-[1630px] items-center gap-2 px-4 sm:px-7 lg:px-10">
        <button
          type="button"
          onClick={() => scrollCategories('left')}
          aria-label="Scroll categories left"
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E5E2D9] bg-white text-[#68736C] transition hover:border-[#00A87D] hover:text-[#00A87D]"
        >
          <ChevronLeft size={17} />
        </button>

        <div
          ref={scrollContainerRef}
          className="flex min-w-0 flex-1 items-center gap-6 overflow-x-auto whitespace-nowrap scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <span className="flex shrink-0 items-center text-[#89928B]">
            <Bookmark size={15} />
          </span>

          {navigation.map((item) => {
            const active = activeCategory === item.value

            return (
              <button
                key={item.value}
                type="button"
                onClick={() => onChange(item.value)}
                className={`relative flex h-[46px] shrink-0 cursor-pointer items-center text-[13px] font-medium transition-colors ${
                  active
                    ? 'font-bold text-[#173E32]'
                    : 'text-[#77827A] hover:text-[#00A87D]'
                }`}
              >
                {item.label}

                {active && (
                  <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-[#00A87D]" />
                )}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollCategories('right')}
          aria-label="Scroll categories right"
          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E5E2D9] bg-white text-[#68736C] transition hover:border-[#00A87D] hover:text-[#00A87D]"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  )
}

function Leaderboard({
  creators,
}: {
  creators: {
    name: string
    forecasts: number
    participants: number
  }[]
}) {
  return (
    <section className="rounded-[18px] bg-white p-5">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <Trophy size={17} className="text-[#00A87D]" />
            <h2 className="text-base font-bold text-[#202923]">
              Leaderboard
            </h2>
          </div>
          <p className="mt-1 text-[11px] text-[#89928B]">
            Top forecast creators
          </p>
        </div>

        <Link
          to="/explore"
          className="flex items-center gap-1 text-[11px] font-semibold text-[#68736C] hover:text-[#00A87D]"
        >
          View all
          <ChevronRight size={14} />
        </Link>
      </div>

      <div className="mb-3 grid grid-cols-[25px_minmax(0,1fr)_auto] gap-2 text-[10px] font-medium text-[#A0A8A1]">
        <span>#</span>
        <span>Creator</span>
        <span>Forecasts</span>
      </div>

      <div className="space-y-1">
        {creators.length > 0 ? (
          creators.slice(0, 8).map((creator, index) => (
            <div
              key={creator.name}
              className="grid grid-cols-[25px_minmax(0,1fr)_auto] items-center gap-2 rounded-lg py-2.5"
            >
              <span
                className={`text-xs font-semibold ${
                  index < 3
                    ? 'text-[#00A87D]'
                    : 'text-[#A0A8A1]'
                }`}
              >
                {index + 1}
              </span>

              <div className="flex min-w-0 items-center gap-2">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAF5EF] text-[10px] font-bold text-[#008A66]">
                  {creator.name.charAt(0).toUpperCase()}
                </div>

                <span className="truncate text-[12px] font-semibold text-[#334039]">
                  {creator.name}
                </span>
              </div>

              <span className="text-[11px] font-semibold tabular-nums text-[#68736C]">
                {creator.forecasts}
              </span>
            </div>
          ))
        ) : (
          <p className="py-5 text-center text-xs text-[#89928B]">
            Creator rankings will appear here.
          </p>
        )}
      </div>

      <div className="mt-4 border-t border-[#EEECE6] pt-3">
        <p className="text-[10px] leading-5 text-[#89928B]">
          Preview ranking based on published forecasts. Reputation
          rankings will be connected to the PredictAM reputation system.
        </p>
      </div>
    </section>
  )
}

function Hero() {
  const [activeCategory, setActiveCategory] = useState('Trending')
  const [activeIndex, setActiveIndex] = useState(0)
  const [savedMarkets, setSavedMarkets] = useState<number[]>([])
  const [isPaused, setIsPaused] = useState(false)

  const markets = useMemo(() => {
    const sortedMarkets = [...forecasts].sort(
      (a, b) => b.participants - a.participants,
    )

    if (
      activeCategory === 'Trending' ||
      activeCategory === 'All'
    ) {
      return sortedMarkets
    }

    return sortedMarkets.filter(
      (item) => item.category === activeCategory,
    )
  }, [activeCategory])

  const market = markets.length
    ? markets[activeIndex % markets.length]
    : null

  useEffect(() => {
    setActiveIndex(0)
  }, [activeCategory])

  useEffect(() => {
    if (isPaused || markets.length <= 1) return

    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % markets.length)
    }, 10000)

    return () => window.clearInterval(interval)
  }, [isPaused, markets.length])

  const topics = useMemo(() => {
    const totals = new Map<string, number>()

    forecasts.forEach((item) => {
      totals.set(
        item.category,
        (totals.get(item.category) ?? 0) + item.participants,
      )
    })

    return Array.from(totals.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
  }, [])

  const creators = useMemo(() => {
    const totals = new Map<
      string,
      { forecasts: number; participants: number }
    >()

    forecasts.forEach((item) => {
      const name = item.creator || 'Community creator'
      const current = totals.get(name) ?? {
        forecasts: 0,
        participants: 0,
      }

      current.forecasts += 1
      current.participants += item.participants

      totals.set(name, current)
    })

    return Array.from(totals.entries())
      .map(([name, data]) => ({
        name,
        ...data,
      }))
      .sort((a, b) => b.forecasts - a.forecasts)
  }, [])

  const changeCategory = (category: string) => {
    setActiveCategory(category)
    setActiveIndex(0)
  }

  const nextMarket = () => {
    if (markets.length > 1) {
      setActiveIndex((current) => (current + 1) % markets.length)
    }
  }

  const previousMarket = () => {
    if (markets.length > 1) {
      setActiveIndex(
        (current) => (current - 1 + markets.length) % markets.length,
      )
    }
  }

  const toggleSaved = (id: number) => {
    setSavedMarkets((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )
  }

  const totalParticipants = forecasts.reduce(
    (total, item) => total + item.participants,
    0,
  )

  const mobileMarkets = markets.slice(0, 8)

  return (
    <section className="min-h-[650px] overflow-hidden bg-[#F5F3ED] px-3 pb-24 pt-2 sm:px-7 sm:pb-10 lg:px-10">
      <div className="mx-auto max-w-[1630px]">
        {/* DESKTOP CATEGORY NAVIGATION */}
        <div className="hidden md:block">
          <CategoryNavigation
            activeCategory={activeCategory}
            onChange={changeCategory}
          />
        </div>

        {/* LIVE ACTIVITY TICKER */}
        <div className="-mx-3 py-1 sm:-mx-7 sm:py-2 lg:-mx-10 lg:py-3">
          <ActivityTicker />
        </div>

        {/* MOBILE CATEGORY NAVIGATION */}
        <div className="-mx-3 mb-5 md:hidden">
          <CategoryNavigation
            activeCategory={activeCategory}
            onChange={changeCategory}
          />
        </div>

        {/* MOBILE FEATURED CAROUSEL */}
        <div className="mb-7 md:hidden">
          <div
            className="-mx-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            {markets.slice(0, 6).map((item, index) => (
              <motion.div
                key={item.id}
                whileTap={{ scale: 0.985 }}
                className="w-[88%] max-w-[440px] shrink-0 snap-center overflow-hidden rounded-[22px] border border-[#E5E2D9] bg-white"
              >
                <div className="p-4">
                  <Link
                    to={`/explore/${item.id}`}
                    className="flex items-start gap-3"
                  >
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-[#F1F0E9]">
                      <img
                        src={item.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#202923]">
                        {item.question}
                      </p>

                      <p className="mt-1 text-[11px] text-[#89928B]">
                        {item.category} · {item.deadline}
                      </p>
                    </div>
                  </Link>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p
                          className="text-xs font-semibold"
                          style={{ color: YES_COLOR }}
                        >
                          YES
                        </p>

                        <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#F1F0E9]">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${item.yesPercentage}%`,
                              backgroundColor: YES_COLOR,
                            }}
                          />
                        </div>
                      </div>

                      <span
                        className="rounded-lg px-3 py-2 text-sm font-bold tabular-nums"
                        style={{
                          backgroundColor: 'rgba(0, 168, 125, 0.09)',
                          color: YES_COLOR,
                        }}
                      >
                        {item.yesPercentage}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p
                          className="text-xs font-semibold"
                          style={{ color: NO_COLOR }}
                        >
                          NO
                        </p>

                        <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#F1F0E9]">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${item.noPercentage}%`,
                              backgroundColor: NO_COLOR,
                            }}
                          />
                        </div>
                      </div>

                      <span
                        className="rounded-lg px-3 py-2 text-sm font-bold tabular-nums"
                        style={{
                          backgroundColor: 'rgba(239, 68, 68, 0.08)',
                          color: NO_COLOR,
                        }}
                      >
                        {item.noPercentage}%
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#EEECE6] pt-3 text-[11px] text-[#89928B]">
                    <span>
                      {item.participants.toLocaleString()} participants
                    </span>

                    <span className="flex items-center gap-1">
                      <Flame size={12} className="text-[#00A87D]" />
                      {index === 0 ? 'Trending' : item.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-3 flex justify-center gap-1.5">
            {markets.slice(0, 6).map((item, index) => (
              <span
                key={item.id}
                className={`h-1.5 rounded-full ${
                  index === 0
                    ? 'w-7 bg-[#00A87D]'
                    : 'w-1.5 bg-[#DCDDD5]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* MOBILE ALL MARKETS */}
        <div className="mb-8 md:hidden">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-[#202923]">
              All markets
            </h2>

            <Link
              to="/explore"
              aria-label="Filter markets"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#68736C] transition hover:bg-white"
            >
              <SlidersHorizontal size={19} />
            </Link>
          </div>

          <div className="space-y-3">
            {mobileMarkets.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-[17px] border border-[#E5E2D9] bg-white"
              >
                <div className="p-3.5">
                  <div className="flex items-start gap-3">
                    <Link
                      to={`/explore/${item.id}`}
                      className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-[#F1F0E9]"
                    >
                      <img
                        src={item.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <Link
                      to={`/explore/${item.id}`}
                      className="min-w-0 flex-1"
                    >
                      <div className="mb-1 flex items-center gap-2">
                        <span className="text-[10px] font-semibold text-[#008A66]">
                          {item.category}
                        </span>

                        {item.id === markets[0]?.id && (
                          <span className="flex items-center gap-1 text-[9px] font-bold text-[#008A66]">
                            <Flame size={10} />
                            TRENDING
                          </span>
                        )}
                      </div>

                      <h3 className="line-clamp-2 text-[13px] font-semibold leading-snug text-[#202923]">
                        {item.question}
                      </h3>
                    </Link>

                    <button
                      onClick={() => toggleSaved(item.id)}
                      aria-label="Save market"
                      className={`shrink-0 p-1 ${
                        savedMarkets.includes(item.id)
                          ? 'text-[#00A87D]'
                          : 'text-[#89928B]'
                      }`}
                    >
                      <Bookmark
                        size={17}
                        fill={
                          savedMarkets.includes(item.id)
                            ? 'currentColor'
                            : 'none'
                        }
                      />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] text-[#89928B]">
                        {item.deadline}
                      </p>

                      <p
                        className="mt-1 text-xs font-bold tabular-nums"
                        style={{ color: YES_COLOR }}
                      >
                        {item.yesPercentage}%{' '}
                        <span className="font-normal text-[#89928B]">
                          YES
                        </span>
                      </p>
                    </div>

                    <Link
                      to={`/explore/${item.id}`}
                      className="min-w-[68px] rounded-lg px-3 py-2 text-center text-xs font-bold"
                      style={{
                        backgroundColor: 'rgba(0, 168, 125, 0.09)',
                        color: YES_COLOR,
                      }}
                    >
                      Yes
                    </Link>

                    <Link
                      to={`/explore/${item.id}`}
                      className="min-w-[68px] rounded-lg px-3 py-2 text-center text-xs font-bold"
                      style={{
                        backgroundColor: 'rgba(239, 68, 68, 0.08)',
                        color: NO_COLOR,
                      }}
                    >
                      No
                    </Link>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[#EEECE6] pt-3 text-[10px] text-[#89928B]">
                    <span className="flex items-center gap-1">
                      <Users size={11} />
                      {item.participants.toLocaleString()} participants
                    </span>

                    <span className="flex items-center gap-1">
                      <Clock3 size={11} />
                      {item.deadline}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/explore"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E2D9] bg-white py-3 text-xs font-bold text-[#334039] transition hover:border-[#00A87D]"
          >
            Explore all markets
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* DESKTOP FEATURED AREA */}
        <div className="hidden grid-cols-1 items-start gap-6 md:grid xl:grid-cols-[minmax(0,1fr)_350px]">
          {/* LEFT COLUMN */}
          <div
            className="min-w-0"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={(event) => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget as Node | null,
                )
              ) {
                setIsPaused(false)
              }
            }}
          >
            {market ? (
              <AnimatePresence mode="wait">
                <motion.div
                  key={market.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden rounded-[20px] border border-[#E5E2D9] bg-white"
                >
                  <div className="flex flex-col gap-5 p-5 sm:p-6 lg:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="h-[58px] w-[58px] shrink-0 overflow-hidden rounded-xl border border-[#E5E2D9] bg-[#F1F0E9]">
                          <img
                            src={market.image}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="min-w-0">
                          <div className="mb-1.5 flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-[#EAF5EF] px-2 py-1 text-[10px] font-bold text-[#008A66]">
                              {market.category}
                            </span>

                            {activeCategory === 'Trending' && (
                              <span className="flex items-center gap-1 text-[10px] font-bold text-[#008A66]">
                                <Flame size={11} />
                                TRENDING
                              </span>
                            )}
                          </div>

                          <h1 className="text-lg font-bold leading-snug tracking-tight text-[#173E32] sm:text-xl lg:text-[25px]">
                            {market.question}
                          </h1>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <span className="hidden text-xs font-semibold text-[#68736C] sm:inline">
                          {activeIndex + 1} of {markets.length}
                        </span>

                        <button
                          onClick={previousMarket}
                          aria-label="Previous featured forecast"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E2D9] text-[#68736C] transition hover:border-[#00A87D] hover:text-[#008A66]"
                        >
                          <ArrowLeft size={15} />
                        </button>

                        <button
                          onClick={nextMarket}
                          aria-label="Next featured forecast"
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E5E2D9] text-[#68736C] transition hover:border-[#00A87D] hover:text-[#008A66]"
                        >
                          <ArrowRight size={15} />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(270px,0.78fr)_minmax(0,1.22fr)]">
                      <div className="min-w-0">
                        <div className="mb-4 flex items-center justify-between">
                          <p className="text-xs font-semibold text-[#68736C]">
                            Market outcomes
                          </p>

                          <span className="text-[10px] text-[#89928B]">
                            Current probability
                          </span>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className="text-sm font-semibold"
                              style={{ color: YES_COLOR }}
                            >
                              YES
                            </span>

                            <span
                              className="text-[25px] font-bold tabular-nums"
                              style={{ color: YES_COLOR }}
                            >
                              {market.yesPercentage}%
                            </span>
                          </div>

                          <div className="h-2 overflow-hidden rounded-full bg-[#F1F0E9]">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${market.yesPercentage}%`,
                                backgroundColor: YES_COLOR,
                              }}
                            />
                          </div>

                          <div className="flex items-center justify-between gap-3 pt-2">
                            <span
                              className="text-sm font-semibold"
                              style={{ color: NO_COLOR }}
                            >
                              NO
                            </span>

                            <span
                              className="text-[23px] font-bold tabular-nums"
                              style={{ color: NO_COLOR }}
                            >
                              {market.noPercentage}%
                            </span>
                          </div>

                          <div className="h-2 overflow-hidden rounded-full bg-[#F1F0E9]">
                            <div
                              className="h-full rounded-full transition-all duration-500"
                              style={{
                                width: `${market.noPercentage}%`,
                                backgroundColor: NO_COLOR,
                              }}
                            />
                          </div>
                        </div>

                        <div className="mt-7 grid grid-cols-2 gap-3">
                          <div className="rounded-xl border border-[#EEECE6] bg-[#FAF9F6] p-3">
                            <div className="mb-2 flex items-center gap-1.5 text-[10px] text-[#89928B]">
                              <Users size={12} />
                              Participants
                            </div>

                            <p className="text-lg font-bold tabular-nums text-[#202923]">
                              {market.participants.toLocaleString()}
                            </p>
                          </div>

                          <div className="rounded-xl border border-[#EEECE6] bg-[#FAF9F6] p-3">
                            <div className="mb-2 flex items-center gap-1.5 text-[10px] text-[#89928B]">
                              <Clock3 size={12} />
                              Market ends
                            </div>

                            <p className="text-sm font-bold text-[#202923]">
                              {market.deadline}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-2">
                          <span className="text-[11px] text-[#89928B]">
                            Created by
                          </span>

                          <span className="text-xs font-semibold text-[#334039]">
                            {market.creator}
                          </span>
                        </div>
                      </div>

                      <div className="min-w-0 border-t border-[#EEECE6] pt-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                        <ProbabilityChart
                          yesPercentage={market.yesPercentage}
                          noPercentage={market.noPercentage}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEECE6] px-5 py-4 sm:px-7">
                    <div className="flex items-center gap-2 text-xs text-[#89928B]">
                      <span className="h-2 w-2 rounded-full bg-[#00A87D]" />
                      <span>Featured forecast</span>
                    </div>

                    <Link
                      to={`/explore/${market.id}`}
                      className="group inline-flex items-center gap-2 rounded-lg bg-[#00A87D] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#008A66]"
                    >
                      View analysis
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            ) : (
              <div className="rounded-2xl border border-[#E5E2D9] bg-white p-10 text-center">
                <p className="font-semibold text-[#202923]">
                  No forecasts available
                </p>
                <p className="mt-2 text-sm text-[#89928B]">
                  Try another category to discover forecasts.
                </p>
              </div>
            )}

            {/* CAROUSEL CONTROLS */}
            {markets.length > 1 && (
              <div className="mt-5 flex items-center justify-between gap-4">
                <button
                  onClick={previousMarket}
                  className="flex min-w-0 items-center gap-2 text-xs font-semibold text-[#89928B] transition hover:text-[#008A66]"
                >
                  <ArrowLeft size={15} />
                  <span className="hidden truncate sm:inline">
                    Previous forecast
                  </span>
                </button>

                <div className="flex shrink-0 items-center gap-1.5">
                  {markets.slice(0, 12).map((item, index) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Show forecast ${index + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        index === activeIndex
                          ? 'w-7 bg-[#00A87D]'
                          : 'w-1.5 bg-[#DCDDD5] hover:bg-[#89928B]'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextMarket}
                  className="flex min-w-0 items-center gap-2 text-xs font-semibold text-[#89928B] transition hover:text-[#008A66]"
                >
                  <span className="hidden truncate sm:inline">
                    Next forecast
                  </span>
                  <ArrowRight size={15} />
                </button>
              </div>
            )}

            {/* DESKTOP DISCOVERY */}
            <div className="mt-8">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Sparkles size={17} className="text-[#00A87D]" />
                    <h2 className="text-lg font-bold text-[#202923]">
                      Explore forecasts
                    </h2>
                  </div>
                  <p className="mt-1 text-xs text-[#89928B]">
                    Discover what the community is forecasting
                  </p>
                </div>

                <Link
                  to="/explore"
                  className="flex items-center gap-1 text-xs font-semibold text-[#68736C] hover:text-[#008A66]"
                >
                  View all
                  <ArrowUpRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">
                {markets.slice(0, 6).map((item) => (
                  <Link
                    key={item.id}
                    to={`/explore/${item.id}`}
                    className="group overflow-hidden rounded-[16px] border border-[#E5E2D9] bg-white transition hover:-translate-y-0.5 hover:border-[#B6D8C7] hover:shadow-[0_8px_25px_rgba(32,41,35,0.05)]"
                  >
                    <div className="flex items-start gap-3 p-4">
                      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-[#F1F0E9]">
                        <img
                          src={item.image}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-semibold text-[#008A66]">
                          {item.category}
                        </p>

                        <h3 className="mt-1 line-clamp-2 text-[12px] font-semibold leading-snug text-[#334039] group-hover:text-[#008A66]">
                          {item.question}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#EEECE6] px-4 py-3">
                      <span className="text-[10px] text-[#89928B]">
                        {item.participants.toLocaleString()} participants
                      </span>

                      <span
                        className="text-xs font-bold tabular-nums"
                        style={{ color: YES_COLOR }}
                      >
                        {item.yesPercentage}% YES
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDEBAR - DESKTOP ONLY */}
          <aside className="flex flex-col gap-4">
            {/* NIGERIA FEATURE */}
            <Link
              to="/explore"
              className="group relative min-h-[165px] overflow-hidden rounded-[18px] bg-[#071C31] p-5 text-white transition hover:shadow-lg"
            >
              <div className="pointer-events-none absolute -right-12 -top-10 h-44 w-44 rounded-full bg-[#00A87D]/20 blur-[50px]" />

              <div className="relative z-10 max-w-[220px]">
                <div className="mb-3 flex items-center gap-2">
                  <Globe2 size={15} className="text-[#8AE5C5]" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#A6C8C0]">
                    Featured collection
                  </span>
                </div>

                <h3 className="text-xl font-bold leading-tight">
                  Nigeria 2027 Elections
                </h3>

                <p className="mt-1 text-xs leading-5 text-[#B6C5D1]">
                  Candidates, forecasts, news and community analysis.
                </p>

                <span className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-[11px] font-bold text-[#071C31] transition group-hover:bg-[#DDF7EC]">
                  Explore collection
                  <ArrowUpRight size={13} />
                </span>
              </div>

              <div className="pointer-events-none absolute -bottom-10 -right-6 flex h-36 w-36 items-center justify-center rounded-full border border-white/10">
                <div className="h-28 w-28 rounded-full border border-dashed border-white/20" />
                <div className="absolute h-20 w-20 rounded-full border border-white/20" />
                <div className="absolute h-12 w-12 rounded-full bg-[#00A87D]/20 blur-xl" />
              </div>
            </Link>

            {/* LEADERBOARD */}
            <Leaderboard creators={creators} />

            {/* HOT TOPICS */}
            <section className="rounded-[18px] border border-[#E5E2D9] bg-white p-5">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Flame size={17} className="text-[#E79B38]" />
                  <h3 className="text-base font-bold text-[#202923]">
                    Hot topics
                  </h3>
                </div>

                <Link
                  to="/explore"
                  aria-label="Explore all topics"
                  className="text-[#89928B] transition hover:text-[#008A66]"
                >
                  <ChevronRight size={17} />
                </Link>
              </div>

              <div className="space-y-1">
                {topics.map(([topic, participants], index) => (
                  <button
                    key={topic}
                    onClick={() => changeCategory(topic)}
                    className="group flex w-full items-center gap-3 rounded-lg px-1 py-3 text-left transition hover:bg-[#FAF9F6]"
                  >
                    <span className="w-4 text-xs text-[#A0A8A1]">
                      {index + 1}
                    </span>

                    <span className="min-w-0 flex-1 truncate text-sm font-semibold text-[#334039]">
                      {topic}
                    </span>

                    <span className="shrink-0 text-[11px] tabular-nums text-[#89928B]">
                      {participants.toLocaleString()}
                    </span>

                    <ChevronRight
                      size={14}
                      className="shrink-0 text-[#A0A8A1] transition group-hover:translate-x-0.5 group-hover:text-[#00A87D]"
                    />
                  </button>
                ))}
              </div>

              <p className="mt-3 border-t border-[#EEECE6] pt-3 text-[10px] text-[#89928B]">
                Ranked by demo participant activity.
              </p>
            </section>

            {/* PLATFORM ACTIVITY */}
            <section className="rounded-[18px] border border-[#E5E2D9] bg-white p-5">
              <div className="mb-3 flex items-center gap-2">
                <ChartNoAxesCombined size={16} className="text-[#00A87D]" />
                <h3 className="text-sm font-bold text-[#202923]">
                  Platform overview
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#FAF9F6] p-3">
                  <p className="text-[10px] text-[#89928B]">
                    Forecasts
                  </p>
                  <p className="mt-1 text-xl font-bold tabular-nums text-[#202923]">
                    {forecasts.length}
                  </p>
                </div>

                <div className="rounded-xl bg-[#FAF9F6] p-3">
                  <p className="text-[10px] text-[#89928B]">
                    Participants
                  </p>
                  <p className="mt-1 text-xl font-bold tabular-nums text-[#202923]">
                    {totalParticipants.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#EEECE6] pt-3">
                <span className="flex items-center gap-1.5 text-[10px] text-[#89928B]">
                  <CircleDot size={12} className="text-[#00A87D]" />
                  Demo dataset
                </span>

                <span className="text-[10px] font-semibold text-[#68736C]">
                  PredictAM
                </span>
              </div>
            </section>
          </aside>
        </div>

        <p className="mt-7 hidden text-center text-[10px] text-[#A0A8A1] md:block">
          Forecast probabilities, historical chart values and activity previews
          are illustrative demo data, not live market information.
        </p>
      </div>

      {/* MOBILE FIXED BOTTOM NAVIGATION */}
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E5E2D9] bg-[#F5F3ED]/95 px-3 pb-[max(env(safe-area-inset-bottom),10px)] pt-2 backdrop-blur-xl md:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-4">
          <Link
            to="/"
            className="flex flex-col items-center gap-1 py-1 text-[#00A87D]"
          >
            <Gauge size={19} />
            <span className="text-[10px] font-semibold">Predict</span>
          </Link>

          <Link
            to="/explore"
            className="flex flex-col items-center gap-1 py-1 text-[#89928B]"
          >
            <SlidersHorizontal size={19} />
            <span className="text-[10px] font-medium">Markets</span>
          </Link>

          <Link
            to="/explore"
            className="flex flex-col items-center gap-1 py-1 text-[#89928B]"
          >
            <Search size={19} />
            <span className="text-[10px] font-medium">Search</span>
          </Link>

          <Link
            to="/explore"
            className="flex flex-col items-center gap-1 py-1 text-[#89928B]"
          >
            <Menu size={19} />
            <span className="text-[10px] font-medium">More</span>
          </Link>
        </div>
      </nav>
    </section>
  )
}

export default Hero