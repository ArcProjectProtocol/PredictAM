
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  Activity,
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  Check,
  Clock3,
  ExternalLink,
  Info,
  LoaderCircle,
  RefreshCw,
  ShieldCheck,
  Sparkles,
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

const chartRanges = [
  { label: '24H', days: '1' },
  { label: '7D', days: '7' },
  { label: '30D', days: '30' },
  { label: '90D', days: '90' },
]

const LIVE_UPDATE_INTERVAL = 10_000
const MAX_LIVE_POINTS = 300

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

const getBinanceSymbol = (coinId: string) =>
  coinId === 'ethereum' ? 'ETHUSDT' : 'BTCUSDT'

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

export default function ForecastDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const forecast = forecasts.find((item) => item.id === Number(id))
  const isCrypto = forecast?.category === 'Crypto & Finance'

  const coinId = useMemo(() => {
    if (!forecast) return 'bitcoin'

    return forecast.question.toLowerCase().includes('ethereum')
      ? 'ethereum'
      : 'bitcoin'
  }, [forecast])

  const coinName = coinId === 'ethereum' ? 'Ethereum' : 'Bitcoin'
  const coinSymbol = coinId === 'ethereum' ? 'ETH' : 'BTC'
  const binanceSymbol = getBinanceSymbol(coinId)

  const [selectedRange, setSelectedRange] = useState('7')
  const [selectedSide, setSelectedSide] = useState<'YES' | 'NO' | null>(null)
  const [stakeAmount, setStakeAmount] = useState('')
  const [market, setMarket] = useState<MarketData | null>(null)
  const [chartData, setChartData] = useState<ChartPoint[]>([])
  const [loading, setLoading] = useState(false)
  const [liveUpdating, setLiveUpdating] = useState(false)
  const [marketError, setMarketError] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const [showDemoNotice, setShowDemoNotice] = useState(false)

  const isValidStake =
    stakeAmount.trim() !== '' &&
    Number.isFinite(Number(stakeAmount)) &&
    Number(stakeAmount) > 0 &&
    Number(stakeAmount) <= 1000000

  const canContinue =
    Boolean(selectedSide) &&
    isValidStake

  // Calculate indicative YES and NO decimal odds from forecast sentiment.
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

  // Load current market data and historical chart data.
  useEffect(() => {
    if (!forecast || !isCrypto) return

    const controller = new AbortController()
    const chartConfig = getChartConfig(selectedRange)

    const fetchInitialData = async () => {
      setLoading(true)
      setMarketError('')

      try {
        const [marketResponse, chartResponse] = await Promise.all([
          fetch(
            `https://data-api.binance.vision/api/v3/ticker/24hr?symbol=${binanceSymbol}`,
            { signal: controller.signal },
          ),
          fetch(
            `https://data-api.binance.vision/api/v3/klines?symbol=${binanceSymbol}&interval=${chartConfig.interval}&limit=${chartConfig.limit}`,
            { signal: controller.signal },
          ),
        ])

        if (!marketResponse.ok || !chartResponse.ok) {
          throw new Error('Market data is temporarily unavailable.')
        }

        const [marketResult, chartResult] = await Promise.all([
          marketResponse.json(),
          chartResponse.json(),
        ])

        const latestMarket: MarketData = {
          current_price: Number(marketResult.lastPrice),
          market_cap: null,
          total_volume: Number(marketResult.quoteVolume),
          price_change_percentage_24h: Number(
            marketResult.priceChangePercent,
          ),
        }

        if (
          !Number.isFinite(latestMarket.current_price) ||
          !Array.isArray(chartResult)
        ) {
          throw new Error('Invalid market data received.')
        }

        const latestChart: ChartPoint[] = chartResult.map(
          (candle: unknown[]) => [
            Number(candle[0]),
            Number(candle[4]),
          ],
        )

        setMarket(latestMarket)
        setChartData(latestChart)
        setLastUpdated(new Date())
        setMarketError('')
      } catch (error) {
        if (
          error instanceof Error &&
          error.name !== 'AbortError'
        ) {
          setMarketError(error.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchInitialData()

    return () => controller.abort()
  }, [
    forecast,
    isCrypto,
    binanceSymbol,
    selectedRange,
    refreshKey,
  ])

  // Automatically refresh the latest market price.
  useEffect(() => {
    if (!forecast || !isCrypto) return

    let active = true
    let requestController: AbortController | null = null

    const updateLiveMarket = async () => {
      requestController?.abort()
      requestController = new AbortController()

      setLiveUpdating(true)

      try {
        const response = await fetch(
          `https://data-api.binance.vision/api/v3/ticker/24hr?symbol=${binanceSymbol}`,
          { signal: requestController.signal },
        )

        if (!response.ok) {
          throw new Error('Live market update failed.')
        }

        const result = await response.json()

        if (!active) return

        const latestMarket: MarketData = {
          current_price: Number(result.lastPrice),
          market_cap: null,
          total_volume: Number(result.quoteVolume),
          price_change_percentage_24h: Number(
            result.priceChangePercent,
          ),
        }

        if (!Number.isFinite(latestMarket.current_price)) {
          throw new Error('Invalid live market data received.')
        }

        const timestamp = Date.now()

        setMarket(latestMarket)
        setLastUpdated(new Date(timestamp))
        setMarketError('')

        setChartData((previous) => {
          if (!previous.length) {
            return [[timestamp, latestMarket.current_price]]
          }

          const updated = [...previous]

          updated.push([
            timestamp,
            latestMarket.current_price,
          ])

          return updated.slice(-MAX_LIVE_POINTS)
        })
      } catch (error) {
        if (
          error instanceof Error &&
          error.name !== 'AbortError' &&
          active
        ) {
          setMarketError(error.message)
        }
      } finally {
        if (active) {
          setLiveUpdating(false)
        }
      }
    }

    const interval = window.setInterval(
      updateLiveMarket,
      LIVE_UPDATE_INTERVAL,
    )

    return () => {
      active = false
      window.clearInterval(interval)
      requestController?.abort()
    }
  }, [forecast, isCrypto, binanceSymbol])

  const chartPaths = useMemo(() => {
    if (chartData.length < 2) {
      return { line: '', area: '' }
    }

    const values = chartData.map((point) => point[1])
    const min = Math.min(...values)
    const max = Math.max(...values)
    const difference = max - min || 1

    const points = values.map((value, index) => {
      const x = (index / (values.length - 1)) * 1000
      const y = 220 - ((value - min) / difference) * 180

      return { x, y }
    })

    const line = points
      .map(
        (point, index) =>
          `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`,
      )
      .join(' ')

    const area = `${line} L 1000 240 L 0 240 Z`

    return { line, area }
  }, [chartData])

  if (!forecast) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center px-6">
        <div className="mb-5 rounded-2xl border border-[var(--border)] p-5">
          <BarChart3 size={32} className="opacity-50" />
        </div>

        <h1 className="text-2xl font-bold">Forecast not found</h1>

        <p className="mt-2 text-sm opacity-60">
          This forecast may have been removed or does not exist.
        </p>

        <button
          type="button"
          onClick={() => navigate('/explore')}
          className="mt-6 cursor-pointer rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold transition hover:border-[var(--accent-border)]"
        >
          Back to Explore
        </button>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-[var(--bg)]">
      <div className="mx-auto max-w-[1400px] px-5 pb-12 pt-7 sm:px-8 lg:px-10">

        <Link
          to="/explore"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium opacity-60 transition hover:opacity-100"
        >
          <ArrowLeft size={17} />
          Back to Explore
        </Link>

        <motion.section
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8"
        >
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)]">
              {forecast.category}
            </span>

            <span className="flex items-center gap-1.5 text-xs opacity-55">
              <Clock3 size={14} />
              Deadline: {forecast.deadline}
            </span>

            <span className="flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1.5 text-xs opacity-65">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Active forecast
            </span>
          </div>

          <h1 className="max-w-4xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {forecast.question}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm opacity-60">
            <span className="flex items-center gap-2">
              <Users size={16} />
              {forecast.participants.toLocaleString()} participants
            </span>

            <span>
              Created by <strong className="font-semibold">{forecast.creator}</strong>
            </span>
          </div>
        </motion.section>

        <div className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
            <p className="text-xs opacity-55">Total participants</p>
            <p className="mt-2 text-xl font-bold">
              {forecast.participants.toLocaleString()}
            </p>
            <p className="mt-1 text-[11px] opacity-45">Community activity</p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
            <p className="text-xs opacity-55">YES sentiment</p>
            <p className="mt-2 text-xl font-bold">{forecast.yesPercentage}%</p>
            <p className="mt-1 text-[11px] opacity-45">Current community view</p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
            <p className="text-xs opacity-55">NO sentiment</p>
            <p className="mt-2 text-xl font-bold">{forecast.noPercentage}%</p>
            <p className="mt-1 text-[11px] opacity-45">Current community view</p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
            <p className="text-xs opacity-55">Forecast deadline</p>
            <p className="mt-2 text-xl font-bold">{forecast.deadline}</p>
            <p className="mt-1 text-[11px] opacity-45">Resolution timeline</p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">

            {isCrypto ? (
              <motion.section
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-5 md:px-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-bg)] text-[var(--accent)]">
                      <Activity size={21} />
                    </div>

                    <div>
                      <h2 className="font-bold">Market Overview</h2>
                      <p className="mt-1 text-xs opacity-50">
                        {coinName} ({coinSymbol}) · USD
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-[var(--border)] px-3 py-2 text-xs">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-40" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                    </span>
                    Automatic market updates
                  </div>
                </div>

                <div className="p-5 md:p-7">
                  {loading && !market ? (
                    <div className="flex h-36 items-center justify-center gap-3 text-sm opacity-60">
                      <LoaderCircle size={21} className="animate-spin" />
                      Loading market data...
                    </div>
                  ) : market ? (
                    <>
                      <div className="flex flex-wrap items-end justify-between gap-5">
                        <div>
                          <p className="mb-2 text-xs opacity-50">
                            Current {coinName} price
                          </p>

                          <motion.h3
                            key={market.current_price}
                            initial={{ opacity: 0.5, y: 3 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl font-bold tracking-tight sm:text-5xl"
                          >
                            {formatCurrency(market.current_price)}
                          </motion.h3>

                          <div
                            className={`mt-3 inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold ${
                              market.price_change_percentage_24h >= 0
                                ? 'bg-green-500/10 text-green-500'
                                : 'bg-red-500/10 text-red-500'
                            }`}
                          >
                            {market.price_change_percentage_24h >= 0 ? (
                              <ArrowUpRight size={16} />
                            ) : (
                              <ArrowDownRight size={16} />
                            )}

                            {Math.abs(market.price_change_percentage_24h).toFixed(2)}%

                            <span className="font-normal opacity-60">
                              past 24 hours
                            </span>
                          </div>

                          <p className="mt-3 flex items-center gap-2 text-xs opacity-50">
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                liveUpdating
                                  ? 'animate-pulse bg-yellow-500'
                                  : 'bg-green-500'
                              }`}
                            />
                            {liveUpdating
                              ? 'Checking latest price...'
                              : 'Automatic updates every 10 seconds'}
                          </p>

                          {lastUpdated && (
                            <p className="mt-1 text-[11px] opacity-40">
                              Last updated: {lastUpdated.toLocaleTimeString()}
                            </p>
                          )}

                          {marketError && (
                            <p className="mt-2 text-xs text-red-400">
                              {marketError} Showing the last available price.
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => setRefreshKey((value) => value + 1)}
                          disabled={loading}
                          className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border)] px-3 py-2.5 text-xs font-semibold opacity-65 transition hover:border-[var(--accent-border)] hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                          Refresh data
                        </button>
                      </div>

                      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
                        <div className="rounded-xl border border-[var(--border)] p-4">
                          <p className="text-xs opacity-50">Market capitalization</p>
                          <p className="mt-2 text-lg font-bold">
                            {market.market_cap === null
                              ? 'Unavailable'
                              : `$${formatCompact(market.market_cap)}`}
                          </p>
                        </div>

                        <div className="rounded-xl border border-[var(--border)] p-4">
                          <p className="text-xs opacity-50">24h trading volume</p>
                          <p className="mt-2 text-lg font-bold">
                            ${formatCompact(market.total_volume)}
                          </p>
                        </div>

                        <div className="col-span-2 rounded-xl border border-[var(--border)] p-4 md:col-span-1">
                          <p className="text-xs opacity-50">24h price movement</p>
                          <p
                            className={`mt-2 text-lg font-bold ${
                              market.price_change_percentage_24h >= 0
                                ? 'text-green-500'
                                : 'text-red-500'
                            }`}
                          >
                            {market.price_change_percentage_24h >= 0
                              ? 'Positive'
                              : 'Negative'}
                          </p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="rounded-xl border border-[var(--border)] p-5">
                      <p className="text-sm opacity-60">
                        {marketError || 'Market data is currently unavailable.'}
                      </p>

                      <button
                        type="button"
                        onClick={() => setRefreshKey((value) => value + 1)}
                        className="mt-4 flex cursor-pointer items-center gap-2 text-sm font-semibold text-[var(--accent)]"
                      >
                        <RefreshCw size={14} />
                        Try again
                      </button>
                    </div>
                  )}
                </div>
              </motion.section>
            ) : (
              <section className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-6 md:p-7">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-bg)] text-[var(--accent)]">
                    <BarChart3 size={21} />
                  </div>
                  <div>
                    <h2 className="font-bold">Forecast Overview</h2>
                    <p className="mt-1 text-xs opacity-50">Understanding the question</p>
                  </div>
                </div>

                <p className="text-sm leading-7 opacity-65">
                  Review the available evidence, historical developments and relevant indicators surrounding this forecast before making your prediction.
                </p>
              </section>
            )}

            {isCrypto && (
              <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)]">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] px-5 py-5 md:px-7">
                  <div>
                    <div className="flex items-center gap-2">
                      <TrendingUp size={19} />
                      <h2 className="font-bold">Price Movement</h2>
                    </div>
                    <p className="mt-1 text-xs opacity-50">
                      Historical {coinName} price performance with live updates
                    </p>
                  </div>

                  <div className="flex gap-1 rounded-xl border border-[var(--border)] p-1">
                    {chartRanges.map((range) => (
                      <button
                        key={range.days}
                        type="button"
                        onClick={() => setSelectedRange(range.days)}
                        className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition ${
                          selectedRange === range.days
                            ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                            : 'opacity-50 hover:opacity-100'
                        }`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="relative px-4 pb-5 pt-7 md:px-7">
                  {loading && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-[var(--code-bg)]/75 backdrop-blur-sm">
                      <div className="flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm">
                        <LoaderCircle size={18} className="animate-spin" />
                        Updating chart...
                      </div>
                    </div>
                  )}

                  {chartData.length > 1 ? (
                    <svg
                      viewBox="0 0 1000 260"
                      className="h-64 w-full overflow-visible"
                      preserveAspectRatio="none"
                    >
                      <defs>
                        <linearGradient
                          id="priceGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="#00A87D" stopOpacity="0.24" />
                          <stop offset="100%" stopColor="#00A87D" stopOpacity="0" />
                        </linearGradient>
                      </defs>

                      {[40, 90, 140, 190, 240].map((y) => (
                        <line
                          key={y}
                          x1="0"
                          x2="1000"
                          y1={y}
                          y2={y}
                          stroke="currentColor"
                          strokeOpacity="0.10"
                          strokeDasharray="5 8"
                        />
                      ))}

                      <path d={chartPaths.area} fill="url(#priceGradient)" />

                      <path
                        d={chartPaths.line}
                        fill="none"
                        stroke="#00A87D"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  ) : (
                    <div className="flex h-64 flex-col items-center justify-center gap-3 text-sm opacity-55">
                      {marketError || 'Waiting for historical price data...'}
                      {marketError && (
                        <button
                          type="button"
                          onClick={() => setRefreshKey((value) => value + 1)}
                          className="cursor-pointer font-semibold text-[var(--accent)]"
                        >
                          Retry
                        </button>
                      )}
                    </div>
                  )}

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs opacity-45">
                    <span>
                      Last {selectedRange === '1' ? '24 hours' : `${selectedRange} days`}
                    </span>

                    <a
                      href="https://www.binance.com/en/markets"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 transition hover:opacity-100"
                    >
                      Data by Binance
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </section>
            )}

            <section className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-5 md:p-7">
              <div className="mb-7 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-bg)] text-[var(--accent)]">
                    <TrendingUp size={19} />
                  </div>

                  <div>
                    <h2 className="font-bold">Prediction Market Sentiment</h2>
                    <p className="mt-1 text-xs opacity-50">
                      How the community currently sees this forecast
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="font-semibold">YES</span>
                <span className="font-bold">{forecast.yesPercentage}%</span>
              </div>

              <div className="flex h-3 overflow-hidden rounded-full bg-red-500/20">
                <div
                  className="rounded-full bg-green-500 transition-all duration-700"
                  style={{ width: `${forecast.yesPercentage}%` }}
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="font-medium text-green-500">
                  YES · {forecast.yesPercentage}%
                </span>
                <span className="font-medium text-red-400">
                  NO · {forecast.noPercentage}%
                </span>
              </div>

              <div className="mt-7 flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                <Info size={17} className="mt-0.5 shrink-0 opacity-55" />
                <p className="text-xs leading-6 opacity-60">
                  These percentages represent the current forecast sentiment in PredictAM. They are not guaranteed probabilities of the final outcome.
                </p>
              </div>
            </section>

            <section className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-5 md:p-7">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-bg)] text-[var(--accent)]">
                  <Sparkles size={19} />
                </div>

                <div>
                  <h2 className="font-bold">Analysis & Research</h2>
                  <p className="mt-1 text-xs opacity-50">
                    Evaluate both sides before making a prediction
                  </p>
                </div>
              </div>

              <p className="text-sm leading-7 opacity-60">
                Use market trends, historical performance, relevant news and supporting evidence to evaluate this forecast. Consider both the factors that could make the outcome happen and the factors that could prevent it.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-green-500/20 bg-green-500/[0.04] p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500/10 text-green-500">
                      <ArrowUpRight size={17} />
                    </div>
                    <h3 className="text-sm font-bold">Factors supporting YES</h3>
                  </div>
                  <p className="text-xs leading-6 opacity-55">
                    Identify developments, trends and evidence that could support this forecast.
                  </p>
                </div>

                <div className="rounded-xl border border-red-500/20 bg-red-500/[0.04] p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-500/10 text-red-400">
                      <ArrowDownRight size={17} />
                    </div>
                    <h3 className="text-sm font-bold">Factors supporting NO</h3>
                  </div>
                  <p className="text-xs leading-6 opacity-55">
                    Examine risks, opposing evidence and possible obstacles that could prevent the outcome.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <section className="rounded-2xl border border-[var(--accent-border)] bg-[var(--code-bg)] p-5 md:p-6">
              <div className="mb-6">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-bg)] text-[var(--accent)]">
                  <Activity size={21} />
                </div>

                <h2 className="text-xl font-bold">Make your prediction</h2>
                <p className="mt-2 text-sm opacity-55">
                  What do you think will happen?
                </p>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSide('YES')
                    setStakeAmount('')
                    setShowDemoNotice(false)
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl border-2 p-4 text-left transition ${
                    selectedSide === 'YES'
                      ? 'border-green-500 bg-green-500/10'
                      : 'border-[var(--border)] hover:border-green-500/50'
                  }`}
                >
                  <div>
                    <p className="font-bold text-green-500">YES</p>
                    <p className="mt-1 text-xs opacity-50">I think it will happen</p>
                    <p className="mt-2 text-sm font-bold text-green-500">
                      {formatOdds(yesOdds)} odds
                    </p>
                  </div>
                  {selectedSide === 'YES' && (
                    <Check size={20} className="text-green-500" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedSide('NO')
                    setStakeAmount('')
                    setShowDemoNotice(false)
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-xl border-2 p-4 text-left transition ${
                    selectedSide === 'NO'
                      ? 'border-red-500 bg-red-500/10'
                      : 'border-[var(--border)] hover:border-red-500/50'
                  }`}
                >
                  <div>
                    <p className="font-bold text-red-400">NO</p>
                    <p className="mt-1 text-xs opacity-50">I don't think it will happen</p>
                    <p className="mt-2 text-sm font-bold text-red-400">
                      {formatOdds(noOdds)} odds
                    </p>
                  </div>
                  {selectedSide === 'NO' && (
                    <Check size={20} className="text-red-400" />
                  )}
                </button>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3">
                <Info size={15} className="mt-0.5 shrink-0 opacity-50" />
                <p className="text-[11px] leading-5 opacity-55">
                  Indicative demo odds calculated from community sentiment. Actual market odds may differ.
                </p>
              </div>

              {selectedSide && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-5"
                >
                  <div className="mb-3">
                    <h3 className="text-sm font-bold">How much USDC do you want to use?</h3>
                    <p className="mt-1 text-xs opacity-50">
                      Enter the amount you want to commit to this prediction.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--bg)] p-4 transition focus-within:border-[var(--accent)]">
                    <label htmlFor="stake-amount" className="mb-2 block text-xs font-medium opacity-55">
                      Prediction amount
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
                      <span className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm font-bold">
                        USDC
                      </span>
                    </div>
                  </div>

                  {stakeAmount !== '' && !isValidStake && (
                    <p className="mt-2 text-xs text-red-400">
                      Enter an amount greater than zero and no more than 1,000,000 USDC.
                    </p>
                  )}

                  {isValidStake && (
                    <>
                      <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                        <div className="mb-4 flex items-center justify-between gap-3">
                          <span className="text-xs opacity-55">Your selected position</span>
                          <span className={`text-xs font-bold ${
                            selectedSide === 'YES'
                              ? 'text-green-500'
                              : 'text-red-400'
                          }`}>
                            {selectedSide}
                          </span>
                        </div>

                        <div className="space-y-3 text-sm">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-xs opacity-55">Your stake</span>
                            <span className="font-semibold">
                              {formatUSDC(numericStake)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <span className="text-xs opacity-55">Decimal odds</span>
                            <span className="font-bold">
                              {formatOdds(selectedOdds)}
                            </span>
                          </div>

                          <div className="border-t border-[var(--border)]" />

                          <div className="flex items-center justify-between gap-3">
                            <span className="text-xs opacity-55">Potential payout</span>
                            <span className="text-base font-bold">
                              {potentialPayout === null
                                ? 'Unavailable'
                                : formatUSDC(potentialPayout)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <span className="text-xs opacity-55">Potential profit</span>
                            <span className={`font-bold ${
                              selectedSide === 'YES'
                                ? 'text-green-500'
                                : 'text-red-400'
                            }`}>
                              {potentialProfit === null
                                ? 'Unavailable'
                                : `+${formatUSDC(potentialProfit)}`}
                            </span>
                          </div>
                        </div>
                      </div>

                      <p className="mt-3 text-[11px] leading-5 opacity-45">
                        Payout and profit are estimates based on indicative demo odds. They are not guaranteed returns.
                      </p>
                    </>
                  )}
                </motion.div>
              )}

              <button
                type="button"
                disabled={!canContinue || selectedOdds === null}
                onClick={() => setShowDemoNotice(true)}
                className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#00A87D] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#008A66] disabled:cursor-not-allowed disabled:opacity-35"
              >
                Continue with {selectedSide || 'prediction'}
                <ArrowUpRight size={17} />
              </button>

              {showDemoNotice && canContinue && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] p-4"
                >
                  <div className="mb-3 flex items-center gap-2 text-[var(--accent)]">
                    <Check size={17} />
                    <p className="text-sm font-bold">Prediction ready for review</p>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between gap-3">
                      <span className="opacity-60">Your prediction</span>
                      <span className="font-bold">{selectedSide}</span>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className="opacity-60">Your amount</span>
                      <span className="font-bold">
                        {formatUSDC(numericStake)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className="opacity-60">Decimal odds</span>
                      <span className="font-bold">
                        {formatOdds(selectedOdds)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className="opacity-60">Potential payout</span>
                      <span className="font-bold">
                        {potentialPayout === null
                          ? 'Unavailable'
                          : formatUSDC(potentialPayout)}
                      </span>
                    </div>

                    <div className="flex justify-between gap-3">
                      <span className="opacity-60">Potential profit</span>
                      <span className="font-bold">
                        {potentialProfit === null
                          ? 'Unavailable'
                          : `+${formatUSDC(potentialProfit)}`}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 border-t border-[var(--accent-border)] pt-3 text-xs leading-5 text-[var(--accent)]">
                    This is a frontend preview. Your prediction has not been submitted and no USDC has been transferred.
                  </p>
                </motion.div>
              )}

              <div className="mt-4 flex items-center justify-center gap-2 text-center text-[11px] opacity-45">
                <ShieldCheck size={14} />
                Review your decision before submitting
              </div>
            </section>

            <section className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-5 md:p-6">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-bold">Forecast Information</h3>
                <Info size={17} className="opacity-45" />
              </div>

              <div className="space-y-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm opacity-50">Participants</span>
                  <span className="text-sm font-semibold">{forecast.participants.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm opacity-50">YES sentiment</span>
                  <span className="text-sm font-semibold text-green-500">{forecast.yesPercentage}%</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm opacity-50">NO sentiment</span>
                  <span className="text-sm font-semibold text-red-400">{forecast.noPercentage}%</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm opacity-50">YES odds</span>
                  <span className="text-sm font-semibold text-green-500">{formatOdds(yesOdds)}</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm opacity-50">NO odds</span>
                  <span className="text-sm font-semibold text-red-400">{formatOdds(noOdds)}</span>
                </div>

                <div className="border-t border-[var(--border)]" />

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm opacity-50">Creator</span>
                  <span className="text-right text-sm font-semibold">{forecast.creator}</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm opacity-50">Deadline</span>
                  <span className="text-right text-sm font-semibold">{forecast.deadline}</span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-sm opacity-50">Category</span>
                  <span className="text-right text-sm font-semibold">{forecast.category}</span>
                </div>
              </div>
            </section>

            <div className="rounded-2xl border border-[var(--border)] p-5">
              <div className="mb-3 flex items-center gap-2">
                <ShieldCheck size={17} className="text-[var(--accent)]" />
                <h3 className="text-sm font-bold">Think before you predict</h3>
              </div>

              <p className="text-xs leading-6 opacity-55">
                Review the available information and consider both possible outcomes before making your decision.
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-10 flex items-start gap-3 border-t border-[var(--border)] py-6">
          <Info size={17} className="mt-1 shrink-0 opacity-45" />
          <p className="text-xs leading-6 opacity-50">
            Market information is provided for research and informational purposes. Historical market performance does not guarantee future results. Forecast sentiment is not a guaranteed probability of the final outcome. Displayed odds and potential payouts are illustrative estimates, not guaranteed returns.
          </p>
        </div>
      </div>
    </main>
  )
}
