
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  Search,
  Bookmark,
  Clock3,
  Users,
  X,
  ArrowUpRight,
  Flame,
  Sparkles,
  Bitcoin,
  Activity,
  TrendingUp,
  CalendarDays,
  ChartNoAxesColumn,
  Target,
  Zap,
  Landmark,
  Globe2,
  Gauge,
  Clock,
  ChartNoAxesCombined,
 
  ArrowDownRight,
  RefreshCw,
  SlidersHorizontal,
} from 'lucide-react'

import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

import { forecasts } from '../data/forecasts'
import type {
  Forecast,
  ForecastTimeframe,
  ForecastMarketType,
} from '../data/forecasts'

type SortMode = 'trending' | 'latest'
type ExplorerFilter = 'all' | ForecastTimeframe | ForecastMarketType

interface BitcoinTicker {
  lastPrice: number
  priceChangePercent: number
  priceChange: number
  highPrice: number
  lowPrice: number
  quoteVolume: number
}

const YES_COLOR = '#00D6A0'
const NO_COLOR = '#EF4444'

const TIMEFRAME_FILTERS: {
  id: ForecastTimeframe
  label: string
  icon: typeof Clock
}[] = [
  { id: '5m', label: '5 Min', icon: Activity },
  { id: '15m', label: '15 Min', icon: Clock },
  { id: '1h', label: '1 Hour', icon: Clock3 },
  { id: '4h', label: '4 Hours', icon: Clock },
  { id: 'daily', label: 'Daily', icon: CalendarDays },
  { id: 'weekly', label: 'Weekly', icon: ChartNoAxesColumn },
  { id: 'monthly', label: 'Monthly', icon: TrendingUp },
  { id: 'yearly', label: 'Yearly', icon: CalendarDays },
]

const MARKET_TYPE_FILTERS: {
  id: ForecastMarketType
  label: string
  icon: typeof Target
}[] = [
  { id: 'targets', label: 'Price Targets', icon: Target },
  { id: 'pre-market', label: 'Pre-Market', icon: Zap },
  { id: 'institutions', label: 'Institutions', icon: Landmark },
  { id: 'industry', label: 'Industry', icon: Globe2 },
  { id: 'protocol-metrics', label: 'Protocol Metrics', icon: Gauge },
]

const FILTER_LABELS: Record<ExplorerFilter, string> = {
  all: 'All',
  '5m': '5 Min',
  '15m': '15 Min',
  '1h': '1 Hour',
  '4h': '4 Hours',
  daily: 'Daily',
  weekly: 'Weekly',
  monthly: 'Monthly',
  yearly: 'Yearly',
  targets: 'Price Targets',
  'pre-market': 'Pre-Market',
  institutions: 'Institutions',
  industry: 'Industry',
  'protocol-metrics': 'Protocol Metrics',
}

const isBitcoinForecast = (forecast: Forecast) => {
  const question = forecast.question.toLowerCase()

  return (
    question.includes('bitcoin') ||
    /\bbtc\b/i.test(forecast.question)
  )
}

const formatUsd = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value < 1 ? 4 : 2,
  }).format(value)

const formatVolume = (value: number) => {
  if (!Number.isFinite(value)) return '—'

  return new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(value)
}

