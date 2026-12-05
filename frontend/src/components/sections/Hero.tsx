
import { useEffect, useMemo, useState } from 'react'
import type { PointerEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  ChevronRight,
  Clock3,
  Flame,
  Globe2,
  Layers3,
  Radio,
  Users,
  Zap,
  Gauge,
  SlidersHorizontal,
  Search,
  Menu,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { forecasts } from '../../data/forecasts'

const YES_COLOR = '#00D6A0'
const NO_COLOR = '#EF4444'

const navigation = [
  { label: 'Trending', value: 'Trending' },
  { label: 'Politics', value: 'Politics & World' },
  { label: 'Sports', value: 'Sports' },
  { label: 'Crypto', value: 'Crypto & Finance' },
  { label: 'Technology', value: 'Technology' },
  { label: 'Business', value: 'Business' },
  { label: 'Science', value: 'Science' },
  { label: 'Environment', value: 'Environment' },
  { label: 'Culture', value: 'Entertainment' },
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
          <p className="text-xs font-semibold text-[var(--text-h)]">
            Probability history
          </p>
          <p className="mt-1 text-[10px] text-[var(--text)]">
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
            className="pointer-events-none absolute top-1 z-10 min-w-[155px] rounded-lg border border-[var(--border)] bg-[var(--card-bg)] p-3 shadow-xl"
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
            <p className="mb-2 text-[10px] font-semibold text-[var(--text)]">
              {activeMonth} · Market history
            </p>

            <div className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-[11px] text-[var(--text)]">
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
              <span className="flex items-center gap-1.5 text-[11px] text-[var(--text)]">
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
          aria-label="Interactive demo probability history chart"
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
                stroke="currentColor"
                strokeOpacity="0.10"
                strokeDasharray="2 5"
              />

              <text
                x="550"
                y={getY(value) + 4}
                fill="currentColor"
                opacity="0.55"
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
                stroke="currentColor"
                strokeOpacity="0.55"
                strokeDasharray="4 4"
              />

              <circle
                cx={activeX}
                cy={getY(activeYes)}
                r="5"
                fill={YES_COLOR}
                stroke="var(--card-bg)"
                strokeWidth="2"
              />

              <circle
                cx={activeX}
                cy={getY(activeNo)}
                r="5"
                fill={NO_COLOR}
                stroke="var(--card-bg)"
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

      <div className="mt-2 flex justify-between pr-8 text-[10px] text-[var(--text)]">
        {chartMonths.map((month) => (
          <span key={month}>{month}</span>
        ))}
      </div>

      <p className="mt-3 text-[10px] text-[var(--text)]">
        Illustrative historical probabilities, not live market data.
      </p>
    </div>
  )
}

