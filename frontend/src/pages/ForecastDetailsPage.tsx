
import { useEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  Activity,
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  Clock3,
  ExternalLink,
  Info,
  LoaderCircle,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  TrendingDown,
  TrendingUp,
  Users,
} from 'lucide-react'

import { forecasts } from '../data/forecasts'

type MarketData = {
  current_price: number
  market_cap: number | null
  total_volume: number
  price_change_percentage_24h: number
}

type ChartPoint = [number, number]

type Coin = {
  id: string
  name: string
  symbol: string
  binanceSymbol: string
  coinGeckoId: string
}

type SentimentPoint = {
  timestamp: number
  yes: number
  no: number
}

type Participant = {
  name: string
  username: string
  side: 'YES' | 'NO'
  amount: number
  time: string
  initials: string
}

const COINS: Coin[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    binanceSymbol: 'BTCUSDT',
    coinGeckoId: 'bitcoin',
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    binanceSymbol: 'ETHUSDT',
    coinGeckoId: 'ethereum',
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    binanceSymbol: 'SOLUSDT',
    coinGeckoId: 'solana',
  },
  {
    id: 'ripple',
    name: 'XRP',
    symbol: 'XRP',
    binanceSymbol: 'XRPUSDT',
    coinGeckoId: 'ripple',
  },
  {
    id: 'binancecoin',
    name: 'BNB',
    symbol: 'BNB',
    binanceSymbol: 'BNBUSDT',
    coinGeckoId: 'binancecoin',
  },
]

const BINANCE_HOSTS = [
  'https://data-api.binance.vision/api/v3',
  'https://api.binance.com/api/v3',
  'https://api1.binance.com/api/v3',
]

const LIVE_UPDATE_INTERVAL = 10_000
const REQUEST_TIMEOUT = 5_000
const MAX_LIVE_POINTS = 500

const YES_COLOR = '#00D6A0'
const NO_COLOR = '#EF4444'

const chartRanges = [
  { label: '24H', days: '1' },
  { label: '7D', days: '7' },
  { label: '30D', days: '30' },
  { label: '90D', days: '90' },
]

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value < 1 ? 6 : 2,
  }).format(value)

const formatCompact = (value: number) =>
  new Intl.NumberFormat('en-US', {
    notation: 'compact',
    maximumFractionDigits: 2,
  }).format(value)

const formatUSDC = (value: number) =>
  `${value.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} USDC`

const calculateDecimalOdds = (percentage: number) =>
  percentage > 0 ? 100 / percentage : null

const formatOdds = (odds: number | null) =>
  odds === null ? 'Unavailable' : `${odds.toFixed(2)}x`

const inferCoinId = (question: string): string | null => {
  const value = question.toLowerCase()

  if (value.includes('ethereum') || /\beth\b/.test(value)) {
    return 'ethereum'
  }

  if (value.includes('solana') || /\bsol\b/.test(value)) {
    return 'solana'
  }

  if (value.includes('xrp') || value.includes('ripple')) {
    return 'ripple'
  }

  if (/\bbnb\b/.test(value) || value.includes('binance coin')) {
    return 'binancecoin'
  }

  if (value.includes('bitcoin') || /\bbtc\b/.test(value)) {
    return 'bitcoin'
  }

  return null
}



const getChartConfig = (range: string) => {
  switch (range) {
    case '1':
      return { interval: '5m', limit: 288 }
    case '7':
      return { interval: '1h', limit: 168 }
    case '30':
      return { interval: '4h', limit: 180 }
    case '90':
      return { interval: '12h', limit: 180 }
    default:
      return { interval: '1h', limit: 168 }
  }
}

const fetchJson = async (
  url: string,
  signal: AbortSignal,
): Promise<any> => {
  const controller = new AbortController()

  const timeout = window.setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT,
  )

  const abortRequest = () => controller.abort()

  if (signal.aborted) {
    controller.abort()
  } else {
    signal.addEventListener('abort', abortRequest, { once: true })
  }

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      cache: 'no-store',
      headers: { Accept: 'application/json' },
    })

    if (!response.ok) {
      throw new Error(`Request failed (${response.status})`)
    }

    return await response.json()
  } finally {
    window.clearTimeout(timeout)
    signal.removeEventListener('abort', abortRequest)
  }
}

const fetchBinance = async (
  path: string,
  signal: AbortSignal,
): Promise<any> => {
  if (signal.aborted) {
    throw new DOMException('Request aborted', 'AbortError')
  }

  const requests = BINANCE_HOSTS.map((host) =>
    fetchJson(`${host}${path}`, signal),
  )

  try {
    return await Promise.any(requests)
  } catch {
    if (signal.aborted) {
      throw new DOMException('Request aborted', 'AbortError')
    }

    throw new Error('Binance is currently unavailable.')
  }
}

const fetchMarketData = async (
  coin: Coin,
  signal: AbortSignal,
): Promise<MarketData> => {
  try {
    const result = await fetchBinance(
      `/ticker/24hr?symbol=${coin.binanceSymbol}`,
      signal,
    )

    const market: MarketData = {
      current_price: Number(result.lastPrice),
      market_cap: null,
      total_volume: Number(result.quoteVolume),
      price_change_percentage_24h: Number(result.priceChangePercent),
    }

    if (
      !Number.isFinite(market.current_price) ||
      market.current_price <= 0
    ) {
      throw new Error('Binance returned an invalid price.')
    }

    return market
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw error
    }

    const result = await fetchJson(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${coin.coinGeckoId}`,
      signal,
    )

    const item = result?.[0]

    if (!item || !Number.isFinite(Number(item.current_price))) {
      throw new Error('Could not retrieve the current crypto price.')
    }

    return {
      current_price: Number(item.current_price),
      market_cap: Number(item.market_cap) || null,
      total_volume: Number(item.total_volume) || 0,
      price_change_percentage_24h:
        Number(item.price_change_percentage_24h) || 0,
    }
  }
}

const fetchChartData = async (
  coin: Coin,
  range: string,
  signal: AbortSignal,
): Promise<ChartPoint[]> => {
  const config = getChartConfig(range)

  try {
    const result = await fetchBinance(
      `/klines?symbol=${coin.binanceSymbol}&interval=${config.interval}&limit=${config.limit}`,
      signal,
    )

    if (!Array.isArray(result) || result.length === 0) {
      throw new Error('Binance returned no chart data.')
    }

    return (result as unknown[][])
      .map((candle): ChartPoint => [
        Number(candle[0]),
        Number(candle[4]),
      ])
      .filter(
        (point) =>
          Number.isFinite(point[0]) &&
          Number.isFinite(point[1]) &&
          point[1] > 0,
      )
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw error
    }

    const result = await fetchJson(
      `https://api.coingecko.com/api/v3/coins/${coin.coinGeckoId}/market_chart?vs_currency=usd&days=${range}`,
      signal,
    )

    if (!Array.isArray(result?.prices)) {
      throw new Error('Historical prices are currently unavailable.')
    }

    return (result.prices as unknown[][])
      .map((point): ChartPoint => [
        Number(point[0]),
        Number(point[1]),
      ])
      .filter(
        (point) =>
          Number.isFinite(point[0]) &&
          Number.isFinite(point[1]) &&
          point[1] > 0,
      )
  }
}