function CryptoPage() {
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState<ExplorerFilter>('all')
  const [sortMode, setSortMode] = useState<SortMode>('trending')
  const [savedMarkets, setSavedMarkets] = useState<number[]>([])
  const [savedOnly, setSavedOnly] = useState(false)
  const [showMarketTypes, setShowMarketTypes] = useState(false)

  const [ticker, setTicker] = useState<BitcoinTicker | null>(null)
  const [priceHistory, setPriceHistory] = useState<number[]>([])
  const [marketLoading, setMarketLoading] = useState(true)
  const [marketError, setMarketError] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)

  // Fetch live Bitcoin market data from Binance public market endpoints.
  useEffect(() => {
    let mounted = true

    const loadMarketData = async () => {
      try {
        const [tickerResponse, candlesResponse] = await Promise.all([
          fetch(
            'https://data-api.binance.vision/api/v3/ticker/24hr?symbol=BTCUSDT',
          ),
          fetch(
            'https://data-api.binance.vision/api/v3/klines?symbol=BTCUSDT&interval=1h&limit=48',
          ),
        ])

        if (!tickerResponse.ok || !candlesResponse.ok) {
          throw new Error('Unable to load Bitcoin market data')
        }

        const tickerData = await tickerResponse.json()
        const candlesData = await candlesResponse.json()

        if (!mounted) return

        setTicker({
          lastPrice: Number(tickerData.lastPrice),
          priceChangePercent: Number(tickerData.priceChangePercent),
          priceChange: Number(tickerData.priceChange),
          highPrice: Number(tickerData.highPrice),
          lowPrice: Number(tickerData.lowPrice),
          quoteVolume: Number(tickerData.quoteVolume),
        })

        if (Array.isArray(candlesData)) {
          setPriceHistory(
            candlesData
              .map((candle: unknown[]) => Number(candle[4]))
              .filter((price: number) => Number.isFinite(price)),
          )
        }

        setLastUpdated(new Date())
        setMarketError(false)
      } catch {
        if (mounted) setMarketError(true)
      } finally {
        if (mounted) setMarketLoading(false)
      }
    }

    loadMarketData()

    const interval = window.setInterval(loadMarketData, 10000)

    return () => {
      mounted = false
      window.clearInterval(interval)
    }
  }, [])

  const bitcoinForecasts = useMemo(() => {
    const searchTerm = search.toLowerCase().trim()

    let results = forecasts.filter((forecast) => {
      if (forecast.category !== 'Crypto & Finance') return false
      if (!isBitcoinForecast(forecast)) return false

      const question = forecast.question.toLowerCase()
      const creator = forecast.creator.toLowerCase()

      const matchesSearch =
        !searchTerm ||
        question.includes(searchTerm) ||
        creator.includes(searchTerm)

      const matchesSaved =
        !savedOnly || savedMarkets.includes(forecast.id)

      const isTimeframeFilter = TIMEFRAME_FILTERS.some(
        (item) => item.id === activeFilter,
      )

      const isMarketTypeFilter = MARKET_TYPE_FILTERS.some(
        (item) => item.id === activeFilter,
      )

      const matchesTimeframe =
        !isTimeframeFilter || forecast.timeframe === activeFilter

      const matchesMarketType =
        !isMarketTypeFilter ||
        forecast.marketTypes?.includes(activeFilter as ForecastMarketType)

      return (
        matchesSearch &&
        matchesSaved &&
        matchesTimeframe &&
        matchesMarketType
      )
    })

    if (sortMode === 'trending') {
      results = [...results].sort(
        (a, b) => b.participants - a.participants,
      )
    } else {
      results = [...results].sort((a, b) => b.id - a.id)
    }

    return results
  }, [search, activeFilter, sortMode, savedOnly, savedMarkets])

  const toggleSaved = (id: number) => {
    setSavedMarkets((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    )
  }

  const selectFilter = (filter: ExplorerFilter) => {
    setActiveFilter(filter)
    setSavedOnly(false)
  }

  const clearFilters = () => {
    setSearch('')
    setActiveFilter('all')
    setSavedOnly(false)
    setSortMode('trending')
  }

  const chartPoints = useMemo(() => {
    if (priceHistory.length < 2) return ''

    const min = Math.min(...priceHistory)
    const max = Math.max(...priceHistory)
    const range = max - min || 1

    return priceHistory
      .map((price, index) => {
        const x = (index / (priceHistory.length - 1)) * 1000
        const y = 150 - ((price - min) / range) * 125

        return `${x},${y}`
      })
      .join(' ')
  }, [priceHistory])

  const isPricePositive = (ticker?.priceChangePercent ?? 0) >= 0

  const renderForecastCard = (forecast: Forecast, index: number) => {
    const isSaved = savedMarkets.includes(forecast.id)

    const yesPercentage = Math.max(
      0,
      Math.min(100, forecast.yesPercentage),
    )

    const noPercentage = 100 - yesPercentage

    return (
      <motion.article
        key={forecast.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.3,
          delay: Math.min(index * 0.035, 0.2),
        }}
        className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:shadow-[0_14px_45px_rgba(0,0,0,0.18)]"
      >
        <div className="flex items-start gap-3 p-4 pb-3 sm:p-5">
          <Link
            to={`/explore/forecast/${forecast.id}`}
            className="flex min-w-0 flex-1 items-start gap-3"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F7931A]/10 text-[#F7931A]">
              <Bitcoin size={23} strokeWidth={2.2} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[var(--accent)]">
                  Bitcoin · BTC
                </span>

                {index === 0 && sortMode === 'trending' && (
                  <span className="flex items-center gap-1 rounded-md bg-[var(--accent-bg)] px-1.5 py-0.5 text-[8px] font-bold text-[var(--accent)]">
                    <Flame size={10} />
                    TRENDING
                  </span>
                )}
              </div>

              <h3 className="line-clamp-2 text-sm font-bold leading-[1.45] text-[var(--text-h)] transition group-hover:text-[var(--accent)] sm:text-[15px]">
                {forecast.question}
              </h3>
            </div>
          </Link>

          <button
            type="button"
            aria-label={isSaved ? 'Remove bookmark' : 'Save forecast'}
            onClick={() => toggleSaved(forecast.id)}
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
              isSaved
                ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
            }`}
          >
            <Bookmark
              size={17}
              fill={isSaved ? 'currentColor' : 'none'}
            />
          </button>
        </div>

        <div className="px-4 pb-4 sm:px-5">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[10px] font-medium text-[var(--text)]">
              Community sentiment
            </span>

            <span className="text-xs font-bold text-[var(--text-h)]">
              <span style={{ color: YES_COLOR }}>{yesPercentage}% Yes</span>
            </span>
          </div>

          <div className="flex h-2 overflow-hidden rounded-full bg-[var(--social-bg)]">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${yesPercentage}%`,
                backgroundColor: YES_COLOR,
              }}
            />

            <div
              className="h-full transition-all duration-700"
              style={{
                width: `${noPercentage}%`,
                backgroundColor: NO_COLOR,
              }}
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link
              to={`/explore/forecast/${forecast.id}`}
              className="flex items-center justify-between rounded-xl border px-3 py-3 transition hover:brightness-110"
              style={{
                backgroundColor: 'rgba(0,214,160,0.07)',
                borderColor: 'rgba(0,214,160,0.2)',
              }}
            >
              <span className="text-xs font-bold" style={{ color: YES_COLOR }}>
                Yes
              </span>

              <span className="text-sm font-bold" style={{ color: YES_COLOR }}>
                {yesPercentage}%
              </span>
            </Link>

            <Link
              to={`/explore/forecast/${forecast.id}`}
              className="flex items-center justify-between rounded-xl border px-3 py-3 transition hover:brightness-110"
              style={{
                backgroundColor: 'rgba(239,68,68,0.07)',
                borderColor: 'rgba(239,68,68,0.2)',
              }}
            >
              <span className="text-xs font-bold" style={{ color: NO_COLOR }}>
                No
              </span>

              <span className="text-sm font-bold" style={{ color: NO_COLOR }}>
                {noPercentage}%
              </span>
            </Link>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--border)] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3 text-[10px] text-[var(--text)]">
            <span className="flex shrink-0 items-center gap-1.5">
              <Users size={13} />
              {forecast.participants.toLocaleString()}
            </span>

            <span className="flex min-w-0 items-center gap-1.5">
              <Clock3 size={13} />
              <span className="truncate">{forecast.deadline}</span>
            </span>
          </div>

          <Link
            to={`/explore/forecast/${forecast.id}`}
            aria-label="Open Bitcoin forecast"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--text)] transition hover:bg-[var(--accent-bg)] hover:text-[var(--accent)]"
          >
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </motion.article>
    )
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[var(--bg)]">
      <Navbar />

      <div className="mx-auto max-w-[1500px] px-3 pb-12 pt-4 sm:px-5 sm:pt-6 lg:px-8">
        {/* Bitcoin heading */}
        <section className="mb-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F7931A]/10 text-[#F7931A] sm:h-14 sm:w-14">
                <Bitcoin size={31} strokeWidth={2.1} />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-bold tracking-tight text-[var(--text-h)] sm:text-2xl lg:text-3xl">
                    Bitcoin
                  </h1>

                  <span className="rounded-md border border-[var(--border)] bg-[var(--code-bg)] px-2 py-1 text-[9px] font-bold text-[var(--text)]">
                    BTC
                  </span>
                </div>

                <p className="mt-0.5 text-[11px] text-[var(--text)] sm:text-xs">
                  Bitcoin markets and community forecasts
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--code-bg)] px-2.5 py-2 sm:px-3">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  ticker && !marketError
                    ? 'animate-pulse bg-[var(--accent)]'
                    : 'bg-[var(--text)]'
                }`}
              />

              <span className="text-[9px] font-semibold text-[var(--text)] sm:text-[10px]">
                {marketLoading
                  ? 'Connecting'
                  : ticker && !marketError
                    ? 'Live market data'
                    : 'Market unavailable'}
              </span>
            </div>
          </div>
        </section>

        {/* Live Bitcoin market overview */}
        <section className="mb-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)]">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.25fr]">
            <div className="flex flex-col justify-between p-4 sm:p-5 lg:p-6">
              <div>
                <div className="flex items-center gap-2 text-[10px] font-semibold text-[var(--text)]">
                  <Activity size={13} />
                  BTC / USDT
                  <span className="rounded-md bg-[var(--social-bg)] px-1.5 py-1 text-[8px] font-bold">
                    24H
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-baseline gap-2">
                  <span className="text-3xl font-bold tracking-tight text-[var(--text-h)] sm:text-4xl">
                    {ticker ? formatUsd(ticker.lastPrice) : '—'}
                  </span>

                  {ticker && (
                    <span
                      className="flex items-center gap-0.5 text-xs font-bold"
                      style={{
                        color: isPricePositive ? YES_COLOR : NO_COLOR,
                      }}
                    >
                      {isPricePositive ? (
                        <ArrowUpRight size={14} />
                      ) : (
                        <ArrowDownRight size={14} />
                      )}
                      {isPricePositive ? '+' : ''}
                      {ticker.priceChangePercent.toFixed(2)}%
                    </span>
                  )}
                </div>

                <p className="mt-1 text-[10px] text-[var(--text)]">
                  {ticker
                    ? `${ticker.priceChange >= 0 ? '+' : ''}${formatUsd(ticker.priceChange)} in the last 24 hours`
                    : marketError
                      ? 'Unable to retrieve current BTC price'
                      : 'Loading Bitcoin price...'}
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[var(--border)] pt-4">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[var(--text)]">
                    24H High
                  </p>
                  <p className="mt-1 text-sm font-bold text-[var(--text-h)]">
                    {ticker ? formatUsd(ticker.highPrice) : '—'}
                  </p>
                </div>

                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[var(--text)]">
                    24H Low
                  </p>
                  <p className="mt-1 text-sm font-bold text-[var(--text-h)]">
                    {ticker ? formatUsd(ticker.lowPrice) : '—'}
                  </p>
                </div>

                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[var(--text)]">
                    24H Volume
                  </p>
                  <p className="mt-1 text-sm font-bold text-[var(--text-h)]">
                    {ticker ? `$${formatVolume(ticker.quoteVolume)}` : '—'}
                  </p>
                </div>

                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-wider text-[var(--text)]">
                    Market
                  </p>
                  <p className="mt-1 text-sm font-bold text-[var(--text-h)]">
                    Bitcoin
                  </p>
                </div>
              </div>
            </div>

            <div className="relative flex min-h-[190px] flex-col justify-between border-t border-[var(--border)] p-4 sm:min-h-[220px] sm:p-5 lg:border-l lg:border-t-0 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-[var(--text-h)]">
                    Bitcoin price movement
                  </p>
                  <p className="mt-1 text-[9px] text-[var(--text)]">
                    Last 48 hours · 1H candles
                  </p>
                </div>

                <div className="flex items-center gap-1.5 rounded-lg bg-[var(--social-bg)] px-2 py-1.5 text-[9px] font-semibold text-[var(--text)]">
                  <RefreshCw
                    size={11}
                    className={marketLoading ? 'animate-spin' : ''}
                  />
                  Updates every 10s
                </div>
              </div>

              <div className="relative mt-4 h-[125px] w-full overflow-hidden">
                {chartPoints ? (
                  <svg
                    viewBox="0 0 1000 160"
                    preserveAspectRatio="none"
                    className="h-full w-full overflow-visible"
                  >
                    <defs>
                      <linearGradient
                        id="btc-chart-fill"
                        x1="0"
                        x2="0"
                        y1="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor={isPricePositive ? YES_COLOR : NO_COLOR}
                          stopOpacity="0.22"
                        />
                        <stop
                          offset="100%"
                          stopColor={isPricePositive ? YES_COLOR : NO_COLOR}
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>

                    <line
                      x1="0"
                      y1="40"
                      x2="1000"
                      y2="40"
                      stroke="var(--border)"
                      strokeDasharray="5 8"
                    />
                    <line
                      x1="0"
                      y1="80"
                      x2="1000"
                      y2="80"
                      stroke="var(--border)"
                      strokeDasharray="5 8"
                    />
                    <line
                      x1="0"
                      y1="120"
                      x2="1000"
                      y2="120"
                      stroke="var(--border)"
                      strokeDasharray="5 8"
                    />

                    <polygon
                      points={`0,160 ${chartPoints} 1000,160`}
                      fill="url(#btc-chart-fill)"
                    />

                    <polyline
                      points={chartPoints}
                      fill="none"
                      stroke={isPricePositive ? YES_COLOR : NO_COLOR}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                ) : (
                  <div className="flex h-full items-center justify-center text-[10px] text-[var(--text)]">
                    {marketLoading
                      ? 'Loading Bitcoin chart...'
                      : 'Bitcoin chart data unavailable'}
                  </div>
                )}
              </div>

              <div className="mt-3 flex items-center justify-between text-[9px] text-[var(--text)]">
                <span>48 hours ago</span>
                <span>
                  {lastUpdated
                    ? `Updated ${lastUpdated.toLocaleTimeString()}`
                    : 'Waiting for market data'}
                </span>
                <span>Now</span>
              </div>
            </div>
          </div>
        </section>

        {/* Search and market controls */}
        <section className="mb-5">
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative min-w-0 flex-1">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text)]"
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search Bitcoin forecasts..."
                className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--code-bg)] pl-11 pr-10 text-sm text-[var(--text-h)] outline-none transition placeholder:text-[var(--text)]/50 focus:border-[var(--accent)] sm:h-12"
              />

              {search && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-[var(--text)] hover:bg-[var(--social-bg)]"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() =>
                  setSortMode((current) =>
                    current === 'trending' ? 'latest' : 'trending',
                  )
                }
                className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] px-4 text-xs font-semibold text-[var(--text)] transition hover:text-[var(--text-h)] sm:h-12 sm:flex-none"
              >
                {sortMode === 'trending' ? (
                  <Flame size={15} />
                ) : (
                  <Sparkles size={15} />
                )}
                {sortMode === 'trending' ? 'Trending' : 'Latest'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setSavedOnly((value) => !value)
                  setActiveFilter('all')
                }}
                className={`flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border px-4 text-xs font-semibold transition sm:h-12 sm:flex-none ${
                  savedOnly
                    ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--accent)]'
                    : 'border-[var(--border)] bg-[var(--code-bg)] text-[var(--text)] hover:text-[var(--text-h)]'
                }`}
              >
                <Bookmark
                  size={15}
                  fill={savedOnly ? 'currentColor' : 'none'}
                />
                Saved
                <span className="text-[10px] opacity-70">
                  {savedMarkets.length}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Horizontal timeframe navigation */}
        <section className="mb-4">
          <div className="mb-2.5 flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--text)]">
              Timeframe
            </p>

            {activeFilter !== 'all' && (
              <button
                type="button"
                onClick={() => selectFilter('all')}
                className="text-[10px] font-semibold text-[var(--accent)]"
              >
                Reset
              </button>
            )}
          </div>

          <div className="-mx-3 flex gap-2 overflow-x-auto px-3 pb-2 scrollbar-none sm:mx-0 sm:px-0">
            <button
              type="button"
              onClick={() => selectFilter('all')}
              className={`flex h-9 shrink-0 items-center gap-2 rounded-full px-4 text-[11px] font-bold transition ${
                activeFilter === 'all' && !savedOnly
                  ? 'bg-[var(--accent)] text-[#06110D]'
                  : 'border border-[var(--border)] bg-[var(--code-bg)] text-[var(--text)] hover:text-[var(--text-h)]'
              }`}
            >
              <ChartNoAxesCombined size={14} />
              All
            </button>

            {TIMEFRAME_FILTERS.map((item) => {
              const Icon = item.icon
              const selected = activeFilter === item.id && !savedOnly

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectFilter(item.id)}
                  className={`flex h-9 shrink-0 items-center gap-2 rounded-full px-4 text-[11px] font-bold transition ${
                    selected
                      ? 'bg-[var(--accent)] text-[#06110D]'
                      : 'border border-[var(--border)] bg-[var(--code-bg)] text-[var(--text)] hover:text-[var(--text-h)]'
                  }`}
                >
                  <Icon size={14} />
                  {item.label}
                </button>
              )
            })}
          </div>
        </section>

        {/* Optional market type filters */}
        <section className="mb-6">
          <button
            type="button"
            onClick={() => setShowMarketTypes((value) => !value)}
            className="flex items-center gap-2 text-[10px] font-semibold text-[var(--text)] transition hover:text-[var(--text-h)]"
          >
            <SlidersHorizontal size={13} />
            Market categories
            <span className="text-[var(--accent)]">
              {showMarketTypes ? 'Hide' : 'Show'}
            </span>
          </button>

          <AnimatePresence initial={false}>
            {showMarketTypes && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="flex gap-2 overflow-x-auto pb-2 pt-3 scrollbar-none">
                  {MARKET_TYPE_FILTERS.map((item) => {
                    const Icon = item.icon
                    const selected = activeFilter === item.id

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => selectFilter(item.id)}
                        className={`flex h-9 shrink-0 items-center gap-2 rounded-full px-3.5 text-[10px] font-semibold transition ${
                          selected
                            ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                            : 'border border-[var(--border)] bg-[var(--code-bg)] text-[var(--text)] hover:text-[var(--text-h)]'
                        }`}
                      >
                        <Icon size={13} />
                        {item.label}
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Forecast list heading */}
        <section className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-bold text-[var(--text-h)] sm:text-lg">
                {savedOnly
                  ? 'Your saved Bitcoin forecasts'
                  : activeFilter === 'all'
                    ? 'Bitcoin forecasts'
                    : `${FILTER_LABELS[activeFilter]} forecasts`}
              </h2>

              <span className="rounded-md bg-[var(--social-bg)] px-2 py-1 text-[9px] font-bold text-[var(--text)]">
                BTC
              </span>
            </div>

            <p className="mt-1 text-[10px] text-[var(--text)]">
              {bitcoinForecasts.length}{' '}
              {bitcoinForecasts.length === 1 ? 'forecast' : 'forecasts'} found
            </p>
          </div>

          {(search || activeFilter !== 'all' || savedOnly) && (
            <button
              type="button"
              onClick={clearFilters}
              className="flex items-center gap-1.5 rounded-lg bg-[var(--accent-bg)] px-3 py-2 text-[10px] font-bold text-[var(--accent)] transition hover:brightness-110"
            >
              <X size={12} />
              Clear filters
            </button>
          )}
        </section>

        {/* Bitcoin forecasts */}
        {bitcoinForecasts.length > 0 ? (
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3 2xl:gap-4">
            {bitcoinForecasts.map(renderForecastCard)}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[var(--border)] px-5 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7931A]/10 text-[#F7931A]">
              {savedOnly ? (
                <Bookmark size={24} />
              ) : (
                <Bitcoin size={27} />
              )}
            </div>

            <h3 className="text-lg font-bold text-[var(--text-h)]">
              {savedOnly
                ? 'No saved Bitcoin forecasts yet'
                : search
                  ? 'No matching Bitcoin forecasts'
                  : activeFilter !== 'all'
                    ? `No ${FILTER_LABELS[activeFilter]} Bitcoin forecasts`
                    : 'No Bitcoin forecasts yet'}
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[var(--text)]">
              {savedOnly
                ? 'Bookmark a Bitcoin forecast to keep it close and find it here later.'
                : 'Bitcoin forecasts will appear here when they are available. Try another filter or clear your search.'}
            </p>

            {(search || activeFilter !== 'all' || savedOnly) && (
              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--accent-bg)] px-4 py-2.5 text-xs font-bold text-[var(--accent)] transition hover:brightness-110"
              >
                Clear filters
                <X size={14} />
              </button>
            )}
          </div>
        )}

        {/* Data disclosure */}
        <div className="mt-8 flex flex-col items-center justify-center gap-2 border-t border-[var(--border)] pt-5 text-center">
          <div className="flex items-center gap-2 text-[var(--text)]">
            <ChartNoAxesCombined size={13} />
            <span className="text-[10px] font-semibold">
              About Bitcoin markets
            </span>
          </div>

          <p className="max-w-xl text-[10px] leading-5 text-[var(--text)] opacity-70">
            Bitcoin price information is retrieved from Binance public market
            data. Forecast percentages and participant counts are community
            demo data and do not represent live trading volume or verified
            market probabilities.
          </p>

          <p className="text-[9px] text-[var(--text)] opacity-50">
            {lastUpdated
              ? `Market data last refreshed at ${lastUpdated.toLocaleTimeString()}`
              : 'Market data refreshes automatically when available'}
          </p>
        </div>
      </div>

      <Footer />
    </main>
  )
}

export default CryptoPage
