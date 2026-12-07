
import { useEffect, useMemo, useRef, useState } from 'react'
import type { PointerEvent, ReactNode } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  Activity,
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Bookmark,
  Check,
  ChevronDown,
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

interface MarketData {
  current_price: number
  market_cap: number | null
  total_volume: number
  price_change_percentage_24h: number
}

type ChartPoint = [number, number]

interface Coin {
  id: string
  name: string
  symbol: string
  binanceSymbol: string
  coinGeckoId: string
  image: string
  chartColor: string
}

const COINS: Coin[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    binanceSymbol: 'BTCUSDT',
    coinGeckoId: 'bitcoin',
    image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
    chartColor: '#F7931A',
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    binanceSymbol: 'ETHUSDT',
    coinGeckoId: 'ethereum',
    image: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
    chartColor: '#627EEA',
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    binanceSymbol: 'SOLUSDT',
    coinGeckoId: 'solana',
    image: 'https://assets.coingecko.com/coins/images/4128/large/solana.png',
    chartColor: '#9945FF',
  },
  {
    id: 'ripple',
    name: 'XRP',
    symbol: 'XRP',
    binanceSymbol: 'XRPUSDT',
    coinGeckoId: 'ripple',
    image: 'https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png',
    chartColor: '#00AAE4',
  },
  {
    id: 'binancecoin',
    name: 'BNB',
    symbol: 'BNB',
    binanceSymbol: 'BNBUSDT',
    coinGeckoId: 'binancecoin',
    image: 'https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png',
    chartColor: '#F3BA2F',
  },
]

const BINANCE_HOSTS = [
  'https://data-api.binance.vision/api/v3',
  'https://api.binance.com/api/v3',
  'https://api1.binance.com/api/v3',
]

const BINANCE_WEBSOCKET_HOSTS = [
  'wss://stream.binance.com:9443/ws/',
  'wss://stream.binance.com:443/ws/',
]

const YES_COLOR = '#00A87D'
const NO_COLOR = '#EF4444'
const MARKET_SNAPSHOT_INTERVAL = 60_000
const LIVE_RENDER_INTERVAL = 100
const REQUEST_TIMEOUT = 5_000
const MAX_LIVE_POINTS = 500

const chartRanges = [
  { label: '1H', days: '1h' },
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

const formatPercentage = (value: number) =>
  `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`

const formatCredits = (value: number) =>
  new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 }).format(value)

const inferCoinId = (question: string): string | null => {
  const value = question.toLowerCase()

  if (value.includes('bitcoin') || value.includes('btc')) return 'bitcoin'
  if (value.includes('ethereum') || value.includes('eth')) return 'ethereum'
  if (value.includes('solana') || value.includes('sol')) return 'solana'
  if (value.includes('xrp') || value.includes('ripple')) return 'ripple'
  if (value.includes('bnb') || value.includes('binance coin')) return 'binancecoin'

  return null
}

const getChartConfig = (range: string) => {
  switch (range) {
    case '1h':
      return { interval: '1m', limit: 60 }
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

const fetchJson = async (url: string, signal: AbortSignal) => {
  const controller = new AbortController()
  const abortRequest = () => controller.abort()

  signal.addEventListener('abort', abortRequest, { once: true })

  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT)

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    })

    if (!response.ok) {
      throw new Error(`Request failed (${response.status}).`)
    }

    return await response.json()
  } finally {
    window.clearTimeout(timeout)
    signal.removeEventListener('abort', abortRequest)
  }
}

