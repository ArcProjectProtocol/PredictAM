
import { useMemo, useState } from 'react'
import type { ReactNode } from 'react'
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
  Menu,
  Activity,
  ChartNoAxesCombined,
  TrendingUp,
  ArrowRight,
  Coins,
  LayoutGrid,
  CalendarDays,
  ChartNoAxesColumn,
  Target,
  Zap,
  Landmark,
  Globe2,
  Gauge,
  Clock,
} from 'lucide-react'

import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

import { forecasts } from '../data/forecasts'
import type {
  Forecast,
  ForecastTimeframe,
  ForecastMarketType,
} from '../data/forecasts'
import { cryptoAssets } from '../data/cryptoAssets'

type SortMode = 'trending' | 'latest'
type ExplorerFilter = 'all' | ForecastTimeframe | ForecastMarketType

const YES_COLOR = '#00D6A0'
const NO_COLOR = '#EF4444'

const ASSET_KEYWORDS: Record<string, string[]> = {
  btc: ['bitcoin', 'btc'],
  eth: ['ethereum', 'ether', 'eth'],
  sol: ['solana', 'sol'],
  xrp: ['xrp', 'ripple'],
  bnb: ['bnb', 'binance coin'],
}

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
  { id: 'targets', label: 'Targets', icon: Target },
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
  targets: 'Targets',
  'pre-market': 'Pre-Market',
  institutions: 'Institutions',
  industry: 'Industry',
  'protocol-metrics': 'Protocol Metrics',
}