function SectionHeading({
  icon,
  title,
  description,
  trailing,
}: {
  icon: React.ReactNode
  title: string
  description?: string
  trailing?: React.ReactNode
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]">
          {icon}
        </div>

        <div className="min-w-0">
          <h2 className="text-sm font-bold sm:text-base">{title}</h2>
          {description && (
            <p className="mt-1 text-xs opacity-45">{description}</p>
          )}
        </div>
      </div>

      {trailing}
    </div>
  )
}

function PriceChart({
  data,
  loading,
  range,
  onRangeChange,
  coinName,
  error,
}: {
  data: ChartPoint[]
  loading: boolean
  range: string
  onRangeChange: (range: string) => void
  coinName: string
  error: string
}) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)

  const width = 1000
  const height = 280
  const paddingTop = 22
  const paddingBottom = 25
  const chartHeight = height - paddingTop - paddingBottom

  const values = data.map((point) => point[1])
  const min = values.length ? Math.min(...values) : 0
  const max = values.length ? Math.max(...values) : 1
  const difference = max - min || Math.max(max * 0.001, 1)

  const chartMin = min - difference * 0.12
  const chartMax = max + difference * 0.12
  const chartDifference = chartMax - chartMin || 1

  const points = data.map((point, index) => ({
    x: (index / Math.max(data.length - 1, 1)) * width,
    y:
      paddingTop +
      chartHeight -
      ((point[1] - chartMin) / chartDifference) * chartHeight,
    timestamp: point[0],
    price: point[1],
  }))

  const linePath = points
    .map(
      (point, index) =>
        `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`,
    )
    .join(' ')

  const areaPath = points.length
    ? `${linePath} L ${width} ${height} L 0 ${height} Z`
    : ''

  const firstPrice = data[0]?.[1] ?? 0
  const latestPrice = data[data.length - 1]?.[1] ?? 0
  const isRising = latestPrice >= firstPrice
  const trendColor = isRising ? YES_COLOR : NO_COLOR

  const activePoint =
    hoverIndex !== null ? points[hoverIndex] : points[points.length - 1]

  const handlePointerMove = (
    event: PointerEvent<HTMLDivElement>,
  ) => {
    if (!data.length) return

    const rect = event.currentTarget.getBoundingClientRect()
    const percentage = Math.max(
      0,
      Math.min(1, (event.clientX - rect.left) / rect.width),
    )

    setHoverIndex(Math.round(percentage * (data.length - 1)))
  }

  const formatChartTime = (timestamp: number) => {
    const date = new Date(timestamp)

    if (range === '1') {
      return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      })
    }

    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }

  const tooltipPosition = activePoint
    ? (activePoint.x / width) * 100
    : 50

  return (
    <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-5 md:px-6">
        <SectionHeading
          icon={<Activity size={19} />}
          title="Price movement"
          description={`${coinName} historical price · USD`}
          trailing={
            <div className="flex gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1">
              {chartRanges.map((item) => (
                <button
                  key={item.days}
                  type="button"
                  onClick={() => {
                    onRangeChange(item.days)
                    setHoverIndex(null)
                  }}
                  className={`cursor-pointer rounded-lg px-3 py-2 text-[10px] font-bold transition ${
                    range === item.days
                      ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                      : 'opacity-45 hover:opacity-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          }
        />
      </div>

      <div className="relative p-4 md:p-6">
        {loading && data.length === 0 && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-[var(--code-bg)]/80 backdrop-blur-sm">
            <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm">
              <LoaderCircle size={17} className="animate-spin" />
              Loading chart...
            </div>
          </div>
        )}

        {data.length > 1 ? (
          <>
            <div
              className="relative cursor-crosshair"
              onPointerMove={handlePointerMove}
              onPointerLeave={() => setHoverIndex(null)}
              onPointerDown={handlePointerMove}
            >
              {hoverIndex !== null && activePoint && (
                <div
                  className="pointer-events-none absolute top-0 z-10 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2 shadow-xl"
                  style={{
                    left: `${tooltipPosition}%`,
                    transform:
                      tooltipPosition > 75
                        ? 'translateX(-100%)'
                        : tooltipPosition < 25
                          ? 'translateX(0)'
                          : 'translateX(-50%)',
                  }}
                >
                  <p className="text-[10px] opacity-45">
                    {formatChartTime(activePoint.timestamp)}
                  </p>
                  <p
                    className="mt-1 text-sm font-bold tabular-nums"
                    style={{ color: trendColor }}
                  >
                    {formatCurrency(activePoint.price)}
                  </p>
                </div>
              )}

              <svg
                viewBox={`0 0 ${width} ${height}`}
                preserveAspectRatio="none"
                className="h-[230px] w-full touch-pan-y overflow-visible sm:h-[270px]"
                role="img"
                aria-label={`${coinName} historical price chart`}
              >
                <defs>
                  <linearGradient
                    id="predictam-price-gradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor={trendColor}
                      stopOpacity="0.22"
                    />
                    <stop
                      offset="100%"
                      stopColor={trendColor}
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>

                {[0, 1, 2, 3].map((index) => {
                  const y = paddingTop + (chartHeight / 3) * index

                  return (
                    <line
                      key={index}
                      x1="0"
                      x2={width}
                      y1={y}
                      y2={y}
                      stroke="currentColor"
                      strokeOpacity="0.09"
                      strokeDasharray="4 7"
                    />
                  )
                })}

                <path d={areaPath} fill="url(#predictam-price-gradient)" />

                <path
                  d={linePath}
                  fill="none"
                  stroke={trendColor}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />

                {activePoint && (
                  <>
                    {hoverIndex !== null && (
                      <line
                        x1={activePoint.x}
                        x2={activePoint.x}
                        y1="0"
                        y2={height}
                        stroke={trendColor}
                        strokeOpacity="0.5"
                        strokeDasharray="5 5"
                      />
                    )}

                    <circle
                      cx={activePoint.x}
                      cy={activePoint.y}
                      r="9"
                      fill={trendColor}
                      opacity="0.18"
                    />
                    <circle
                      cx={activePoint.x}
                      cy={activePoint.y}
                      r="4.5"
                      fill={trendColor}
                      stroke="var(--code-bg)"
                      strokeWidth="2"
                    />
                  </>
                )}
              </svg>

              <div className="mt-3 flex justify-between text-[10px] opacity-40">
                {[
                  data[0],
                  data[Math.floor(data.length / 3)],
                  data[Math.floor((data.length * 2) / 3)],
                  data[data.length - 1],
                ]
                  .filter((point): point is ChartPoint => Boolean(point))
                  .map((point, index) => (
                    <span key={`${point[0]}-${index}`}>
                      {formatChartTime(point[0])}
                    </span>
                  ))}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
              <div>
                <p className="text-[10px] opacity-45">
                  {hoverIndex !== null ? 'Selected price' : 'Latest chart price'}
                </p>
                <p
                  className="mt-1 text-sm font-bold tabular-nums"
                  style={{ color: trendColor }}
                >
                  {activePoint ? formatCurrency(activePoint.price) : '—'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {isRising ? (
                  <TrendingUp size={15} style={{ color: trendColor }} />
                ) : (
                  <TrendingDown size={15} style={{ color: trendColor }} />
                )}
                <span
                  className="text-xs font-semibold"
                  style={{ color: trendColor }}
                >
                  {isRising ? 'Trending up' : 'Trending down'}
                </span>
                <a
                  href="https://www.binance.com/en/markets"
                  target="_blank"
                  rel="noreferrer"
                  className="ml-2 inline-flex items-center gap-1.5 text-xs opacity-45 transition hover:opacity-100"
                >
                  Market data <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </>
        ) : (
          <div className="flex h-[260px] flex-col items-center justify-center gap-3 text-sm opacity-50">
            <BarChart3 size={27} />
            {error || 'Waiting for historical price data...'}
          </div>
        )}
      </div>
    </section>
  )
}

function ParticipantActivity() {
  const participants: Participant[] = [
    {
      name: 'Alex Morgan',
      username: '@alexm',
      side: 'YES',
      amount: 125,
      time: '2 min ago',
      initials: 'AM',
    },
    {
      name: 'Sarah Chen',
      username: '@sarahc',
      side: 'NO',
      amount: 80,
      time: '8 min ago',
      initials: 'SC',
    },
    {
      name: 'David Wilson',
      username: '@davidw',
      side: 'YES',
      amount: 250,
      time: '14 min ago',
      initials: 'DW',
    },
    {
      name: 'Michael Lee',
      username: '@mlee',
      side: 'YES',
      amount: 45,
      time: '21 min ago',
      initials: 'ML',
    },
    {
      name: 'Emma Johnson',
      username: '@emmaj',
      side: 'NO',
      amount: 100,
      time: '35 min ago',
      initials: 'EJ',
    },
  ]

  const yesCount = participants.filter((person) => person.side === 'YES').length
  const noCount = participants.filter((person) => person.side === 'NO').length

  return (
    <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)]">
      <div className="border-b border-[var(--border)] px-5 py-5 md:px-6">
        <SectionHeading
          icon={<Users size={19} />}
          title="Recent participants"
          description="Community activity around this forecast"
          trailing={
            <span className="rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-[10px] font-semibold opacity-45">
              Demo activity
            </span>
          }
        />
      </div>

      <div className="grid grid-cols-2 gap-3 p-5 md:px-6">
        <div className="rounded-xl border border-[#00D6A0]/20 bg-[#00D6A0]/[0.05] p-4">
          <p className="text-xs font-medium text-[#00D6A0]">YES selections</p>
          <p className="mt-2 text-2xl font-bold tabular-nums text-[#00D6A0]">
            {yesCount}
          </p>
        </div>

        <div className="rounded-xl border border-[#EF4444]/20 bg-[#EF4444]/[0.05] p-4">
          <p className="text-xs font-medium text-[#EF4444]">NO selections</p>
          <p className="mt-2 text-2xl font-bold tabular-nums text-[#EF4444]">
            {noCount}
          </p>
        </div>
      </div>

      <div className="px-5 pb-2 md:px-6">
        <div className="mb-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider opacity-35">
          <span>Participant</span>
          <span>Selection</span>
        </div>

        <div className="divide-y divide-[var(--border)]">
          {participants.map((person) => (
            <div
              key={person.username}
              className="flex items-center justify-between gap-3 py-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-xs font-bold">
                  {person.initials}
                </div>

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{person.name}</p>
                  <p className="mt-1 text-[10px] opacity-40">
                    {person.username} · {person.time}
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right">
                <span
                  className={`inline-flex rounded-lg px-2.5 py-1 text-[10px] font-bold ${
                    person.side === 'YES'
                      ? 'bg-[#00D6A0]/10 text-[#00D6A0]'
                      : 'bg-[#EF4444]/10 text-[#EF4444]'
                  }`}
                >
                  {person.side}
                </span>
                <p className="mt-1.5 text-xs font-semibold tabular-nums">
                  {formatUSDC(person.amount)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-[var(--border)] bg-[var(--bg)]/40 px-5 py-3 md:px-6">
        <p className="text-[10px] leading-5 opacity-40">
          Illustrative participant activity. Real user profiles and selections
          will appear when the activity API is connected.
        </p>
      </div>
    </section>
  )
}

function PredictionPanel({
  selectedSide,
  setSelectedSide,
  stakeAmount,
  setStakeAmount,
  isValidStake,
  canContinue,
  yesOdds,
  noOdds,
  selectedOdds,
  numericStake,
  potentialPayout,
  potentialProfit,
  showDemoNotice,
  setShowDemoNotice,
}: {
  selectedSide: 'YES' | 'NO' | null
  setSelectedSide: (side: 'YES' | 'NO' | null) => void
  stakeAmount: string
  setStakeAmount: (amount: string) => void
  isValidStake: boolean
  canContinue: boolean
  yesOdds: number | null
  noOdds: number | null
  selectedOdds: number | null
  numericStake: number
  potentialPayout: number | null
  potentialProfit: number | null
  showDemoNotice: boolean
  setShowDemoNotice: (show: boolean) => void
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[var(--accent-border)] bg-[var(--code-bg)]">
      <div className="border-b border-[var(--border)] bg-[var(--accent-bg)]/40 p-5 md:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
              Your position
            </p>
            <h2 className="mt-2 text-xl font-bold">Make your prediction</h2>
            <p className="mt-1 text-xs opacity-50">
              Choose the outcome you believe in
            </p>
          </div>

          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--bg)] text-[var(--accent)]">
            <Activity size={20} />
          </div>
        </div>
      </div>

      <div className="p-5 md:p-6">
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => {
              setSelectedSide('YES')
              setStakeAmount('')
              setShowDemoNotice(false)
            }}
            className={`group rounded-xl border-2 p-4 text-left transition ${
              selectedSide === 'YES'
                ? 'border-[#00D6A0] bg-[#00D6A0]/[0.08]'
                : 'border-[var(--border)] hover:border-[#00D6A0]/50'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-[#00D6A0]">YES</span>
              {selectedSide === 'YES' && (
                <Check size={16} className="text-[#00D6A0]" />
              )}
            </div>
            <p className="mt-2 text-[10px] leading-4 opacity-45">
              I think it will happen
            </p>
            <p className="mt-4 text-lg font-bold tabular-nums text-[#00D6A0]">
              {formatOdds(yesOdds)}
            </p>
            <p className="mt-0.5 text-[10px] opacity-40">Indicative odds</p>
          </button>

          <button
            type="button"
            onClick={() => {
              setSelectedSide('NO')
              setStakeAmount('')
              setShowDemoNotice(false)
            }}
            className={`group rounded-xl border-2 p-4 text-left transition ${
              selectedSide === 'NO'
                ? 'border-[#EF4444] bg-[#EF4444]/[0.08]'
                : 'border-[var(--border)] hover:border-[#EF4444]/50'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-[#EF4444]">NO</span>
              {selectedSide === 'NO' && (
                <Check size={16} className="text-[#EF4444]" />
              )}
            </div>
            <p className="mt-2 text-[10px] leading-4 opacity-45">
              I don't think it will happen
            </p>
            <p className="mt-4 text-lg font-bold tabular-nums text-[#EF4444]">
              {formatOdds(noOdds)}
            </p>
            <p className="mt-0.5 text-[10px] opacity-40">Indicative odds</p>
          </button>
        </div>

        <div className="mt-4 flex items-start gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3">
          <Info size={14} className="mt-0.5 shrink-0 opacity-45" />
          <p className="text-[10px] leading-5 opacity-50">
            Indicative demo odds calculated from community sentiment. Actual
            market odds may differ.
          </p>
        </div>

        <AnimatePresence>
          {selectedSide && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: 8 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: 8 }}
              className="overflow-hidden"
            >
              <div className="mt-5">
                <div className="mb-3">
                  <h3 className="text-sm font-bold">Prediction amount</h3>
                  <p className="mt-1 text-xs opacity-45">
                    Enter the amount you want to use.
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 transition focus-within:border-[var(--accent)]">
                  <label
                    htmlFor="stake-amount"
                    className="mb-2 block text-[10px] font-semibold uppercase tracking-wider opacity-45"
                  >
                    Amount
                  </label>

                  <div className="flex items-center gap-3">
                    <input
                      id="stake-amount"
                      type="number"
                      min="0.01"
                      max="1000000"
                      step="0.01"
                      placeholder="0.00"
                      value={stakeAmount}
                      onChange={(event) => {
                        setStakeAmount(event.target.value)
                        setShowDemoNotice(false)
                      }}
                      className="w-full min-w-0 bg-transparent text-3xl font-bold outline-none placeholder:opacity-20"
                    />
                    <span className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-bold">
                      USDC
                    </span>
                  </div>
                </div>

                {stakeAmount !== '' && !isValidStake && (
                  <p className="mt-2 text-xs text-[#EF4444]">
                    Enter an amount greater than zero and no more than
                    1,000,000 USDC.
                  </p>
                )}

                {isValidStake && (
                  <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-xs opacity-45">
                        Selected position
                      </span>
                      <span
                        className={`text-xs font-bold ${
                          selectedSide === 'YES'
                            ? 'text-[#00D6A0]'
                            : 'text-[#EF4444]'
                        }`}
                      >
                        {selectedSide}
                      </span>
                    </div>

                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between gap-3">
                        <span className="text-xs opacity-50">Your stake</span>
                        <span className="font-semibold">
                          {formatUSDC(numericStake)}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-xs opacity-50">Decimal odds</span>
                        <span className="font-bold">
                          {formatOdds(selectedOdds)}
                        </span>
                      </div>

                      <div className="border-t border-[var(--border)]" />

                      <div className="flex justify-between gap-3">
                        <span className="text-xs opacity-50">
                          Potential payout
                        </span>
                        <span className="font-bold">
                          {potentialPayout === null
                            ? 'Unavailable'
                            : formatUSDC(potentialPayout)}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-xs opacity-50">
                          Potential profit
                        </span>
                        <span
                          className={`font-bold ${
                            selectedSide === 'YES'
                              ? 'text-[#00D6A0]'
                              : 'text-[#EF4444]'
                          }`}
                        >
                          {potentialProfit === null
                            ? 'Unavailable'
                            : `+${formatUSDC(potentialProfit)}`}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          disabled={!canContinue || selectedOdds === null}
          onClick={() => setShowDemoNotice(true)}
          className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#00A87D] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#008A66] disabled:cursor-not-allowed disabled:opacity-30"
        >
          Continue with {selectedSide || 'prediction'}
          <ArrowUpRight size={16} />
        </button>

        <AnimatePresence>
          {showDemoNotice && canContinue && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="mt-4 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] p-4"
            >
              <div className="mb-3 flex items-center gap-2 text-[var(--accent)]">
                <Check size={16} />
                <p className="text-sm font-bold">
                  Prediction ready for review
                </p>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between gap-3">
                  <span className="opacity-55">Prediction</span>
                  <strong>{selectedSide}</strong>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="opacity-55">Amount</span>
                  <strong>{formatUSDC(numericStake)}</strong>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="opacity-55">Potential payout</span>
                  <strong>
                    {potentialPayout === null
                      ? 'Unavailable'
                      : formatUSDC(potentialPayout)}
                  </strong>
                </div>
              </div>

              <p className="mt-3 border-t border-[var(--accent-border)] pt-3 text-xs leading-5 text-[var(--accent)]">
                This is a frontend preview. Your prediction has not been
                submitted and no USDC has been transferred.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-4 flex items-center justify-center gap-2 text-[10px] opacity-40">
          <ShieldCheck size={13} />
          Review your decision before submitting
        </div>
      </div>
    </section>
  )
}

function ForecastInformation({
  forecast,
  yesOdds,
  noOdds,
}: {
  forecast: (typeof forecasts)[number]
  yesOdds: number | null
  noOdds: number | null
}) {
  return (
    <section className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-5 md:p-6">
      <SectionHeading
        icon={<Info size={18} />}
        title="Forecast details"
        description="Key information about this forecast"
      />

      <div className="mt-5 space-y-4">
        {[
          {
            label: 'Participants',
            value: forecast.participants.toLocaleString(),
          },
          {
            label: 'YES sentiment',
            value: `${forecast.yesPercentage}%`,
            color: YES_COLOR,
          },
          {
            label: 'NO sentiment',
            value: `${forecast.noPercentage}%`,
            color: NO_COLOR,
          },
          { label: 'YES odds', value: formatOdds(yesOdds) },
          { label: 'NO odds', value: formatOdds(noOdds) },
          { label: 'Creator', value: forecast.creator },
          { label: 'Deadline', value: forecast.deadline },
          { label: 'Category', value: forecast.category },
        ].map((item, index) => (
          <div
            key={item.label}
            className={`flex items-center justify-between gap-3 ${
              index === 5 ? 'border-t border-[var(--border)] pt-4' : ''
            }`}
          >
            <span className="text-xs opacity-45">{item.label}</span>
            <span
              className="text-right text-xs font-semibold"
              style={item.color ? { color: item.color } : undefined}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

function SentimentSection({
  forecast,
}: {
  forecast: (typeof forecasts)[number]
}) {
  const [selectedRange, setSelectedRange] = useState('1D')
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)

  const width = 1000
  const height = 300
  const paddingTop = 25
  const paddingBottom = 30
  const chartHeight = height - paddingTop - paddingBottom

  const ranges = ['1H', '6H', '1D', '1W', '1M', 'ALL']

  const chartData = useMemo<SentimentPoint[]>(() => {
    const count = 80
    const currentYes = forecast.yesPercentage

    const rangeDuration: Record<string, number> = {
      '1H': 60 * 60 * 1000,
      '6H': 6 * 60 * 60 * 1000,
      '1D': 24 * 60 * 60 * 1000,
      '1W': 7 * 24 * 60 * 60 * 1000,
      '1M': 30 * 24 * 60 * 60 * 1000,
      ALL: 90 * 24 * 60 * 60 * 1000,
    }

    const duration = rangeDuration[selectedRange]
    const now = Date.now()

    return Array.from({ length: count }, (_, index) => {
      const progress = index / (count - 1)

      const movement =
        Math.sin(index * 0.34) * 5 +
        Math.sin(index * 0.13) * 3 +
        Math.cos(index * 0.57) * 1.5

      const yes = Math.max(
        2,
        Math.min(98, currentYes + movement * (1 - progress)),
      )

      return {
        timestamp: now - duration + progress * duration,
        yes,
        no: 100 - yes,
      }
    })
  }, [forecast.yesPercentage, selectedRange])

  const points = chartData.map((point, index) => {
    const x = (index / (chartData.length - 1)) * width

    return {
      ...point,
      x,
      yesY: paddingTop + chartHeight - (point.yes / 100) * chartHeight,
      noY: paddingTop + chartHeight - (point.no / 100) * chartHeight,
    }
  })

  const yesPath = points
    .map(
      (point, index) =>
        `${index === 0 ? 'M' : 'L'} ${point.x} ${point.yesY}`,
    )
    .join(' ')

  const noPath = points
    .map(
      (point, index) =>
        `${index === 0 ? 'M' : 'L'} ${point.x} ${point.noY}`,
    )
    .join(' ')

  const yesAreaPath = points.length
    ? `${yesPath} L ${width} ${height} L 0 ${height} Z`
    : ''

  const activePoint =
    hoverIndex !== null ? points[hoverIndex] : points[points.length - 1]

  const tooltipPosition = activePoint
    ? (activePoint.x / width) * 100
    : 50

  const handlePointerMove = (
    event: PointerEvent<HTMLDivElement>,
  ) => {
    if (!points.length) return

    const rect = event.currentTarget.getBoundingClientRect()
    const percentage = Math.max(
      0,
      Math.min(1, (event.clientX - rect.left) / rect.width),
    )

    setHoverIndex(Math.round(percentage * (points.length - 1)))
  }

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp)

    if (selectedRange === '1H' || selectedRange === '6H') {
      return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      })
    }

    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }

  const timeLabelIndexes = [0, 0.33, 0.66, 1].map((position) =>
    Math.round(position * (chartData.length - 1)),
  )

  return (
    <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-5 md:px-6">
        <SectionHeading
          icon={<TrendingUp size={19} />}
          title="Community sentiment"
          description="YES and NO sentiment history"
          trailing={
            <div className="flex flex-wrap gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1">
              {ranges.map((range) => (
                <button
                  key={range}
                  type="button"
                  onClick={() => {
                    setSelectedRange(range)
                    setHoverIndex(null)
                  }}
                  className={`cursor-pointer rounded-lg px-2.5 py-2 text-[10px] font-bold transition ${
                    selectedRange === range
                      ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                      : 'opacity-45 hover:opacity-100'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          }
        />
      </div>

      <div className="grid grid-cols-2 gap-3 px-5 pt-5 md:px-6">
        <div className="rounded-xl border border-[#00D6A0]/20 bg-[#00D6A0]/[0.05] p-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#00D6A0]" />
            <span className="text-xs font-semibold text-[#00D6A0]">YES</span>
          </div>
          <p className="mt-2 text-2xl font-bold tabular-nums text-[#00D6A0]">
            {forecast.yesPercentage}%
          </p>
        </div>

        <div className="rounded-xl border border-[#EF4444]/20 bg-[#EF4444]/[0.05] p-4">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#EF4444]" />
            <span className="text-xs font-semibold text-[#EF4444]">NO</span>
          </div>
          <p className="mt-2 text-2xl font-bold tabular-nums text-[#EF4444]">
            {forecast.noPercentage}%
          </p>
        </div>
      </div>

      <div className="relative px-4 pb-5 pt-7 md:px-6">
        {activePoint && hoverIndex !== null && (
          <div
            className="pointer-events-none absolute top-3 z-20 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 shadow-2xl"
            style={{
              left: `${tooltipPosition}%`,
              transform:
                tooltipPosition > 75
                  ? 'translateX(-100%)'
                  : tooltipPosition < 25
                    ? 'translateX(0)'
                    : 'translateX(-50%)',
            }}
          >
            <p className="mb-2 whitespace-nowrap text-[10px] opacity-40">
              {formatTime(activePoint.timestamp)}
            </p>

            <div className="flex items-center justify-between gap-6">
              <span className="flex items-center gap-2 text-xs font-semibold text-[#00D6A0]">
                <span className="h-2 w-2 rounded-full bg-[#00D6A0]" />
                YES
              </span>
              <span className="text-sm font-bold tabular-nums text-[#00D6A0]">
                {activePoint.yes.toFixed(1)}%
              </span>
            </div>

            <div className="mt-2 flex items-center justify-between gap-6">
              <span className="flex items-center gap-2 text-xs font-semibold text-[#EF4444]">
                <span className="h-2 w-2 rounded-full bg-[#EF4444]" />
                NO
              </span>
              <span className="text-sm font-bold tabular-nums text-[#EF4444]">
                {activePoint.no.toFixed(1)}%
              </span>
            </div>
          </div>
        )}

        <div
          className="relative cursor-crosshair"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setHoverIndex(null)}
          onPointerDown={handlePointerMove}
        >
          <svg
            viewBox={`0 0 ${width} ${height}`}
            preserveAspectRatio="none"
            className="h-[260px] w-full touch-pan-y overflow-visible sm:h-[300px]"
            role="img"
            aria-label="YES and NO sentiment history chart"
          >
            <defs>
              <linearGradient
                id="predictam-yes-area"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={YES_COLOR} stopOpacity="0.17" />
                <stop offset="100%" stopColor={YES_COLOR} stopOpacity="0" />
              </linearGradient>
            </defs>

            {[0, 25, 50, 75, 100].map((level) => {
              const y =
                paddingTop + chartHeight - (level / 100) * chartHeight

              return (
                <g key={level}>
                  <line
                    x1="0"
                    x2={width}
                    y1={y}
                    y2={y}
                    stroke="currentColor"
                    strokeOpacity="0.09"
                    strokeDasharray="3 7"
                  />
                  <text
                    x="0"
                    y={y - 7}
                    fill="currentColor"
                    fillOpacity="0.35"
                    fontSize="17"
                  >
                    {level}%
                  </text>
                </g>
              )
            })}

            <path d={yesAreaPath} fill="url(#predictam-yes-area)" />

            <path
              d={noPath}
              fill="none"
              stroke={NO_COLOR}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />

            <path
              d={yesPath}
              fill="none"
              stroke={YES_COLOR}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />

            {activePoint && (
              <>
                {hoverIndex !== null && (
                  <line
                    x1={activePoint.x}
                    x2={activePoint.x}
                    y1={paddingTop}
                    y2={height - paddingBottom}
                    stroke="currentColor"
                    strokeOpacity="0.4"
                    strokeDasharray="5 6"
                  />
                )}

                <circle
                  cx={activePoint.x}
                  cy={activePoint.yesY}
                  r="9"
                  fill={YES_COLOR}
                  opacity="0.18"
                />
                <circle
                  cx={activePoint.x}
                  cy={activePoint.yesY}
                  r="4.5"
                  fill={YES_COLOR}
                  stroke="var(--code-bg)"
                  strokeWidth="2"
                />

                <circle
                  cx={activePoint.x}
                  cy={activePoint.noY}
                  r="9"
                  fill={NO_COLOR}
                  opacity="0.18"
                />
                <circle
                  cx={activePoint.x}
                  cy={activePoint.noY}
                  r="4.5"
                  fill={NO_COLOR}
                  stroke="var(--code-bg)"
                  strokeWidth="2"
                />
              </>
            )}
          </svg>

          <div className="mt-3 flex justify-between text-[10px] opacity-40">
            {timeLabelIndexes.map((index, labelIndex) => {
              const point = chartData[index]

              return (
                <span key={`${index}-${labelIndex}`}>
                  {point ? formatTime(point.timestamp) : '—'}
                </span>
              )
            })}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#00D6A0]" />
              <span className="text-xs font-semibold text-[#00D6A0]">YES</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#EF4444]" />
              <span className="text-xs font-semibold text-[#EF4444]">NO</span>
            </div>
          </div>

          <p className="text-[10px] opacity-40">
            {hoverIndex !== null ? 'Viewing historical sentiment' : 'Latest sentiment'}
          </p>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
          <Info size={15} className="mt-0.5 shrink-0 opacity-45" />
          <p className="text-xs leading-6 opacity-50">
            This chart currently uses illustrative demo history based on the
            latest community sentiment. It does not represent verified
            historical market data. Real historical data will be connected
            through an API.
          </p>
        </div>
      </div>
    </section>
  )
}

export default function ForecastDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const forecast = forecasts.find((item) => item.id === Number(id))
  const isCrypto = forecast?.category === 'Crypto & Finance'

  const forecastCoinId = forecast
    ? inferCoinId(forecast.question)
    : null

  const selectedCoin =
    COINS.find((coin) => coin.id === forecastCoinId) ?? null

  const coinName = selectedCoin?.name ?? ''
  const coinSymbol = selectedCoin?.symbol ?? ''

  const [selectedRange, setSelectedRange] = useState('7')
  const [selectedSide, setSelectedSide] = useState<'YES' | 'NO' | null>(null)
  const [stakeAmount, setStakeAmount] = useState('')
  const [market, setMarket] = useState<MarketData | null>(null)
  const [chartData, setChartData] = useState<ChartPoint[]>([])
  const [loading, setLoading] = useState(false)
  const [liveUpdating, setLiveUpdating] = useState(false)
  const [marketError, setMarketError] = useState('')
  const [chartError, setChartError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [showDemoNotice, setShowDemoNotice] = useState(false)

  const previousPriceRef = useRef<number | null>(null)

  const [priceDirection, setPriceDirection] = useState<
    'up' | 'down' | 'flat'
  >('flat')

  const isValidStake =
    stakeAmount.trim() !== '' &&
    Number.isFinite(Number(stakeAmount)) &&
    Number(stakeAmount) > 0 &&
    Number(stakeAmount) <= 1000000

  const canContinue = Boolean(selectedSide) && isValidStake

  const yesOdds = forecast
    ? calculateDecimalOdds(forecast.yesPercentage)
    : null

  const noOdds = forecast
    ? calculateDecimalOdds(forecast.noPercentage)
    : null

  const selectedOdds =
    selectedSide === 'YES'
      ? yesOdds
      : selectedSide === 'NO'
        ? noOdds
        : null

  const numericStake = isValidStake ? Number(stakeAmount) : 0

  const potentialPayout =
    isValidStake && selectedOdds !== null
      ? numericStake * selectedOdds
      : null

  const potentialProfit =
    potentialPayout !== null
      ? potentialPayout - numericStake
      : null

  useEffect(() => {
    setSelectedRange('7')
    setSelectedSide(null)
    setStakeAmount('')
    setMarket(null)
    setChartData([])
    setLoading(false)
    setLiveUpdating(false)
    setMarketError('')
    setChartError('')
    setLastUpdated(null)
    setShowDemoNotice(false)
    setPriceDirection('flat')
    previousPriceRef.current = null
  }, [forecast?.id])

  useEffect(() => {
    if (!forecast || !isCrypto || !selectedCoin) return

    let active = true
    let requestController: AbortController | null = null

    const coin = selectedCoin

    const updateLiveMarket = async () => {
      requestController?.abort()

      const controller = new AbortController()
      requestController = controller

      setLiveUpdating(true)

      try {
        const latestMarket = await fetchMarketData(
          coin,
          controller.signal,
        )

        if (!active || controller.signal.aborted) return

        const timestamp = Date.now()
        const previousPrice = previousPriceRef.current

        if (previousPrice !== null) {
          if (latestMarket.current_price > previousPrice) {
            setPriceDirection('up')
          } else if (latestMarket.current_price < previousPrice) {
            setPriceDirection('down')
          } else {
            setPriceDirection('flat')
          }
        }

        previousPriceRef.current = latestMarket.current_price

        setMarket(latestMarket)
        setLastUpdated(new Date(timestamp))
        setMarketError('')

        setChartData((previous) => {
          const updated = [...previous]
          const lastPoint = updated[updated.length - 1]

          if (!lastPoint || timestamp - lastPoint[0] >= 1000) {
            updated.push([timestamp, latestMarket.current_price])
          } else {
            updated[updated.length - 1] = [
              timestamp,
              latestMarket.current_price,
            ]
          }

          return updated.slice(-MAX_LIVE_POINTS)
        })
      } catch (error) {
        if (
          active &&
          error instanceof Error &&
          error.name !== 'AbortError'
        ) {
          setMarketError(error.message)
        }
      } finally {
        if (active && requestController === controller) {
          setLiveUpdating(false)
        }
      }
    }

    updateLiveMarket()

    const interval = window.setInterval(
      updateLiveMarket,
      LIVE_UPDATE_INTERVAL,
    )

    return () => {
      active = false
      window.clearInterval(interval)
      requestController?.abort()
    }
  }, [forecast?.id, isCrypto, selectedCoin?.id, refreshKey])

  useEffect(() => {
    if (!forecast || !isCrypto || !selectedCoin) return

    const coin = selectedCoin
    const controller = new AbortController()
    let active = true

    const loadChart = async () => {
      setLoading(true)
      setChartError('')

      try {
        const result = await fetchChartData(
          coin,
          selectedRange,
          controller.signal,
        )

        if (!active || controller.signal.aborted) return

        setChartData((previous) => {
          if (!previous.length) return result

          const latestHistoryTime = result[result.length - 1]?.[0] ?? 0

          const newerLivePoints = previous.filter(
            (point) => point[0] > latestHistoryTime,
          )

          return [...result, ...newerLivePoints].slice(-MAX_LIVE_POINTS)
        })
      } catch (error) {
        if (
          active &&
          error instanceof Error &&
          error.name !== 'AbortError'
        ) {
          setChartError(error.message)
        }
      } finally {
        if (active) setLoading(false)
      }
    }

    loadChart()

    return () => {
      active = false
      controller.abort()
    }
  }, [
    forecast?.id,
    isCrypto,
    selectedCoin?.id,
    selectedRange,
    refreshKey,
  ])

 
  if (!forecast) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg)] px-6">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--code-bg)]">
          <BarChart3 size={30} className="opacity-45" />
        </div>

        <h1 className="text-2xl font-bold">Forecast not found</h1>
        <p className="mt-2 max-w-sm text-center text-sm leading-6 opacity-50">
          This forecast may have been removed or does not exist.
        </p>

        <button
          type="button"
          onClick={() => navigate('/explore')}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold transition hover:border-[var(--accent-border)]"
        >
          <ArrowLeft size={15} />
          Back to Explore
        </button>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[var(--bg)]">
      <div className="mx-auto max-w-[1500px] px-4 pb-12 pt-5 sm:px-7 lg:px-10">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 text-xs font-semibold opacity-45 transition hover:opacity-100"
          >
            <ArrowLeft size={15} />
            Back to Explore
          </Link>

          <div className="flex items-center gap-2 text-[10px] opacity-35">
            <span>Explore</span>
            <ChevronRight size={12} />
            <span>{forecast.category}</span>
            <ChevronRight size={12} />
            <span className="max-w-[150px] truncate opacity-80">
              Forecast #{forecast.id}
            </span>
          </div>
        </div>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="relative mb-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-5 sm:p-7 lg:p-8"
        >
          <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[var(--accent)]/[0.06] blur-3xl" />

          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] px-2.5 py-1.5 text-[10px] font-bold text-[var(--accent)]">
                {forecast.category}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-[10px] font-medium opacity-55">
                <Clock3 size={12} />
                Deadline: {forecast.deadline}
              </span>
            </div>

            <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-4xl">
                <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                  Forecast #{forecast.id}
                </p>

                <h1 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl lg:text-[2.6rem]">
                  {forecast.question}
                </h1>

                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs opacity-50">
                  <span className="inline-flex items-center gap-1.5">
                    <Users size={14} />
                    {forecast.participants.toLocaleString()} participants
                  </span>

                  <span>
                    Created by{' '}
                    <strong className="font-semibold opacity-100">
                      {forecast.creator}
                    </strong>
                  </span>
                </div>
              </div>

              {isCrypto && (
                <div className="flex shrink-0 items-center gap-3 self-start rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 lg:self-auto">
                  <span className="relative flex h-2.5 w-2.5">
                    <span
                      className={`absolute inline-flex h-full w-full animate-ping rounded-full ${
                        liveUpdating ? 'bg-[var(--accent)]' : 'bg-green-500'
                      } opacity-40`}
                    />
                    <span
                      className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                        liveUpdating ? 'bg-[var(--accent)]' : 'bg-green-500'
                      }`}
                    />
                  </span>

                  <div>
                    <p className="text-xs font-bold">
                      {liveUpdating ? 'Updating market' : 'Live market data'}
                    </p>
                    <p className="mt-0.5 text-[10px] opacity-40">
                      Refreshes every 10 seconds
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.section>

        {isCrypto && !selectedCoin && (
          <section className="mb-6 rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-6">
            <div className="flex items-center gap-3">
              <Info size={20} className="text-[var(--accent)]" />
              <div>
                <h2 className="font-bold">Crypto asset not recognised</h2>
                <p className="mt-1 text-sm opacity-50">
                  This forecast does not currently match one of the supported
                  crypto assets.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="mt-5 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold transition hover:border-[var(--accent-border)]"
            >
              Back to Explore
            </button>
          </section>
        )}

        {isCrypto && selectedCoin && (
          <>
           

            <section className="mb-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)]">
              <div className="grid grid-cols-1 divide-y divide-[var(--border)] md:grid-cols-3 md:divide-x md:divide-y-0">
                <div className="p-5 md:p-6">
                  <p className="text-xs opacity-45">
                    {coinName} price
                  </p>

                  {market ? (
                    <motion.p
                      key={`${selectedCoin.id}-${market.current_price}`}
                      initial={{ opacity: 0.5, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-2 text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl"
                      style={{
                        color:
                          priceDirection === 'down'
                            ? NO_COLOR
                            : priceDirection === 'up'
                              ? YES_COLOR
                              : 'var(--text-h)',
                      }}
                    >
                      {formatCurrency(market.current_price)}
                    </motion.p>
                  ) : (
                    <p className="mt-2 text-2xl font-bold opacity-35">
                      {liveUpdating ? 'Loading...' : 'Unavailable'}
                    </p>
                  )}

                  {market && (
                    <p
                      className={`mt-2 flex items-center gap-1.5 text-xs font-semibold ${
                        market.price_change_percentage_24h >= 0
                          ? 'text-[#00D6A0]'
                          : 'text-[#EF4444]'
                      }`}
                    >
                      {market.price_change_percentage_24h >= 0 ? (
                        <ArrowUpRight size={14} />
                      ) : (
                        <ArrowDownRight size={14} />
                      )}
                      {Math.abs(market.price_change_percentage_24h).toFixed(2)}%
                      <span className="font-normal opacity-50">
                        past 24 hours
                      </span>
                    </p>
                  )}
                </div>

                <div className="p-5 md:p-6">
                  <p className="text-xs opacity-45">24-hour trading volume</p>
                  <p className="mt-2 text-3xl font-extrabold tracking-tight tabular-nums">
                    {market
                      ? `$${formatCompact(market.total_volume)}`
                      : '—'}
                  </p>
                  <p className="mt-2 text-xs opacity-40">
                    {coinSymbol}/USDT market
                  </p>
                </div>

                <div className="flex flex-col justify-between gap-4 p-5 md:p-6">
                  <div>
                    <p className="text-xs opacity-45">Last updated</p>
                    <p className="mt-2 text-xl font-bold tabular-nums">
                      {lastUpdated
                        ? lastUpdated.toLocaleTimeString()
                        : 'Waiting for data'}
                    </p>
                    <p className="mt-1 text-[10px] opacity-35">
                      Automatic market refresh
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setRefreshKey((value) => value + 1)}
                    className="inline-flex cursor-pointer items-center justify-center gap-2 self-start rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-semibold opacity-65 transition hover:border-[var(--accent-border)] hover:opacity-100"
                  >
                    <RefreshCw
                      size={13}
                      className={liveUpdating ? 'animate-spin' : ''}
                    />
                    Refresh data
                  </button>
                </div>
              </div>

              {marketError && (
                <p className="border-t border-[var(--border)] px-5 py-3 text-xs text-[#EF4444] md:px-6">
                  {marketError}
                </p>
              )}
            </section>

            <div className="mb-7 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
              <div className="min-w-0 space-y-6 lg:col-span-8">
                <PriceChart
                  data={chartData}
                  loading={loading}
                  range={selectedRange}
                  onRangeChange={setSelectedRange}
                  coinName={coinName}
                  error={chartError}
                />

                <ParticipantActivity />

                <section className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-5 md:p-6">
                  <SectionHeading
                    icon={<Activity size={19} />}
                    title="Market statistics"
                    description="Additional information about this asset"
                  />

                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                      <p className="text-[10px] opacity-40">Asset</p>
                      <p className="mt-2 text-sm font-bold">{coinName}</p>
                    </div>

                    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                      <p className="text-[10px] opacity-40">Symbol</p>
                      <p className="mt-2 text-sm font-bold">{coinSymbol}</p>
                    </div>

                    <div className="col-span-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:col-span-1">
                      <p className="text-[10px] opacity-40">Market cap</p>
                      <p className="mt-2 text-sm font-bold">
                        {market?.market_cap
                          ? `$${formatCompact(market.market_cap)}`
                          : 'Unavailable'}
                      </p>
                    </div>
                  </div>
                </section>
              </div>

              <aside className="space-y-5 lg:col-span-4">
                <div className="lg:sticky lg:top-24">
                  <PredictionPanel
                    selectedSide={selectedSide}
                    setSelectedSide={setSelectedSide}
                    stakeAmount={stakeAmount}
                    setStakeAmount={setStakeAmount}
                    isValidStake={isValidStake}
                    canContinue={canContinue}
                    yesOdds={yesOdds}
                    noOdds={noOdds}
                    selectedOdds={selectedOdds}
                    numericStake={numericStake}
                    potentialPayout={potentialPayout}
                    potentialProfit={potentialProfit}
                    showDemoNotice={showDemoNotice}
                    setShowDemoNotice={setShowDemoNotice}
                  />

                  <div className="mt-5">
                    <ForecastInformation
                      forecast={forecast}
                      yesOdds={yesOdds}
                      noOdds={noOdds}
                    />
                  </div>
                </div>
              </aside>
            </div>
          </>
        )}

        {!isCrypto && (
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <section className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-5 md:p-7">
                <SectionHeading
                  icon={<BarChart3 size={20} />}
                  title="Forecast overview"
                  description="Understand the question and its context"
                />

                <p className="mt-5 text-sm leading-7 opacity-55">
                  Review the available evidence, historical developments and
                  relevant indicators surrounding this forecast before making
                  your prediction.
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                    <p className="text-[10px] opacity-40">Community size</p>
                    <p className="mt-2 text-xl font-bold tabular-nums">
                      {forecast.participants.toLocaleString()}
                    </p>
                    <p className="mt-1 text-[10px] opacity-40">
                      Participants
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                    <p className="text-[10px] opacity-40">Forecast deadline</p>
                    <p className="mt-2 text-sm font-bold">
                      {forecast.deadline}
                    </p>
                    <p className="mt-1 text-[10px] opacity-40">
                      Resolution target
                    </p>
                  </div>
                </div>
              </section>

              <SentimentSection forecast={forecast} />

              <ParticipantActivity />

              <section className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-5 md:p-7">
                <SectionHeading
                  icon={<Sparkles size={20} />}
                  title="Analysis & research"
                  description="Evaluate both sides before making a prediction"
                />

                <p className="mt-5 text-sm leading-7 opacity-55">
                  Use relevant news, historical developments and supporting
                  evidence to evaluate this forecast. Consider both the factors
                  that could make the outcome happen and the factors that could
                  prevent it.
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#00D6A0]/20 bg-[#00D6A0]/[0.04] p-5">
                    <div className="mb-4 flex items-center gap-2">
                      <ArrowUpRight size={17} className="text-[#00D6A0]" />
                      <h3 className="text-sm font-bold">Factors supporting YES</h3>
                    </div>
                    <p className="text-xs leading-6 opacity-50">
                      Identify developments, trends and evidence that could
                      support this forecast.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#EF4444]/20 bg-[#EF4444]/[0.04] p-5">
                    <div className="mb-4 flex items-center gap-2">
                      <ArrowDownRight size={17} className="text-[#EF4444]" />
                      <h3 className="text-sm font-bold">Factors supporting NO</h3>
                    </div>
                    <p className="text-xs leading-6 opacity-50">
                      Examine risks, opposing evidence and possible obstacles.
                    </p>
                  </div>
                </div>
              </section>
            </div>

            <aside className="space-y-5 lg:col-span-4">
              <div className="lg:sticky lg:top-24">
                <PredictionPanel
                  selectedSide={selectedSide}
                  setSelectedSide={setSelectedSide}
                  stakeAmount={stakeAmount}
                  setStakeAmount={setStakeAmount}
                  isValidStake={isValidStake}
                  canContinue={canContinue}
                  yesOdds={yesOdds}
                  noOdds={noOdds}
                  selectedOdds={selectedOdds}
                  numericStake={numericStake}
                  potentialPayout={potentialPayout}
                  potentialProfit={potentialProfit}
                  showDemoNotice={showDemoNotice}
                  setShowDemoNotice={setShowDemoNotice}
                />

                <div className="mt-5">
                  <ForecastInformation
                    forecast={forecast}
                    yesOdds={yesOdds}
                    noOdds={noOdds}
                  />
                </div>
              </div>
            </aside>
          </div>
        )}

        <div className="mt-8 flex items-start gap-3 border-t border-[var(--border)] py-6">
          <Info size={16} className="mt-1 shrink-0 opacity-40" />
          <p className="text-[10px] leading-6 opacity-40">
            Market information is provided for research and informational
            purposes. Historical market performance does not guarantee future
            results. Forecast sentiment is not a guaranteed probability of the
            final outcome. Displayed odds and potential payouts are illustrative
            estimates, not guaranteed returns. Cryptocurrency prices are
            sourced from Binance, with CoinGecko as a fallback provider.
          </p>
        </div>
      </div>
    </main>
  )
}