const fetchBinance = async (path: string, signal: AbortSignal) =>
  Promise.any(BINANCE_HOSTS.map((host) => fetchJson(`${host}${path}`, signal)))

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
      total_volume: Number(result.quoteVolume) || 0,
      price_change_percentage_24h: Number(result.priceChangePercent) || 0,
    }

    if (!Number.isFinite(market.current_price) || market.current_price <= 0) {
      throw new Error('Invalid market price returned.')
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
  icon: ReactNode
  title: string
  description?: string
  trailing?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] opacity-80">
          {icon}
        </div>

        <div className="min-w-0">
          <h2 className="text-sm font-bold">{title}</h2>

          {description && (
            <p className="mt-1 text-[11px] opacity-45">{description}</p>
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
  currentPrice,
  coinColor,
}: {
  data: ChartPoint[]
  loading: boolean
  range: string
  onRangeChange: (range: string) => void
  coinName: string
  error: string
  currentPrice: number | null
  coinColor: string
}) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)

  const width = 1000
  const height = 270
  const top = 15
  const bottom = 20
  const plotWidth = 860
  const axisX = 875
  const chartHeight = height - top - bottom

  const values = data.map((point) => point[1])

  if (currentPrice !== null && currentPrice > 0) {
    values.push(currentPrice)
  }

  const min = values.length ? Math.min(...values) : 0
  const max = values.length ? Math.max(...values) : 1
  const difference = max - min || Math.max(max * 0.001, 1)
  const chartMin = min - difference * 0.12
  const chartMax = max + difference * 0.12
  const chartDifference = chartMax - chartMin || 1

  const getY = (price: number) =>
    top + chartHeight - ((price - chartMin) / chartDifference) * chartHeight

  const points = data.map((point, index) => ({
    x: (index / Math.max(data.length - 1, 1)) * plotWidth,
    y: getY(point[1]),
    timestamp: point[0],
    price: point[1],
  }))

  const linePath = points
    .map((point, index) =>
      `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`,
    )
    .join(' ')

  const areaPath = points.length
    ? `${linePath} L ${plotWidth} ${height} L 0 ${height} Z`
    : ''

  const firstPrice = data[0]?.[1] ?? 0
  const latestPrice = currentPrice ?? data[data.length - 1]?.[1] ?? 0
  const rising = latestPrice >= firstPrice
  const activePoint =
    hoverIndex !== null ? points[hoverIndex] : points[points.length - 1]

  const priceLevels = Array.from({ length: 5 }, (_, index) => {
    const price = chartMax - (chartDifference / 4) * index

    return {
      price,
      y: top + (chartHeight / 4) * index,
    }
  })

  const livePriceY =
    currentPrice !== null && currentPrice > 0
      ? getY(currentPrice)
      : null

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!data.length) return

    const rect = event.currentTarget.getBoundingClientRect()

    const percentage = Math.max(
      0,
      Math.min(1, (event.clientX - rect.left) / rect.width),
    )

    setHoverIndex(Math.round(percentage * (data.length - 1)))
  }

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp)

    if (range === '1h' || range === '1') {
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

  return (
    <section className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
        <div>
          <p className="text-xs font-semibold">{coinName} price chart</p>

          <p className="mt-1 text-[10px] opacity-40">
            Live market data · USD
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--code-bg)] p-1">
          {chartRanges.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                onRangeChange(item.days)
                setHoverIndex(null)
              }}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-[10px] font-bold transition ${
                range === item.days
                  ? 'text-white'
                  : 'opacity-45 hover:opacity-100'
              }`}
              style={
                range === item.days
                  ? { backgroundColor: coinColor }
                  : undefined
              }
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative pt-5">
        {loading && data.length === 0 && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-[var(--bg)]/70">
            <div className="flex items-center gap-2 text-xs opacity-60">
              <LoaderCircle size={15} className="animate-spin" />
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
                  className="pointer-events-none absolute top-0 z-10 rounded-lg border border-[var(--border)] bg-[var(--code-bg)] px-3 py-2 shadow-xl"
                  style={{
                    left: `${(activePoint.x / width) * 100}%`,
                    transform:
                      activePoint.x / width > 0.75
                        ? 'translateX(-100%)'
                        : activePoint.x / width < 0.25
                          ? 'translateX(0)'
                          : 'translateX(-50%)',
                  }}
                >
                  <p className="text-[10px] opacity-45">
                    {formatTime(activePoint.timestamp)}
                  </p>

                  <p
                    className="mt-1 text-sm font-bold tabular-nums"
                    style={{ color: coinColor }}
                  >
                    {formatCurrency(activePoint.price)}
                  </p>
                </div>
              )}

              <svg
                viewBox={`0 0 ${width} ${height}`}
                preserveAspectRatio="none"
                className="h-[250px] w-full touch-pan-y overflow-visible sm:h-[285px]"
                role="img"
                aria-label={`${coinName} live price chart`}
              >
                <defs>
                  <linearGradient
                    id="predictam-market-area"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stopColor={coinColor}
                      stopOpacity="0.22"
                    />

                    <stop
                      offset="100%"
                      stopColor={coinColor}
                      stopOpacity="0"
                    />
                  </linearGradient>
                </defs>

                {priceLevels.map((level, index) => (
                  <g key={index}>
                    <line
                      x1="0"
                      x2={plotWidth}
                      y1={level.y}
                      y2={level.y}
                      stroke="currentColor"
                      strokeOpacity="0.09"
                    />

                    <text
                      x={axisX}
                      y={level.y + 4}
                      fill="currentColor"
                      fillOpacity="0.45"
                      fontSize="12"
                      textAnchor="start"
                    >
                      {formatCurrency(level.price)}
                    </text>
                  </g>
                ))}

                <path
                  d={areaPath}
                  fill="url(#predictam-market-area)"
                />

                <path
                  d={linePath}
                  fill="none"
                  stroke={coinColor}
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                />

                {livePriceY !== null && (
                  <g>
                    <line
                      x1="0"
                      x2={plotWidth}
                      y1={livePriceY}
                      y2={livePriceY}
                      stroke={coinColor}
                      strokeWidth="1.5"
                      strokeDasharray="6 5"
                      strokeOpacity="0.9"
                    />

                    <rect
                      x={axisX - 5}
                      y={livePriceY - 12}
                      width="125"
                      height="24"
                      rx="5"
                      fill={coinColor}
                    />

                    <text
                      x={axisX + 57}
                      y={livePriceY + 4}
                      fill="#171717"
                      fontSize="12"
                      fontWeight="700"
                      textAnchor="middle"
                    >
                      {formatCurrency(currentPrice!)}
                    </text>
                  </g>
                )}

                {activePoint && (
                  <>
                    {hoverIndex !== null && (
                      <line
                        x1={activePoint.x}
                        x2={activePoint.x}
                        y1="0"
                        y2={height}
                        stroke={coinColor}
                        strokeOpacity="0.45"
                        strokeDasharray="5 5"
                      />
                    )}

                    <circle
                      cx={activePoint.x}
                      cy={activePoint.y}
                      r="8"
                      fill={coinColor}
                      opacity="0.18"
                    />

                    <circle
                      cx={activePoint.x}
                      cy={activePoint.y}
                      r="4"
                      fill={coinColor}
                      stroke="var(--bg)"
                      strokeWidth="2"
                    />
                  </>
                )}
              </svg>

              <div className="mt-2 flex justify-between pr-[14%] text-[10px] opacity-40">
                {[
                  data[0],
                  data[Math.floor(data.length / 3)],
                  data[Math.floor((data.length * 2) / 3)],
                  data[data.length - 1],
                ]
                  .filter((point): point is ChartPoint => Boolean(point))
                  .map((point, index) => (
                    <span key={`${point[0]}-${index}`}>
                      {formatTime(point[0])}
                    </span>
                  ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
              <div>
                <p className="text-[10px] opacity-40">
                  {hoverIndex !== null ? 'Selected price' : 'Latest price'}
                </p>

                <p
                  className="mt-1 text-sm font-bold tabular-nums"
                  style={{ color: coinColor }}
                >
                  {hoverIndex !== null && activePoint
                    ? formatCurrency(activePoint.price)
                    : currentPrice
                      ? formatCurrency(currentPrice)
                      : '—'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {rising ? (
                  <TrendingUp
                    size={14}
                    className="text-[#00A87D]"
                  />
                ) : (
                  <TrendingDown
                    size={14}
                    className="text-[#EF4444]"
                  />
                )}

                <span
                  className={`text-xs font-semibold ${
                    rising ? 'text-[#00A87D]' : 'text-[#EF4444]'
                  }`}
                >
                  {rising ? 'Trending up' : 'Trending down'}
                </span>

                <a
                  href="https://www.binance.com/en/markets"
                  target="_blank"
                  rel="noreferrer"
                  className="ml-2 inline-flex items-center gap-1 text-[10px] opacity-40 hover:opacity-100"
                >
                  Source <ExternalLink size={11} />
                </a>
              </div>
            </div>
          </>
        ) : (
          <div className="flex h-[270px] items-center justify-center gap-2 text-xs opacity-45">
            {loading ? (
              <>
                <LoaderCircle size={17} className="animate-spin" />
                Loading historical prices...
              </>
            ) : (
              <>
                <BarChart3 size={20} />
                {error || 'Waiting for historical price data...'}
              </>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

function PredictionPanel({
  selectedSide,
  setSelectedSide,
  creditAmount,
  setCreditAmount,
  availableCredits,
  showDemoNotice,
  setShowDemoNotice,
  forecastQuestion,
}: {
  selectedSide: 'YES' | 'NO' | null
  setSelectedSide: (side: 'YES' | 'NO' | null) => void
  creditAmount: string
  setCreditAmount: (amount: string) => void
  availableCredits: number
  showDemoNotice: boolean
  setShowDemoNotice: (show: boolean) => void
  forecastQuestion: string
}) {
  const amount = Number(creditAmount)
  const validAmount =
    Number.isFinite(amount) && amount > 0 && amount <= availableCredits
  const canContinue = Boolean(selectedSide) && validAmount

  const handleAmountChange = (value: string) => {
    if (value !== '' && !/^\d*\.?\d{0,2}$/.test(value)) return

    setCreditAmount(value)
    setShowDemoNotice(false)
  }

  return (
    <section className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--code-bg)]">
      <div className="border-b border-[var(--border)] p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]">
              <Activity size={19} />
            </div>

            <div className="min-w-0">
              <p className="text-xs font-bold">Your forecast</p>
              <p className="mt-1 truncate text-[10px] opacity-45">
                {forecastQuestion}
              </p>
            </div>
          </div>

          <span className="rounded-md border border-[var(--border)] px-2 py-1 text-[9px] opacity-45">
            Preview
          </span>
        </div>
      </div>

      <div className="p-4">
        <p className="mb-3 text-xs font-semibold">Choose your position</p>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            aria-pressed={selectedSide === 'YES'}
            onClick={() => {
              setSelectedSide('YES')
              setShowDemoNotice(false)
            }}
            className={`flex min-h-[54px] cursor-pointer items-center justify-between rounded-lg border px-3 py-3 text-sm font-bold transition ${
              selectedSide === 'YES'
                ? 'border-[#00A87D] bg-[#00A87D]/10 text-[#00A87D]'
                : 'border-[var(--border)] text-[#00A87D] hover:border-[#00A87D]/50'
            }`}
          >
            YES
            {selectedSide === 'YES' && <Check size={15} />}
          </button>

          <button
            type="button"
            aria-pressed={selectedSide === 'NO'}
            onClick={() => {
              setSelectedSide('NO')
              setShowDemoNotice(false)
            }}
            className={`flex min-h-[54px] cursor-pointer items-center justify-between rounded-lg border px-3 py-3 text-sm font-bold transition ${
              selectedSide === 'NO'
                ? 'border-[#EF4444] bg-[#EF4444]/10 text-[#EF4444]'
                : 'border-[var(--border)] text-[#EF4444] hover:border-[#EF4444]/50'
            }`}
          >
            NO
            {selectedSide === 'NO' && <Check size={15} />}
          </button>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="participation-credits"
              className="text-xs font-semibold"
            >
              Participation Credits
            </label>

            <span className="text-[10px] opacity-40">Demo balance</span>
          </div>

          <div className="mt-2 flex items-center rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-3">
            <input
              id="participation-credits"
              type="number"
              min="1"
              max={availableCredits}
              step="0.01"
              inputMode="decimal"
              value={creditAmount}
              onChange={(event) =>
                handleAmountChange(event.target.value)
              }
              placeholder="Enter credits"
              className="min-w-0 flex-1 bg-transparent text-base font-bold outline-none placeholder:text-xs placeholder:font-normal placeholder:opacity-30"
            />

            <span className="text-[10px] font-semibold opacity-45">
              Credits
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between text-[10px]">
            <span className="opacity-45">Available balance</span>
            <strong>{formatCredits(availableCredits)} Credits</strong>
          </div>

          {!validAmount && creditAmount !== '' && (
            <p className="mt-2 text-[10px] text-[#EF4444]">
              Enter an amount above zero and within your available balance.
            </p>
          )}
        </div>

        <div className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
          <div className="flex items-start gap-2">
            <Info size={13} className="mt-0.5 shrink-0 opacity-45" />

            <p className="text-[10px] leading-5 opacity-50">
              Participation Credits are internal forecast participation units.
              They are separate from $PAM reputation points and are not a
              monetary stake.
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={!canContinue}
          onClick={() => setShowDemoNotice(true)}
          className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#00A87D] px-4 py-3.5 text-xs font-bold text-white transition hover:bg-[#008A66] disabled:cursor-not-allowed disabled:opacity-30"
        >
          Continue with {selectedSide || 'prediction'}
          <ArrowUpRight size={14} />
        </button>

        <AnimatePresence>
          {showDemoNotice && selectedSide && validAmount && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="mt-3 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-bg)] p-3"
            >
              <div className="flex items-center gap-2 text-[var(--accent)]">
                <Check size={14} />
                <p className="text-xs font-bold">
                  Forecast ready for review
                </p>
              </div>

              <div className="mt-3 flex justify-between text-xs">
                <span className="opacity-55">Selection</span>

                <strong
                  className={
                    selectedSide === 'YES'
                      ? 'text-[#00A87D]'
                      : 'text-[#EF4444]'
                  }
                >
                  {selectedSide}
                </strong>
              </div>

              <div className="mt-2 flex justify-between text-xs">
                <span className="opacity-55">Credits</span>
                <strong>{formatCredits(amount)}</strong>
              </div>

              <p className="mt-3 border-t border-[var(--accent-border)] pt-3 text-[10px] leading-5 text-[var(--accent)]">
                Frontend preview only. No credits have been deducted and this
                forecast has not been submitted. Wallet, payment and backend
                integrations are not connected.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-3 flex items-center justify-center gap-1.5 text-[9px] opacity-40">
          <ShieldCheck size={12} />
          Review your forecast before submitting
        </div>
      </div>
    </section>
  )
}

function OrderBook() {
  const [expanded, setExpanded] = useState(false)

  return (
    <section className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--code-bg)]">
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        aria-expanded={expanded}
        className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left transition hover:bg-[var(--bg)]/40"
      >
        <span className="flex items-center gap-2 text-xs font-bold">
          Forecast activity
          <Info size={13} className="opacity-40" />
        </span>

        <span className="flex items-center gap-3 text-[10px] opacity-45">
          Community overview
          <ChevronDown
            size={15}
            className={`transition ${expanded ? 'rotate-180' : ''}`}
          />
        </span>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="border-t border-[var(--border)] p-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-[#00A87D]/20 bg-[#00A87D]/[0.04] p-3">
                  <p className="text-[10px] text-[#00A87D]">YES sentiment</p>
                  <p className="mt-1 text-lg font-bold text-[#00A87D]">
                    Community view
                  </p>
                </div>

                <div className="rounded-lg border border-[#EF4444]/20 bg-[#EF4444]/[0.04] p-3">
                  <p className="text-[10px] text-[#EF4444]">NO sentiment</p>
                  <p className="mt-1 text-lg font-bold text-[#EF4444]">
                    Community view
                  </p>
                </div>
              </div>

              <p className="mt-3 text-[10px] leading-5 opacity-40">
                PredictAM does not currently operate a financial order book.
                This section is reserved for future community forecast activity.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

function ForecastInformation({
  forecast,
}: {
  forecast: (typeof forecasts)[number]
}) {
  const rows = [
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
    { label: 'Creator', value: forecast.creator },
    { label: 'Deadline', value: forecast.deadline },
    { label: 'Category', value: forecast.category },
  ]

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
      <SectionHeading
        icon={<Info size={16} />}
        title="Forecast information"
      />

      <div className="mt-4 divide-y divide-[var(--border)]">
        {rows.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
          >
            <span className="text-[11px] opacity-45">{item.label}</span>

            <span
              className="text-right text-[11px] font-semibold"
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

function ParticipationModel() {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
      <SectionHeading
        icon={<ShieldCheck size={16} />}
        title="The PredictAM model"
      />

      <div className="mt-4 space-y-4">
        <div className="flex items-start gap-3">
          <Activity
            size={16}
            className="mt-0.5 shrink-0 text-[var(--accent)]"
          />

          <div>
            <p className="text-xs font-bold">Built on Arc</p>
            <p className="mt-1 text-[10px] leading-5 opacity-45">
              PredictAM uses Arc as its blockchain infrastructure. USDC is
              used for network gas.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <ShieldCheck
            size={16}
            className="mt-0.5 shrink-0 text-[var(--accent)]"
          />

          <div>
            <p className="text-xs font-bold">Participation Credits</p>
            <p className="mt-1 text-[10px] leading-5 opacity-45">
              Credits are intended for forecast participation and designed to
              be acquired using USDC on Arc. The purchase flow and internal
              ledger are not connected yet.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Sparkles
            size={16}
            className="mt-0.5 shrink-0 text-[#00A87D]"
          />

          <div>
            <p className="text-xs font-bold">$PAM reputation</p>
            <p className="mt-1 text-[10px] leading-5 opacity-45">
              $PAM represents reputation within PredictAM. It is separate from
              credits and is not purchasable, redeemable, transferable or
              convertible into USDC.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function ParticipantActivity() {
  const participants = [
    {
      name: 'Alex Morgan',
      username: '@alexm',
      side: 'YES' as const,
      time: '2 min ago',
      initials: 'AM',
    },
    {
      name: 'Sarah Chen',
      username: '@sarahc',
      side: 'NO' as const,
      time: '8 min ago',
      initials: 'SC',
    },
    {
      name: 'David Wilson',
      username: '@davidw',
      side: 'YES' as const,
      time: '14 min ago',
      initials: 'DW',
    },
    {
      name: 'Michael Lee',
      username: '@mlee',
      side: 'YES' as const,
      time: '21 min ago',
      initials: 'ML',
    },
    {
      name: 'Emma Johnson',
      username: '@emmaj',
      side: 'NO' as const,
      time: '35 min ago',
      initials: 'EJ',
    },
  ]

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
      <SectionHeading
        icon={<Users size={16} />}
        title="Recent participants"
        description="Illustrative community activity"
      />

      <div className="mt-4 divide-y divide-[var(--border)]">
        {participants.map((person) => (
          <div
            key={person.username}
            className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg)] text-[10px] font-bold">
                {person.initials}
              </div>

              <div className="min-w-0">
                <p className="truncate text-xs font-semibold">
                  {person.name}
                </p>

                <p className="mt-0.5 text-[9px] opacity-40">
                  {person.username} · {person.time}
                </p>
              </div>
            </div>

            <span
              className={`rounded-md px-2 py-1 text-[9px] font-bold ${
                person.side === 'YES'
                  ? 'bg-[#00A87D]/10 text-[#00A87D]'
                  : 'bg-[#EF4444]/10 text-[#EF4444]'
              }`}
            >
              {person.side}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-3 border-t border-[var(--border)] pt-3 text-[9px] leading-5 opacity-35">
        Demo activity. Real participant information will appear when the
        activity API is connected.
      </p>
    </section>
  )
}

function SentimentSection({
  forecast,
}: {
  forecast: (typeof forecasts)[number]
}) {
  const [range, setRange] = useState('1D')
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)

  const chartData = useMemo(() => {
    const duration: Record<string, number> = {
      '1H': 60 * 60 * 1000,
      '6H': 6 * 60 * 60 * 1000,
      '1D': 24 * 60 * 60 * 1000,
      '1W': 7 * 24 * 60 * 60 * 1000,
      '1M': 30 * 24 * 60 * 60 * 1000,
      ALL: 90 * 24 * 60 * 60 * 1000,
    }

    const now = Date.now()

    return Array.from({ length: 80 }, (_, index) => {
      const progress = index / 79

      const movement =
        Math.sin(index * 0.34) * 5 +
        Math.sin(index * 0.13) * 3 +
        Math.cos(index * 0.57) * 1.5

      const yes = Math.max(
        2,
        Math.min(
          98,
          forecast.yesPercentage + movement * (1 - progress),
        ),
      )

      return {
        timestamp:
          now - duration[range] + progress * duration[range],
        yes,
        no: 100 - yes,
      }
    })
  }, [forecast.yesPercentage, range])

  const width = 1000
  const height = 230
  const top = 12
  const bottom = 15
  const chartHeight = height - top - bottom

  const points = chartData.map((point, index) => ({
    ...point,
    x: (index / (chartData.length - 1)) * width,
    yesY: top + chartHeight - (point.yes / 100) * chartHeight,
    noY: top + chartHeight - (point.no / 100) * chartHeight,
  }))

  const yesPath = points
    .map((point, index) =>
      `${index === 0 ? 'M' : 'L'} ${point.x} ${point.yesY}`,
    )
    .join(' ')

  const noPath = points
    .map((point, index) =>
      `${index === 0 ? 'M' : 'L'} ${point.x} ${point.noY}`,
    )
    .join(' ')

  const active = points[hoverIndex ?? points.length - 1]

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()

    const percentage = Math.max(
      0,
      Math.min(1, (event.clientX - rect.left) / rect.width),
    )

    setHoverIndex(Math.round(percentage * (points.length - 1)))
  }

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SectionHeading
          icon={<TrendingUp size={16} />}
          title="Community sentiment"
          description="Illustrative YES and NO sentiment history"
        />

        <div className="flex gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)] p-1">
          {['1H', '6H', '1D', '1W', '1M', 'ALL'].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                setRange(item)
                setHoverIndex(null)
              }}
              className={`cursor-pointer rounded-full px-2 py-1.5 text-[9px] font-bold ${
                range === item
                  ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                  : 'opacity-40'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-[#00A87D]/20 bg-[#00A87D]/[0.04] p-3">
          <p className="text-[10px] font-semibold text-[#00A87D]">YES</p>
          <p className="mt-1 text-xl font-bold text-[#00A87D]">
            {forecast.yesPercentage}%
          </p>
        </div>

        <div className="rounded-lg border border-[#EF4444]/20 bg-[#EF4444]/[0.04] p-3">
          <p className="text-[10px] font-semibold text-[#EF4444]">NO</p>
          <p className="mt-1 text-xl font-bold text-[#EF4444]">
            {forecast.noPercentage}%
          </p>
        </div>
      </div>

      <div
        className="relative mt-4"
        onPointerMove={handleMove}
        onPointerLeave={() => setHoverIndex(null)}
      >
        {hoverIndex !== null && (
          <div className="mb-2 flex items-center gap-4 text-[10px]">
            <span className="opacity-40">
              {new Date(active.timestamp).toLocaleString()}
            </span>

            <strong className="text-[#00A87D]">
              YES {active.yes.toFixed(1)}%
            </strong>

            <strong className="text-[#EF4444]">
              NO {active.no.toFixed(1)}%
            </strong>
          </div>
        )}

        <svg
          viewBox={`0 0 ${width} ${height}`}
          preserveAspectRatio="none"
          className="h-[210px] w-full cursor-crosshair"
        >
          {[0, 25, 50, 75, 100].map((level) => {
            const y = top + chartHeight - (level / 100) * chartHeight

            return (
              <line
                key={level}
                x1="0"
                x2={width}
                y1={y}
                y2={y}
                stroke="currentColor"
                strokeOpacity="0.08"
                strokeDasharray="3 7"
              />
            )
          })}

          <path
            d={noPath}
            fill="none"
            stroke={NO_COLOR}
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />

          <path
            d={yesPath}
            fill="none"
            stroke={YES_COLOR}
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />

          <line
            x1={active.x}
            x2={active.x}
            y1={top}
            y2={height - bottom}
            stroke="currentColor"
            strokeOpacity={hoverIndex !== null ? 0.35 : 0}
            strokeDasharray="4 5"
          />

          <circle
            cx={active.x}
            cy={active.yesY}
            r="4"
            fill={YES_COLOR}
          />

          <circle
            cx={active.x}
            cy={active.noY}
            r="4"
            fill={NO_COLOR}
          />
        </svg>

        <div className="mt-2 flex justify-between text-[9px] opacity-35">
          {[chartData[0], chartData[26], chartData[53], chartData[79]].map(
            (point, index) => (
              <span key={index}>
                {new Date(point.timestamp).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            ),
          )}
        </div>
      </div>

      <p className="mt-4 border-t border-[var(--border)] pt-3 text-[10px] leading-5 opacity-40">
        This chart uses illustrative demo history based on the latest community
        sentiment. It does not represent verified historical market data.
      </p>
    </section>
  )
}

export default function ForecastDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const requestedSide = location.state?.selectedSide

  const forecast = forecasts.find((item) => item.id === Number(id))
  const isCrypto = forecast?.category === 'Crypto & Finance'
  const coinId = forecast ? inferCoinId(forecast.question) : null

  // Allows the user to switch between supported crypto assets.
  const [activeCoinId, setActiveCoinId] = useState<string | null>(null)

  const selectedCoin =
    COINS.find((coin) => coin.id === (activeCoinId ?? coinId)) ?? null

  const [selectedRange, setSelectedRange] = useState('7')
  const [selectedSide, setSelectedSide] = useState<'YES' | 'NO' | null>(null)
  const [creditAmount, setCreditAmount] = useState('25')
  const [availableCredits] = useState(1250)

  const [market, setMarket] = useState<MarketData | null>(null)
  const [chartData, setChartData] = useState<ChartPoint[]>([])
  const [loading, setLoading] = useState(false)
  const [liveUpdating, setLiveUpdating] = useState(false)
  const [marketError, setMarketError] = useState('')
  const [chartError, setChartError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [showDemoNotice, setShowDemoNotice] = useState(false)
  const [activeInfoTab, setActiveInfoTab] = useState<'rules' | 'context'>(
    'rules',
  )

  const previousPriceRef = useRef<number | null>(null)
  const chartSectionRef = useRef<HTMLElement | null>(null)

  const [priceDirection, setPriceDirection] = useState<
    'up' | 'down' | 'flat'
  >('flat')

  // Reset the page when the forecast itself changes.
  useEffect(() => {
    setActiveCoinId(null)
    setSelectedRange('7')
    setSelectedSide(null)
    setCreditAmount('25')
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

  // Reset market information whenever the selected crypto changes.
  useEffect(() => {
    if (!selectedCoin) return

    setMarket(null)
    setChartData([])
    setLoading(true)
    setLiveUpdating(false)
    setMarketError('')
    setChartError('')
    setLastUpdated(null)
    setPriceDirection('flat')

    previousPriceRef.current = null
  }, [selectedCoin?.id])

  useEffect(() => {
    if (requestedSide === 'YES' || requestedSide === 'NO') {
      setSelectedSide(requestedSide)
      setShowDemoNotice(false)
    }
  }, [location.key, requestedSide])

  // Real-time Binance WebSocket price feed.
  useEffect(() => {
    if (!forecast || !isCrypto || !selectedCoin) return

    let active = true
    let socket: WebSocket | null = null
    let reconnectTimer: number | null = null
    let snapshotInterval: number | null = null
    let pendingRenderTimer: number | null = null
    let controller: AbortController | null = null

    let endpointIndex = 0
    let reconnectDelay = 1000
    let lastRenderAt = 0

    let pendingTrade: {
      price: number
      timestamp: number
    } | null = null

    const applyTrade = (price: number, timestamp: number) => {
      if (!active || !Number.isFinite(price) || price <= 0) return

      const previous = previousPriceRef.current

      if (previous !== null) {
        if (price > previous) setPriceDirection('up')
        else if (price < previous) setPriceDirection('down')
        else setPriceDirection('flat')
      }

      previousPriceRef.current = price

      setMarket((current) => ({
        current_price: price,
        market_cap: current?.market_cap ?? null,
        total_volume: current?.total_volume ?? 0,
        price_change_percentage_24h:
          current?.price_change_percentage_24h ?? 0,
      }))

      setLastUpdated(new Date(timestamp))

      setChartData((old) => {
        const updated = [...old]
        const last = updated[updated.length - 1]

        if (!last || timestamp > last[0]) {
          updated.push([timestamp, price])
        } else if (timestamp === last[0]) {
          updated[updated.length - 1] = [timestamp, price]
        } else {
          updated.push([Date.now(), price])
        }

        return updated.slice(-MAX_LIVE_POINTS)
      })
    }

    const scheduleTradeRender = (price: number, timestamp: number) => {
      pendingTrade = { price, timestamp }

      const now = Date.now()
      const elapsed = now - lastRenderAt

      if (elapsed >= LIVE_RENDER_INTERVAL) {
        lastRenderAt = now
        applyTrade(price, timestamp)
        pendingTrade = null
        return
      }

      if (pendingRenderTimer !== null) return

      pendingRenderTimer = window.setTimeout(() => {
        pendingRenderTimer = null

        if (!active || !pendingTrade) return

        lastRenderAt = Date.now()
        applyTrade(pendingTrade.price, pendingTrade.timestamp)
        pendingTrade = null
      }, LIVE_RENDER_INTERVAL - elapsed)
    }

    const refreshMarketSnapshot = async () => {
      controller?.abort()

      const requestController = new AbortController()
      controller = requestController

      try {
        const latest = await fetchMarketData(
          selectedCoin,
          requestController.signal,
        )

        if (!active || requestController.signal.aborted) return

        setMarket((current) => ({
          ...latest,
          current_price: current?.current_price ?? latest.current_price,
        }))

        setMarketError('')
      } catch (error) {
        if (
          active &&
          error instanceof Error &&
          error.name !== 'AbortError'
        ) {
          setMarketError(error.message)
        }
      }
    }

    const scheduleReconnect = () => {
      if (!active || reconnectTimer !== null) return

      endpointIndex =
        (endpointIndex + 1) % BINANCE_WEBSOCKET_HOSTS.length

      reconnectTimer = window.setTimeout(() => {
        reconnectTimer = null
        connect()
      }, reconnectDelay)

      reconnectDelay = Math.min(reconnectDelay * 2, 15000)
    }

    const connect = () => {
      if (!active) return

      const url =
        `${BINANCE_WEBSOCKET_HOSTS[endpointIndex]}` +
        `${selectedCoin.binanceSymbol.toLowerCase()}@trade`

      try {
        socket = new WebSocket(url)
      } catch {
        scheduleReconnect()
        return
      }

      socket.onopen = () => {
        if (!active) return

        reconnectDelay = 1000
        setLiveUpdating(true)
        setMarketError('')
      }

      socket.onmessage = (event) => {
        if (!active) return

        try {
          const trade = JSON.parse(event.data)
          const price = Number(trade.p)
          const timestamp = Number(trade.T) || Date.now()

          if (Number.isFinite(price) && price > 0) {
            scheduleTradeRender(price, timestamp)
          }
        } catch {
          // Ignore malformed WebSocket messages.
        }
      }

      socket.onerror = () => {
        if (active) setLiveUpdating(false)
      }

      socket.onclose = () => {
        if (!active) return

        setLiveUpdating(false)
        scheduleReconnect()
      }
    }

    // Initial market snapshot for volume, percentage and fallback price.
    refreshMarketSnapshot()

    // Keep 24-hour statistics fresh.
    snapshotInterval = window.setInterval(
      refreshMarketSnapshot,
      MARKET_SNAPSHOT_INTERVAL,
    )

    // Subscribe to the live trade stream.
    connect()

    return () => {
      active = false

      controller?.abort()

      if (socket) {
        socket.onopen = null
        socket.onmessage = null
        socket.onerror = null
        socket.onclose = null
        socket.close()
      }

      if (reconnectTimer !== null) {
        window.clearTimeout(reconnectTimer)
      }

      if (snapshotInterval !== null) {
        window.clearInterval(snapshotInterval)
      }

      if (pendingRenderTimer !== null) {
        window.clearTimeout(pendingRenderTimer)
      }
    }
  }, [forecast?.id, isCrypto, selectedCoin?.id, refreshKey])

  // Load historical chart data for the selected asset.
  useEffect(() => {
    if (!forecast || !isCrypto || !selectedCoin) return

    const controller = new AbortController()
    let active = true

    const loadChart = async () => {
      setLoading(true)
      setChartError('')

      try {
        const result = await fetchChartData(
          selectedCoin,
          selectedRange,
          controller.signal,
        )

        if (!active || controller.signal.aborted) return

        setChartData((old) => {
          if (!old.length) return result

          const latestHistoryTime = result[result.length - 1]?.[0] ?? 0
          const livePoints = old.filter(
            (point) => point[0] > latestHistoryTime,
          )

          return [...result, ...livePoints].slice(-MAX_LIVE_POINTS)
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
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--border)] px-5 py-3 text-sm font-semibold hover:border-[var(--accent-border)]"
        >
          <ArrowLeft size={15} />
          Back to Explore
        </button>
      </main>
    )
  }

  const coinName = selectedCoin?.name ?? ''
  const coinSymbol = selectedCoin?.symbol ?? ''

  return (
    <main className="min-h-screen bg-[var(--bg)]">
      <div className="mx-auto max-w-[1440px] px-4 pb-12 pt-5 sm:px-6 lg:px-8">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 text-xs font-semibold opacity-45 transition hover:opacity-100"
          >
            <ArrowLeft size={14} />
            Back to Explore
          </Link>

          <div className="flex items-center gap-2 text-[10px] opacity-35">
            <span>Explore</span>
            <ChevronRight size={11} />
            <span>{forecast.category}</span>
            <ChevronRight size={11} />
            <span>Forecast #{forecast.id}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-8">
            <section className="border-b border-[var(--border)] pb-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] text-[var(--accent)]">
                    {isCrypto ? (
                      <Activity size={23} />
                    ) : (
                      <BarChart3 size={23} />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-semibold text-[var(--accent)]">
                        {forecast.category}
                      </span>

                      <span className="text-[10px] opacity-30">·</span>

                      <span className="text-[10px] opacity-45">
                        Forecast #{forecast.id}
                      </span>
                    </div>

                    <h1 className="text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">
                      {forecast.question}
                    </h1>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] opacity-45">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock3 size={12} />
                        {forecast.deadline}
                      </span>

                      <span className="inline-flex items-center gap-1.5">
                        <Users size={12} />
                        {forecast.participants.toLocaleString()} participants
                      </span>

                      <span>Created by {forecast.creator}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Save forecast"
                    className="rounded-lg border border-[var(--border)] p-2.5 opacity-55 transition hover:opacity-100"
                  >
                    <Bookmark size={15} />
                  </button>

                  <button
                    type="button"
                    aria-label="Share forecast"
                    onClick={() =>
                      navigator.clipboard?.writeText(window.location.href)
                    }
                    className="rounded-lg border border-[var(--border)] p-2.5 opacity-55 transition hover:opacity-100"
                  >
                    <ExternalLink size={15} />
                  </button>
                </div>
              </div>
            </section>

            {isCrypto && !selectedCoin && (
              <section className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-5">
                <p className="text-sm font-bold">
                  Crypto asset not recognised
                </p>

                <p className="mt-2 text-xs opacity-50">
                  This forecast does not currently match one of the supported
                  crypto assets. Select an asset from the Supported assets
                  section to view its chart.
                </p>
              </section>
            )}

            {isCrypto && selectedCoin && (
              <>
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="border-b border-[var(--border)] pb-4 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-5">
                    <p className="text-[10px] font-semibold opacity-45">
                      Current {coinName} price
                    </p>

                    <div className="mt-1 flex flex-wrap items-baseline gap-3">
                      <motion.p
                        key={`${selectedCoin.id}-${market?.current_price}`}
                        initial={{ opacity: 0.6 }}
                        animate={{ opacity: 1 }}
                        className="text-2xl font-extrabold tracking-tight tabular-nums sm:text-3xl"
                        style={{
                          color:
                            priceDirection === 'up'
                              ? YES_COLOR
                              : priceDirection === 'down'
                                ? NO_COLOR
                                : 'var(--text-h)',
                        }}
                      >
                        {market
                          ? formatCurrency(market.current_price)
                          : '—'}
                      </motion.p>

                      {market && (
                        <span
                          className={`text-xs font-bold ${
                            market.price_change_percentage_24h >= 0
                              ? 'text-[#00A87D]'
                              : 'text-[#EF4444]'
                          }`}
                        >
                          {formatPercentage(
                            market.price_change_percentage_24h,
                          )}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 text-[10px] opacity-35">
                      24-hour price movement
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:pl-1">
                    <div>
                      <p className="text-[10px] font-semibold opacity-45">
                        24-hour trading volume
                      </p>

                      <p className="mt-1 text-xl font-bold tabular-nums">
                        {market
                          ? `$${formatCompact(market.total_volume)}`
                          : '—'}
                      </p>

                      <p className="mt-2 text-[10px] opacity-35">
                        {coinSymbol}/USDT market
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#00A87D]">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            liveUpdating
                              ? 'animate-pulse bg-[#00A87D]'
                              : 'bg-[#00A87D]'
                          }`}
                        />

                        {liveUpdating ? 'Live' : 'Reconnecting'}
                      </span>

                      <p className="mt-2 text-[10px] opacity-35">
                        {lastUpdated
                          ? lastUpdated.toLocaleTimeString()
                          : 'Waiting for data'}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          setRefreshKey((value) => value + 1)
                        }
                        className="mt-2 inline-flex items-center gap-1 text-[10px] opacity-45 hover:opacity-100"
                      >
                        <RefreshCw size={11} />
                        Refresh
                      </button>
                    </div>
                  </div>
                </section>

                {marketError && (
                  <p className="text-[10px] text-[#EF4444]">
                    {marketError}
                  </p>
                )}

                <section
                  ref={chartSectionRef}
                  className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4 sm:p-5"
                >
                  <PriceChart
                    key={selectedCoin.id}
                    data={chartData}
                    loading={loading}
                    range={selectedRange}
                    onRangeChange={setSelectedRange}
                    coinName={coinName}
                    error={chartError}
                    currentPrice={market?.current_price ?? null}
                    coinColor={selectedCoin.chartColor}
                  />
                </section>

                <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-lg border border-[var(--border)] bg-[var(--code-bg)] p-3">
                    <p className="text-[10px] opacity-40">Asset</p>
                    <p className="mt-2 text-sm font-bold">{coinName}</p>
                  </div>

                  <div className="rounded-lg border border-[var(--border)] bg-[var(--code-bg)] p-3">
                    <p className="text-[10px] opacity-40">Symbol</p>
                    <p className="mt-2 text-sm font-bold">{coinSymbol}</p>
                  </div>

                  <div className="rounded-lg border border-[var(--border)] bg-[var(--code-bg)] p-3">
                    <p className="text-[10px] opacity-40">Market cap</p>
                    <p className="mt-2 text-sm font-bold">
                      {market?.market_cap
                        ? `$${formatCompact(market.market_cap)}`
                        : '—'}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[var(--border)] bg-[var(--code-bg)] p-3">
                    <p className="text-[10px] opacity-40">24h change</p>
                    <p
                      className={`mt-2 text-sm font-bold ${
                        market &&
                        market.price_change_percentage_24h < 0
                          ? 'text-[#EF4444]'
                          : 'text-[#00A87D]'
                      }`}
                    >
                      {market
                        ? formatPercentage(
                            market.price_change_percentage_24h,
                          )
                        : '—'}
                    </p>
                  </div>
                </section>

                <OrderBook />

                <section className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4 sm:p-5">
                  <div className="flex items-center gap-4 border-b border-[var(--border)] pb-3">
                    <button
                      type="button"
                      onClick={() => setActiveInfoTab('rules')}
                      className={`cursor-pointer text-xs font-bold ${
                        activeInfoTab === 'rules'
                          ? 'text-[var(--text-h)]'
                          : 'opacity-40'
                      }`}
                    >
                      Rules
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveInfoTab('context')}
                      className={`cursor-pointer text-xs font-bold ${
                        activeInfoTab === 'context'
                          ? 'text-[var(--text-h)]'
                          : 'opacity-40'
                      }`}
                    >
                      Market Context
                    </button>
                  </div>

                  {activeInfoTab === 'rules' ? (
                    <div className="pt-4">
                      <p className="text-xs font-bold">
                        Forecast resolution
                      </p>

                      <p className="mt-2 text-[11px] leading-6 opacity-50">
                        This forecast will be evaluated against its stated
                        question and deadline. The final resolution should use
                        the evidence and criteria defined by the forecast
                        creator. Community sentiment is informational and does
                        not itself determine the outcome.
                      </p>
                    </div>
                  ) : (
                    <div className="pt-4">
                      <p className="text-xs font-bold">Market context</p>

                      <p className="mt-2 text-[11px] leading-6 opacity-50">
                        Live cryptocurrency prices and historical chart
                        information are provided for research and informational
                        purposes. PredictAM displays market information
                        alongside community forecasts; market price movement
                        does not automatically determine forecast resolution.
                      </p>
                    </div>
                  )}
                </section>

                <ParticipantActivity />
              </>
            )}

            {!isCrypto && (
              <>
                <section className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4 sm:p-5">
                  <SectionHeading
                    icon={<BarChart3 size={17} />}
                    title="Forecast overview"
                    description="Understand the question and its context"
                  />

                  <p className="mt-4 text-xs leading-6 opacity-50">
                    Review the available evidence, historical developments and
                    relevant indicators surrounding this forecast before
                    making your prediction.
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3">
                    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
                      <p className="text-[10px] opacity-40">
                        Community size
                      </p>

                      <p className="mt-2 text-xl font-bold">
                        {forecast.participants.toLocaleString()}
                      </p>

                      <p className="mt-1 text-[10px] opacity-40">
                        Participants
                      </p>
                    </div>

                    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
                      <p className="text-[10px] opacity-40">
                        Forecast deadline
                      </p>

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

                <section className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4 sm:p-5">
                  <SectionHeading
                    icon={<Sparkles size={17} />}
                    title="Analysis & research"
                    description="Evaluate both sides before making a prediction"
                  />

                  <p className="mt-4 text-xs leading-6 opacity-50">
                    Consider the available evidence, recent developments and
                    possible outcomes. Evaluate both the factors that could
                    make this forecast happen and the factors that could
                    prevent it.
                  </p>

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-lg border border-[#00A87D]/20 bg-[#00A87D]/[0.04] p-4">
                      <div className="flex items-center gap-2 text-[#00A87D]">
                        <ArrowUpRight size={15} />
                        <p className="text-xs font-bold">
                          Factors supporting YES
                        </p>
                      </div>

                      <p className="mt-2 text-[10px] leading-5 opacity-50">
                        Identify developments, trends and evidence that could
                        support this forecast.
                      </p>
                    </div>

                    <div className="rounded-lg border border-[#EF4444]/20 bg-[#EF4444]/[0.04] p-4">
                      <div className="flex items-center gap-2 text-[#EF4444]">
                        <ArrowDownRight size={15} />
                        <p className="text-xs font-bold">
                          Factors supporting NO
                        </p>
                      </div>

                      <p className="mt-2 text-[10px] leading-5 opacity-50">
                        Examine risks, opposing evidence and possible
                        obstacles.
                      </p>
                    </div>
                  </div>
                </section>
              </>
            )}
          </div>

          <aside className="relative z-10 min-w-0 space-y-4 lg:col-span-4">
            <div className="space-y-4 lg:sticky lg:top-24">
              <PredictionPanel
                selectedSide={selectedSide}
                setSelectedSide={setSelectedSide}
                creditAmount={creditAmount}
                setCreditAmount={setCreditAmount}
                availableCredits={availableCredits}
                showDemoNotice={showDemoNotice}
                setShowDemoNotice={setShowDemoNotice}
                forecastQuestion={forecast.question}
              />

              <ForecastInformation forecast={forecast} />

              <ParticipationModel />

              {isCrypto && (
                <section className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
                  <div>
                    <p className="text-xs font-bold">Supported assets</p>

                    <p className="mt-1 text-[10px] opacity-40">
                      Select an asset to view its live chart
                    </p>
                  </div>

                  <div className="mt-3 space-y-2">
                    {COINS.map((coin) => {
                      const isSelected = coin.id === selectedCoin?.id

                      return (
                        <button
                          key={coin.id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => {
                            setActiveCoinId(coin.id)
                            setSelectedRange('7')

                            chartSectionRef.current?.scrollIntoView({
                              behavior: 'smooth',
                              block: 'center',
                            })
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-3 py-3 text-left transition ${
                            isSelected
                              ? 'border-[var(--accent-border)] bg-[var(--accent-bg)]'
                              : 'border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent-border)]'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <img
                              src={coin.image}
                              alt={`${coin.name} logo`}
                              className="h-8 w-8 shrink-0 rounded-full object-contain"
                              loading="lazy"
                              onError={(event) => {
                                event.currentTarget.style.visibility =
                                  'hidden'
                              }}
                            />

                            <div className="min-w-0">
                              <p className="text-xs font-semibold">
                                {coin.name}
                              </p>

                              <p className="mt-0.5 text-[10px] opacity-40">
                                {coin.symbol}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {isSelected && (
                              <span className="rounded-full bg-[var(--accent-bg)] px-2 py-1 text-[9px] font-semibold text-[var(--accent)]">
                                Selected
                              </span>
                            )}

                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{
                                backgroundColor: coin.chartColor,
                              }}
                            />
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </section>
              )}
            </div>
          </aside>
        </div>

        <div className="mt-8 flex items-start gap-3 border-t border-[var(--border)] py-5">
          <Info size={14} className="mt-0.5 shrink-0 opacity-35" />

          <p className="text-[9px] leading-5 opacity-40">
            PredictAM is a forecasting and reputation platform. Forecast
            selections are not monetary stakes and do not promise financial
            returns. Participation Credits are separate from $PAM reputation
            points. Participation Credits are internal ledger units intended
            for forecast participation and are designed to be acquired using
            USDC on Arc. The purchase flow and credit ledger are not connected
            yet. $PAM represents non-transferable, non-redeemable reputation
            within the ecosystem. Cryptocurrency market information is
            provided for research and informational purposes. Historical
            market performance does not guarantee future results.
            Cryptocurrency prices are sourced from Binance, with CoinGecko as
            a fallback provider.
          </p>
        </div>
      </div>
    </main>
  )
}