function CryptoPage() {
  const [search, setSearch] = useState('')
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null)
  const [activeFilter, setActiveFilter] = useState<ExplorerFilter>('all')
  const [sortMode, setSortMode] = useState<SortMode>('trending')
  const [savedMarkets, setSavedMarkets] = useState<number[]>([])
  const [savedOnly, setSavedOnly] = useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const activeAsset = cryptoAssets.find(
    (asset) => asset.id === selectedAsset,
  )

  const cryptoForecasts = useMemo(() => {
    const searchTerm = search.toLowerCase().trim()

    let results = forecasts.filter((forecast) => {
      if (forecast.category !== 'Crypto & Finance') return false

      const question = forecast.question.toLowerCase()
      const creator = forecast.creator.toLowerCase()

      const matchesAsset =
        !selectedAsset ||
        (ASSET_KEYWORDS[selectedAsset] || []).some((keyword) =>
          question.includes(keyword),
        )

      const matchesSearch =
        !searchTerm ||
        question.includes(searchTerm) ||
        creator.includes(searchTerm)

      const matchesSaved =
        !savedOnly || savedMarkets.includes(forecast.id)

      const matchesTimeframe =
        !TIMEFRAME_FILTERS.some((item) => item.id === activeFilter) ||
        forecast.timeframe === activeFilter

      const matchesMarketType =
        !MARKET_TYPE_FILTERS.some((item) => item.id === activeFilter) ||
        forecast.marketTypes?.includes(activeFilter as ForecastMarketType)

      return (
        matchesAsset &&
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
  }, [
    search,
    selectedAsset,
    activeFilter,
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

  const selectAsset = (assetId: string | null) => {
    setSelectedAsset(assetId)
    setSavedOnly(false)
    setMobileSidebarOpen(false)
  }

  const selectFilter = (filter: ExplorerFilter) => {
    setActiveFilter(filter)
    setSavedOnly(false)
    setMobileSidebarOpen(false)
  }

  const clearFilters = () => {
    setSearch('')
    setSelectedAsset(null)
    setActiveFilter('all')
    setSavedOnly(false)
    setSortMode('trending')
  }

  const pageTitle = savedOnly
    ? 'Saved crypto forecasts'
    : activeAsset
      ? `${activeAsset.name} forecasts`
      : activeFilter !== 'all'
        ? FILTER_LABELS[activeFilter]
        : 'Crypto & Finance'

  const Sidebar = () => {
    const renderFilterButton = (
      id: ExplorerFilter,
      label: string,
      Icon: typeof Clock,
      count?: number,
    ) => {
      const selected = activeFilter === id && !savedOnly

      return (
        <button
          key={id}
          type="button"
          onClick={() => {
            selectFilter(id)
            setSelectedAsset(null)
          }}
          className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left transition ${
            selected
              ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
              : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
          }`}
        >
          <Icon size={18} strokeWidth={2.1} />
          <span className="min-w-0 flex-1 text-xs font-semibold">
            {label}
          </span>
          {typeof count === 'number' && (
            <span className="text-[10px] font-semibold opacity-60">
              {count.toLocaleString()}
            </span>
          )}
        </button>
      )
    }

    return (
      <div className="flex h-full flex-col">
        <div className="mb-5 flex items-center justify-between px-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text)] opacity-50">
              Discover
            </p>
            <h2 className="mt-1 text-sm font-bold text-[var(--text-h)]">
              Market Explorer
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            aria-label="Close navigation"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text)] transition hover:bg-[var(--social-bg)] hover:text-[var(--text-h)] lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        <div className="space-y-1">
          {renderFilterButton(
            'all',
            'All',
            LayoutGrid,
            forecasts.filter(
              (forecast) => forecast.category === 'Crypto & Finance',
            ).length,
          )}
        </div>

        <div className="my-4 border-t border-[var(--border)]" />

        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] opacity-50">
          Timeframes
        </p>

        <div className="space-y-1">
          {TIMEFRAME_FILTERS.map((item) =>
            renderFilterButton(item.id, item.label, item.icon),
          )}
        </div>

        <div className="my-4 border-t border-[var(--border)]" />

        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] opacity-50">
          Market types
        </p>

        <div className="space-y-1">
          {MARKET_TYPE_FILTERS.map((item) =>
            renderFilterButton(item.id, item.label, item.icon),
          )}
        </div>

        <div className="my-5 border-t border-[var(--border)]" />

        <div className="mb-2 flex items-center justify-between px-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] opacity-50">
            Crypto assets
          </p>
          <Bitcoin size={14} className="text-[var(--accent)]" />
        </div>

        <div className="space-y-1">
          {cryptoAssets.map((asset) => {
            const selected = selectedAsset === asset.id

            return (
              <button
                key={asset.id}
                type="button"
                onClick={() => {
                  setSelectedAsset(selected ? null : asset.id)
                  setActiveFilter('all')
                  setSavedOnly(false)
                  setMobileSidebarOpen(false)
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                  selected
                    ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                    : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                }`}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--social-bg)] text-[10px] font-black text-[var(--text-h)]">
                  {asset.symbol.slice(0, 3)}
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold">
                    {asset.name}
                  </span>
                  <span className="block text-[9px] opacity-60">
                    {asset.symbol}
                  </span>
                </span>

                {selected && (
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                )}
              </button>
            )
          })}
        </div>

        <div className="my-5 border-t border-[var(--border)]" />

        <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] opacity-50">
          Your markets
        </p>

        <button
          type="button"
          onClick={() => {
            setSavedOnly((value) => !value)
            setSelectedAsset(null)
            setActiveFilter('all')
            setMobileSidebarOpen(false)
          }}
          className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 transition ${
            savedOnly
              ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
              : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
          }`}
        >
          <Bookmark
            size={17}
            fill={savedOnly ? 'currentColor' : 'none'}
          />
          <span className="flex-1 text-left text-xs font-semibold">
            Saved forecasts
          </span>
          <span className="rounded-md bg-[var(--code-bg)] px-2 py-1 text-[10px] font-bold">
            {savedMarkets.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSortMode('trending')}
          className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 ${
            sortMode === 'trending'
              ? 'text-[var(--accent)]'
              : 'text-[var(--text)] hover:bg-[var(--social-bg)]'
          }`}
        >
          <Flame size={17} />
          <span className="text-xs font-semibold">Trending markets</span>
        </button>

        <button
          type="button"
          onClick={() => setSortMode('latest')}
          className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 ${
            sortMode === 'latest'
              ? 'text-[var(--accent)]'
              : 'text-[var(--text)] hover:bg-[var(--social-bg)]'
          }`}
        >
          <Sparkles size={17} />
          <span className="text-xs font-semibold">Recently added</span>
        </button>

        <div className="mt-auto pt-8">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-bg)] text-[var(--accent)]">
                <ChartNoAxesCombined size={17} />
              </div>
              <div>
                <p className="text-xs font-bold text-[var(--text-h)]">
                  PredictAM
                </p>
                <p className="text-[9px] text-[var(--text)]">
                  Crypto forecasting
                </p>
              </div>
            </div>

            <p className="text-[11px] leading-5 text-[var(--text)]">
              Create the question. Make your forecast. Build your reputation.
            </p>

            <div className="mt-3 flex items-center gap-1.5 text-[10px] font-semibold text-[var(--accent)]">
              <Activity size={12} />
              Explore crypto forecasts
            </div>
          </div>
        </div>
      </div>
    )
  }

  const renderForecastCard = (
    forecast: Forecast,
    index: number,
  ): ReactNode => {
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
          delay: Math.min(index * 0.025, 0.2),
        }}
        className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:shadow-[0_14px_45px_rgba(0,0,0,0.18)]"
      >
        <div className="flex items-start gap-3 p-4 pb-3">
          <Link
            to={`/explore/forecast/${forecast.id}`}
            className="flex min-w-0 flex-1 items-start gap-3"
          >
            <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--social-bg)]">
              <img
                src={forecast.image}
                alt=""
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wide text-[var(--accent)]">
                  {forecast.category}
                </span>

                {index === 0 && sortMode === 'trending' && (
                  <span className="flex items-center gap-1 rounded-md bg-[var(--accent-bg)] px-1.5 py-0.5 text-[8px] font-bold text-[var(--accent)]">
                    <Flame size={10} />
                    TRENDING
                  </span>
                )}
              </div>

              <h3 className="line-clamp-2 text-sm font-bold leading-[1.45] text-[var(--text-h)] transition group-hover:text-[var(--accent)]">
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

        <div className="px-4 pb-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[10px] font-medium text-[var(--text)]">
              Community sentiment
            </span>
            <span className="text-xs font-bold text-[var(--text-h)]">
              {yesPercentage}%{' '}
              <span style={{ color: YES_COLOR }}>YES</span>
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

        <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--border)] px-4 py-3">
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
            aria-label="Open forecast"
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

      <div className="mx-auto max-w-[1900px] px-3 pb-12 pt-5 sm:px-5 lg:px-7 xl:px-8">
        <div className="flex items-start gap-6 xl:gap-8">
          <aside className="sticky top-24 hidden h-[calc(100vh-112px)] w-[220px] shrink-0 overflow-y-auto border-r border-[var(--border)] pr-5 scrollbar-none lg:block xl:w-[235px]">
            <Sidebar />
          </aside>

          <div className="min-w-0 flex-1">
            <section className="mb-7">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <button
                    type="button"
                    aria-label="Open market navigation"
                    onClick={() => setMobileSidebarOpen(true)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--code-bg)] text-[var(--text-h)] lg:hidden"
                  >
                    <Menu size={19} />
                  </button>

                  <div className="min-w-0">
                    <div className="mb-1 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
                      Crypto & Finance
                    </div>

                    <h1 className="truncate text-xl font-bold tracking-tight text-[var(--text-h)] sm:text-2xl lg:text-3xl">
                      {pageTitle}
                    </h1>

                    <p className="mt-1 hidden text-xs text-[var(--text)] sm:block">
                      Explore forecasts across the digital asset ecosystem.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearch('')}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]"
                >
                  <X size={17} />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <div className="relative min-w-0 flex-1">
                  <Search
                    size={17}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text)]"
                  />
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search crypto forecasts..."
                    className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--code-bg)] pl-11 pr-4 text-sm text-[var(--text-h)] outline-none transition placeholder:text-[var(--text)]/50 focus:border-[var(--accent)]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setSortMode((current) =>
                      current === 'trending' ? 'latest' : 'trending',
                    )
                  }
                  className="flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] px-4 text-xs font-semibold text-[var(--text)] transition hover:text-[var(--text-h)]"
                >
                  {sortMode === 'trending' ? (
                    <Flame size={15} />
                  ) : (
                    <Sparkles size={15} />
                  )}
                  {sortMode === 'trending' ? 'Trending' : 'Latest'}
                </button>
              </div>
            </section>

            <section className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-[var(--text-h)] sm:text-lg">
                  {savedOnly
                    ? 'Your saved forecasts'
                    : activeAsset
                      ? `${activeAsset.name} forecasts`
                      : activeFilter === 'all'
                        ? 'Explore crypto forecasts'
                        : `${FILTER_LABELS[activeFilter]} forecasts`}
                </h2>
                <p className="mt-1 text-[10px] text-[var(--text)]">
                  {cryptoForecasts.length} forecasts available
                </p>
              </div>

              {(selectedAsset || activeFilter !== 'all' || savedOnly) && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-lg bg-[var(--accent-bg)] px-3 py-2 text-[10px] font-bold text-[var(--accent)]"
                >
                  Clear filters
                </button>
              )}
            </section>

            {cryptoForecasts.length > 0 ? (
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3 2xl:gap-4">
                {cryptoForecasts.map(renderForecastCard)}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[var(--border)] px-5 py-16 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--social-bg)] text-[var(--text)]">
                  {activeAsset ? <Coins size={25} /> : <Search size={25} />}
                </div>

                <h3 className="text-lg font-bold text-[var(--text-h)]">
                  {savedOnly
                    ? 'No saved forecasts yet'
                    : activeAsset
                      ? `No ${activeAsset.name} forecasts yet`
                      : activeFilter !== 'all'
                        ? `No ${FILTER_LABELS[activeFilter]} forecasts yet`
                        : 'No crypto forecasts found'}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[var(--text)]">
                  {activeFilter !== 'all' && !savedOnly
                    ? `There are currently no forecasts tagged with ${FILTER_LABELS[activeFilter]}. New matching forecasts will appear here when they are added.`
                    : activeAsset
                      ? `There are currently no ${activeAsset.name} forecasts available. Matching forecasts will appear here when added.`
                      : "We couldn't find any forecasts matching your search or filters. Try clearing your filters."}
                </p>

                {activeAsset && (
                  <p className="mt-3 text-xs text-[var(--text)] opacity-60">
                    <TrendingUp className="mr-1 inline" size={13} />
                    {activeAsset.symbol} selected
                  </p>
                )}

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--accent-bg)] px-4 py-2.5 text-xs font-bold text-[var(--accent)] transition hover:brightness-110"
                >
                  Clear filters
                  <ArrowRight size={14} />
                </button>
              </div>
            )}

            <div className="mt-8 flex flex-col items-center justify-center gap-2 border-t border-[var(--border)] pt-5 text-center">
              <div className="flex items-center gap-2 text-[var(--text)]">
                <Coins size={13} />
                <span className="text-[10px] font-semibold">
                  About crypto forecasts
                </span>
              </div>
              <p className="max-w-xl text-[10px] leading-5 text-[var(--text)] opacity-70">
                Forecast percentages and participant counts are illustrative demo data.
                They do not represent live trading prices or verified market volume.
              </p>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close market navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSidebarOpen(false)}
              className="fixed inset-0 z-[70] cursor-default bg-black/70 backdrop-blur-sm lg:hidden"
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed bottom-0 left-0 top-0 z-[80] flex w-[min(310px,85vw)] flex-col overflow-y-auto border-r border-[var(--border)] bg-[var(--bg)] p-5 shadow-2xl lg:hidden"
            >
              <Sidebar />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  )
}

export default CryptoPage