function Hero() {
  const [activeCategory, setActiveCategory] = useState('Trending')
  const [activeIndex, setActiveIndex] = useState(0)
  const [savedMarkets, setSavedMarkets] = useState<number[]>([])
  const [isPaused, setIsPaused] = useState(false)

  const markets = useMemo(() => {
    return (
      activeCategory === 'Trending'
        ? [...forecasts].sort(
            (a, b) => b.participants - a.participants,
          )
        : forecasts
            .filter((item) => item.category === activeCategory)
            .sort((a, b) => b.participants - a.participants)
    )
  }, [activeCategory])

  const market = markets.length
    ? markets[activeIndex % markets.length]
    : null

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
    <section className="min-h-[650px] overflow-hidden px-3 pb-24 pt-2 sm:px-7 sm:pb-10 lg:px-10">
      <div className="mx-auto max-w-[1630px]">

        {/* MOBILE TOP NAVIGATION */}
        <div className="mb-4 border-b border-[var(--border)] pb-3 md:hidden">
          <div className="mb-4 flex items-center justify-between" />

          <div className="-mx-3 flex gap-5 overflow-x-auto px-3 scrollbar-hide">
            {[
              { label: 'Trending', value: 'Trending' },
              { label: 'Combos', value: 'Trending' },
              { label: 'Breaking', value: 'Trending' },
              { label: 'New', value: 'Trending' },
              { label: 'Live', value: 'Trending' },
              ...navigation.slice(1),
            ].map((item, index) => (
              <button
                key={`${item.label}-${index}`}
                onClick={() => changeCategory(item.value)}
                className={`relative shrink-0 whitespace-nowrap pb-2 text-[13px] font-semibold ${
                  activeCategory === item.value && item.label === 'Trending'
                    ? 'text-[var(--text-h)]'
                    : 'text-[var(--text)]'
                }`}
              >
                {item.label === 'Live' && (
                  <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-red-500" />
                )}

                {item.label}

                {activeCategory === item.value && item.label === 'Trending' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-[var(--accent)]" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* MOBILE FEATURED CAROUSEL */}
        <div className="mb-7 md:hidden">
          <div
            className="-mx-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 pb-2 scrollbar-hide"
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            {markets.slice(0, 6).map((item, index) => (
              <motion.div
                key={item.id}
                whileTap={{ scale: 0.985 }}
                className="w-[88%] max-w-[440px] shrink-0 snap-center overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--card-bg)]"
              >
                <div className="p-4">
                  <Link
                    to={`/explore/${item.id}`}
                    className="flex items-start gap-3"
                  >
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-[var(--social-bg)]">
                      <img
                        src={item.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-[var(--text-h)]">
                        {item.question}
                      </p>

                      <p className="mt-1 text-[11px] text-[var(--text)]">
                        {item.deadline}
                      </p>
                    </div>
                  </Link>

                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold" style={{ color: YES_COLOR }}>
                          YES
                        </p>

                        <div className="mt-2 h-1 overflow-hidden rounded-full bg-[var(--social-bg)]">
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
                          backgroundColor: 'rgba(0, 214, 160, 0.10)',
                          color: YES_COLOR,
                        }}
                      >
                        {item.yesPercentage}%
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold" style={{ color: NO_COLOR }}>
                          NO
                        </p>

                        <div className="mt-2 h-1 overflow-hidden rounded-full bg-[var(--social-bg)]">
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
                          backgroundColor: 'rgba(239, 68, 68, 0.10)',
                          color: NO_COLOR,
                        }}
                      >
                        {item.noPercentage}%
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-[11px] text-[var(--text)]">
                    <span>
                      {item.participants.toLocaleString()} participants
                    </span>

                    <span className="flex items-center gap-1">
                      <Flame size={12} className="text-[var(--accent)]" />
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
                    ? 'w-7 bg-[var(--accent)]'
                    : 'w-1.5 bg-[var(--border)]'
                }`}
              />
            ))}
          </div>
        </div>

        {/* MOBILE ALL MARKETS */}
        <div className="mb-8 md:hidden">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight text-[var(--text-h)]">
              All markets
            </h2>

            <Link
              to="/explore"
              aria-label="Filter markets"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--text)] transition hover:bg-[var(--social-bg)]"
            >
              <SlidersHorizontal size={19} />
            </Link>
          </div>

          <div className="-mx-3 mb-4 flex gap-2 overflow-x-auto px-3 pb-1 scrollbar-hide">
            {[
              { label: 'All', value: 'Trending' },
              ...navigation.filter((item) => item.value !== 'Trending'),
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => changeCategory(item.value)}
                className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                  activeCategory === item.value
                    ? 'bg-[var(--social-bg)] text-[var(--text-h)]'
                    : 'text-[var(--text)] hover:bg-[var(--social-bg)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {mobileMarkets.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-[17px] border border-[var(--border)] bg-[var(--card-bg)]"
              >
                <div className="p-3.5">
                  <div className="flex items-start gap-3">
                    <Link
                      to={`/explore/${item.id}`}
                      className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-[var(--social-bg)]"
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
                        <span className="text-[10px] font-semibold text-[var(--accent)]">
                          {item.category}
                        </span>

                        {item.id === markets[0]?.id && (
                          <span className="flex items-center gap-1 text-[9px] font-bold text-[var(--accent)]">
                            <Flame size={10} />
                            TRENDING
                          </span>
                        )}
                      </div>

                      <h3 className="line-clamp-2 text-[13px] font-semibold leading-snug text-[var(--text-h)]">
                        {item.question}
                      </h3>
                    </Link>

                    <button
                      onClick={() => toggleSaved(item.id)}
                      aria-label="Save market"
                      className={`shrink-0 p-1 ${
                        savedMarkets.includes(item.id)
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--text)]'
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
                      <p className="text-[11px] text-[var(--text)]">
                        {item.deadline}
                      </p>

                      <p className="mt-1 text-xs font-bold tabular-nums" style={{ color: YES_COLOR }}>
                        {item.yesPercentage}%{' '}
                        <span className="font-normal text-[var(--text)]">
                          YES
                        </span>
                      </p>
                    </div>

                    <Link
                      to={`/explore/${item.id}`}
                      className="min-w-[68px] rounded-lg px-3 py-2 text-center text-xs font-bold transition hover:brightness-110"
                      style={{
                        backgroundColor: 'rgba(0, 214, 160, 0.12)',
                        color: YES_COLOR,
                      }}
                    >
                      Yes
                    </Link>

                    <Link
                      to={`/explore/${item.id}`}
                      className="min-w-[68px] rounded-lg px-3 py-2 text-center text-xs font-bold transition hover:brightness-110"
                      style={{
                        backgroundColor: 'rgba(239, 68, 68, 0.12)',
                        color: NO_COLOR,
                      }}
                    >
                      No
                    </Link>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-3 text-[10px] text-[var(--text)]">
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
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] py-3 text-xs font-bold text-[var(--text-h)] transition hover:border-[var(--accent)]"
          >
            Explore all markets
            <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* DESKTOP MARKET NAVIGATION */}
        <div className="mb-7 hidden items-center gap-6 overflow-x-auto border-b border-[var(--border)] pb-3 md:flex">
          <div className="flex shrink-0 items-center gap-2 pr-2">
            <Globe2 size={16} className="text-[var(--accent)]" />

            <span className="text-sm font-bold text-[var(--text-h)]">
              Markets
            </span>
          </div>

          {navigation.map((item) => (
            <button
              key={item.value}
              onClick={() => changeCategory(item.value)}
              className={`relative shrink-0 pb-1 text-[13px] font-semibold transition ${
                activeCategory === item.value
                  ? 'text-[var(--text-h)]'
                  : 'text-[var(--text)] hover:text-[var(--text-h)]'
              }`}
            >
              {item.label}

              {activeCategory === item.value && (
                <motion.span
                  layoutId="market-navigation"
                  className="absolute -bottom-[13px] left-0 right-0 h-[2px] rounded-full bg-[var(--accent)]"
                />
              )}
            </button>
          ))}

          <Link
            to="/explore"
            className="ml-auto flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--text)] transition hover:text-[var(--accent)]"
          >
            More
            <ChevronRight size={14} />
          </Link>
        </div>

        {/* DESKTOP DASHBOARD */}
        <div className="hidden grid-cols-1 items-start gap-6 md:grid xl:grid-cols-[minmax(0,1fr)_350px]">

          {/* FEATURED MARKET */}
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
                  className="overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--card-bg)]"
                >
                  <div className="flex flex-col gap-5 p-5 sm:p-6 lg:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex min-w-0 items-center gap-4">
                        <div className="h-[58px] w-[58px] shrink-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--social-bg)]">
                          <img
                            src={market.image}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="min-w-0">
                          <div className="mb-1.5 flex flex-wrap items-center gap-2">
                            <span className="rounded-md bg-[var(--accent-bg)] px-2 py-1 text-[10px] font-bold text-[var(--accent)]">
                              {market.category}
                            </span>

                            {activeCategory === 'Trending' && (
                              <span className="flex items-center gap-1 text-[10px] font-bold text-[var(--accent)]">
                                <Flame size={11} />
                                TRENDING
                              </span>
                            )}
                          </div>

                          <h1 className="text-lg font-bold leading-snug tracking-tight text-[var(--text-h)] sm:text-xl lg:text-[25px]">
                            {market.question}
                          </h1>
                        </div>
                      </div>

                      <button
                        aria-label="Save market"
                        onClick={() => toggleSaved(market.id)}
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition hover:bg-[var(--social-bg)] ${
                          savedMarkets.includes(market.id)
                            ? 'text-[var(--accent)]'
                            : 'text-[var(--text)]'
                        }`}
                      >
                        <Bookmark
                          size={18}
                          fill={
                            savedMarkets.includes(market.id)
                              ? 'currentColor'
                              : 'none'
                          }
                        />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(270px,0.78fr)_minmax(0,1.22fr)]">
                      <div className="min-w-0">
                        <div className="mb-4 flex items-center justify-between">
                          <p className="text-xs font-semibold text-[var(--text)]">
                            Market outcomes
                          </p>

                          <span className="text-[10px] text-[var(--text)]">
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

                          <div className="h-2 overflow-hidden rounded-full bg-[var(--social-bg)]">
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

                          <div className="h-2 overflow-hidden rounded-full bg-[var(--social-bg)]">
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
                          <div className="rounded-xl border border-[var(--border)] p-3">
                            <div className="mb-2 flex items-center gap-1.5 text-[10px] text-[var(--text)]">
                              <Users size={12} />
                              Participants
                            </div>

                            <p className="text-lg font-bold tabular-nums text-[var(--text-h)]">
                              {market.participants.toLocaleString()}
                            </p>
                          </div>

                          <div className="rounded-xl border border-[var(--border)] p-3">
                            <div className="mb-2 flex items-center gap-1.5 text-[10px] text-[var(--text)]">
                              <Clock3 size={12} />
                              Market ends
                            </div>

                            <p className="text-sm font-bold text-[var(--text-h)]">
                              {market.deadline}
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-center gap-2">
                          <span className="text-[11px] text-[var(--text)]">
                            Created by
                          </span>

                          <span className="text-xs font-semibold text-[var(--text-h)]">
                            {market.creator}
                          </span>
                        </div>
                      </div>

                      <div className="min-w-0 border-t border-[var(--border)] pt-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                        <ProbabilityChart
                          yesPercentage={market.yesPercentage}
                          noPercentage={market.noPercentage}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] px-5 py-4 sm:px-7">
                    <div className="flex items-center gap-2 text-xs text-[var(--text)]">
                      <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                      <span>Market snapshot</span>
                    </div>

                    <Link
                      to={`/explore/${market.id}`}
                      className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-bold text-[#080D0B] transition hover:brightness-95"
                    >
                      View market
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            ) : (
              <div className="rounded-2xl border border-[var(--border)] p-10 text-center">
                No markets available in this category.
              </div>
            )}

            {/* DESKTOP CAROUSEL CONTROLS */}
            {markets.length > 0 && (
              <div className="mt-5 flex items-center justify-between gap-4">
                <button
                  onClick={previousMarket}
                  disabled={markets.length <= 1}
                  className="flex min-w-0 items-center gap-2 text-xs font-semibold text-[var(--text)] transition hover:text-[var(--accent)] disabled:opacity-40"
                >
                  <ArrowLeft size={15} />

                  <span className="hidden truncate sm:inline">
                    {markets[
                      (activeIndex - 1 + markets.length) % markets.length
                    ]?.question}
                  </span>

                  <span className="sm:hidden">Previous</span>
                </button>

                <div className="flex shrink-0 items-center gap-1.5">
                  {markets.slice(0, 12).map((item, index) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Show market ${index + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        index === activeIndex
                          ? 'w-7 bg-[var(--accent)]'
                          : 'w-1.5 bg-[var(--border)] hover:bg-[var(--text)]'
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={nextMarket}
                  disabled={markets.length <= 1}
                  className="flex min-w-0 items-center gap-2 text-xs font-semibold text-[var(--text)] transition hover:text-[var(--accent)] disabled:opacity-40"
                >
                  <span className="hidden truncate sm:inline">
                    {markets[
                      (activeIndex + 1) % markets.length
                    ]?.question}
                  </span>

                  <span className="sm:hidden">Next</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            )}
          </div>

          {/* DESKTOP SIDEBAR */}
          <aside className="flex flex-col gap-4">
            <Link
              to="/explore"
              className="group relative overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--card-bg)] p-5 transition hover:border-[var(--accent-border)]"
            >
              <div className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[var(--accent)]/[0.10] blur-[55px]" />

              <div className="relative">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text)]">
                    Discover
                  </span>

                  <ArrowUpRight size={17} className="text-[var(--text)]" />
                </div>

                <h3 className="text-lg font-bold text-[var(--text-h)]">
                  Explore the markets
                </h3>

                <p className="mt-1 text-xs leading-5 text-[var(--text)]">
                  Discover more questions, compare probabilities and
                  explore different perspectives.
                </p>
              </div>
            </Link>

            <Link
              to="/explore"
              className="group relative overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--card-bg)] p-5 transition hover:border-[var(--accent-border)]"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-purple-500/[0.10] blur-[50px]" />

              <div className="relative">
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
                    <Layers3 size={17} />
                  </div>

                  <span className="text-sm font-bold text-[var(--text-h)]">
                    Build a combo
                  </span>
                </div>

                <p className="max-w-[250px] text-xs leading-5 text-[var(--text)]">
                  Explore multiple markets and discover how different
                  predictions connect.
                </p>

                <div className="mt-4 flex items-center gap-1 text-xs font-bold text-[var(--accent)]">
                  Explore markets
                  <ArrowUpRight size={13} />
                </div>
              </div>
            </Link>

            {/* HOT TOPICS */}
            <div className="rounded-[20px] border border-[var(--border)] bg-[var(--card-bg)] p-5">
              <div className="mb-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Flame size={17} className="text-[var(--accent)]" />

                  <h3 className="text-base font-bold text-[var(--text-h)]">
                    Hot topics
                  </h3>
                </div>

                <Link
                  to="/explore"
                  aria-label="Explore all topics"
                  className="text-[var(--text)] transition hover:text-[var(--accent)]"
                >
                  <ChevronRight size={17} />
                </Link>
              </div>

              <div className="space-y-1">
                {topics.map(([topic, participants], index) => {
                  const category = navigation.find(
                    (item) => item.value === topic,
                  )

                  return (
                    <button
                      key={topic}
                      onClick={() => changeCategory(topic)}
                      className="group flex w-full items-center gap-3 rounded-lg px-1 py-3 text-left transition hover:bg-[var(--social-bg)]"
                    >
                      <span className="w-4 text-xs text-[var(--text)]">
                        {index + 1}
                      </span>

                      <span className="min-w-0 flex-1 truncate text-sm font-semibold text-[var(--text-h)]">
                        {category?.label ?? topic}
                      </span>

                      <span className="shrink-0 text-[11px] tabular-nums text-[var(--text)]">
                        {participants.toLocaleString()}
                      </span>

                      <ChevronRight
                        size={14}
                        className="shrink-0 text-[var(--text)] transition group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                      />
                    </button>
                  )
                })}
              </div>

              <p className="mt-3 border-t border-[var(--border)] pt-3 text-[10px] text-[var(--text)]">
                Ranked by demo participant activity
              </p>
            </div>

            {/* MARKET ACTIVITY */}
            <div className="rounded-[20px] border border-[var(--border)] bg-[var(--card-bg)] p-5">
              <div className="mb-3 flex items-center gap-2">
                <Radio size={15} className="text-[var(--accent)]" />

                <h3 className="text-sm font-bold text-[var(--text-h)]">
                  Market activity
                </h3>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold tabular-nums text-[var(--text-h)]">
                    {forecasts.length}
                  </p>

                  <p className="mt-1 text-[10px] text-[var(--text)]">
                    Available demo markets
                  </p>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-bg)] text-[var(--accent)]">
                  <Zap size={19} />
                </div>
              </div>

              <div className="mt-4 h-px bg-[var(--border)]" />

              <div className="mt-3 flex items-center justify-between text-[11px]">
                <span className="text-[var(--text)]">
                  Total participants
                </span>

                <span className="font-bold tabular-nums text-[var(--text-h)]">
                  {totalParticipants.toLocaleString()}
                </span>
              </div>
            </div>
          </aside>
        </div>

        <p className="mt-7 hidden text-center text-[10px] text-[var(--text)] md:block">
          Probabilities, chart history and participant counts are
          illustrative demo data, not live market information.
        </p>
      </div>

      {/* MOBILE FIXED BOTTOM NAVIGATION */}
      <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border)] bg-[var(--bg)]/95 px-3 pb-[max(env(safe-area-inset-bottom),10px)] pt-2 backdrop-blur-xl md:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-4">
          <Link
            to="/"
            className="flex flex-col items-center gap-1 py-1 text-[var(--accent)]"
          >
            <Gauge size={19} />
            <span className="text-[10px] font-semibold">Predict</span>
          </Link>

          <Link
            to="/explore"
            className="flex flex-col items-center gap-1 py-1 text-[var(--text)]"
          >
            <SlidersHorizontal size={19} />
            <span className="text-[10px] font-medium">Markets</span>
          </Link>

          <Link
            to="/explore"
            className="flex flex-col items-center gap-1 py-1 text-[var(--text)]"
          >
            <Search size={19} />
            <span className="text-[10px] font-medium">Search</span>
          </Link>

          <Link
            to="/explore"
            className="flex flex-col items-center gap-1 py-1 text-[var(--text)]"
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
