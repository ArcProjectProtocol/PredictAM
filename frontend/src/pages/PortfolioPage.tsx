
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  Eye,
  EyeOff,
  Wallet,
  ChartNoAxesCombined,
  Clock3,
  Search,
  ChevronDown,
  Plus,
  History,
  BriefcaseBusiness,
} from 'lucide-react'

import MobileBottomNav from '../components/dashboard/MobileBottomNav'

type PortfolioTab = 'positions' | 'open' | 'history'

export default function PortfolioPage() {
  const [balanceVisible, setBalanceVisible] = useState(true)
  const [activeTab, setActiveTab] = useState<PortfolioTab>('positions')
  const [timeRange, setTimeRange] = useState('1D')

  const tabs: { label: string; value: PortfolioTab }[] = [
    { label: 'Positions', value: 'positions' },
    { label: 'Open', value: 'open' },
    { label: 'History', value: 'history' },
  ]

  const timeRanges = ['1D', '1W', '1M', '1Y', 'ALL']

  return (
    <div className="min-h-screen bg-[var(--bg)] pb-24 text-[var(--text)] md:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[#080D0B]">
        <div className="mx-auto flex h-16 max-w-[1100px] items-center justify-between px-4 sm:px-6">
          <Link
            to="/dashboard"
            className="flex cursor-pointer items-center gap-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)] text-lg font-black text-[#06130E]">
              P
            </span>
            <span className="text-lg font-bold text-[var(--text-h)]">
              Predict<span className="text-[var(--accent)]">AM</span>
            </span>
          </Link>

          <span className="text-sm font-semibold text-[var(--text-h)]">
            Portfolio
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-[1100px] px-4 pb-8 pt-6 sm:px-6 sm:pt-8">
        {/* Portfolio Overview */}
        <section className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <Wallet size={17} className="text-[var(--accent)]" />
              <span className="text-sm font-medium text-[var(--text)]">
                Portfolio
              </span>
              <button
                type="button"
                onClick={() => setBalanceVisible((visible) => !visible)}
                aria-label={balanceVisible ? 'Hide balance' : 'Show balance'}
                className="cursor-pointer rounded-md p-1 text-[var(--text)] transition hover:text-[var(--text-h)]"
              >
                {balanceVisible ? <Eye size={17} /> : <EyeOff size={17} />}
              </button>
            </div>

            <div className="text-4xl font-bold tracking-tight text-[var(--text-h)] sm:text-5xl">
              {balanceVisible ? '$0.00' : '••••••'}
            </div>

            <p className="mt-2 text-sm text-[var(--text)]">
              {balanceVisible ? '$0.00 (0%) past day' : 'Balance hidden'}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4 lg:min-w-[220px]">
            <p className="text-xs text-[var(--text)]">Available balance</p>
            <p className="mt-1 text-2xl font-bold text-[var(--text-h)]">
              {balanceVisible ? '$0.00' : '••••'}
            </p>
          </div>
        </section>

        {/* Actions */}
        <section className="mt-7 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent('predictam:open-deposit'))
            }
            className="flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-4 text-sm font-bold text-[#06130E] transition hover:brightness-110"
          >
            <ArrowDownToLine size={18} />
            Deposit
          </button>

          <button
            type="button"
            disabled
            title="Withdraw will be available when wallet integration is connected"
            className="flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] px-4 py-4 text-sm font-bold text-[var(--text)] opacity-60"
          >
            <ArrowUpFromLine size={18} />
            Withdraw
          </button>
        </section>

        {/* Performance */}
        <section className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[#111713]">
          <div className="p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
                <span className="text-sm font-semibold text-[var(--text-h)]">
                  Portfolio performance
                </span>
              </div>

              <div className="flex items-center gap-1">
                {timeRanges.map((range) => (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setTimeRange(range)}
                    className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      timeRange === range
                        ? 'bg-[var(--accent)]/15 text-[var(--accent)]'
                        : 'text-[var(--text)] hover:bg-white/5 hover:text-[var(--text-h)]'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <p className="text-3xl font-bold text-[var(--text-h)]">
                {balanceVisible ? '$0.00' : '••••'}
              </p>
              <p className="mt-1 text-xs text-[var(--text)]">
                Performance will appear as your portfolio activity grows
              </p>
            </div>

            <div className="relative mt-5 flex h-36 items-end overflow-hidden rounded-xl border-b border-[var(--border)] bg-gradient-to-t from-[var(--accent)]/[0.06] to-transparent sm:h-48">
              <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-[var(--border)]" />
              <div className="absolute inset-x-0 bottom-1/4 border-t border-dashed border-[var(--border)]" />
              <div className="flex h-full w-full flex-col items-center justify-center gap-2">
                <ChartNoAxesCombined
                  size={27}
                  className="text-[var(--text)]"
                />
                <span className="text-xs text-[var(--text)]">
                  No performance data yet
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Tabs */}
        <section className="mt-7">
          <div className="grid grid-cols-3 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-1">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value)}
                className={`cursor-pointer rounded-lg px-3 py-3 text-sm font-semibold transition ${
                  activeTab === tab.value
                    ? 'bg-[#26332C] text-[var(--text-h)]'
                    : 'text-[var(--text)] hover:text-[var(--text-h)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search and Sort */}
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <label className="relative flex-1">
              <Search
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text)]"
              />
              <input
                type="search"
                placeholder="Search your portfolio..."
                className="h-11 w-full rounded-xl border border-[var(--border)] bg-transparent pl-10 pr-4 text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)] focus:border-[var(--accent)]"
              />
            </label>

            <button
              type="button"
              className="flex h-11 cursor-pointer items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-transparent px-4 text-sm font-semibold text-[var(--text)] transition hover:text-[var(--text-h)] sm:min-w-[160px]"
            >
              <span className="flex items-center gap-2">
                <Clock3 size={16} />
                Current value
              </span>
              <ChevronDown size={15} />
            </button>
          </div>

          {/* Empty State */}
          <div className="mt-4 flex min-h-[240px] flex-col items-center justify-center rounded-2xl border border-dashed border-[var(--border)] px-5 py-10 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--code-bg)]">
              {activeTab === 'positions' && (
                <BriefcaseBusiness size={24} className="text-[var(--text)]" />
              )}
              {activeTab === 'open' && (
                <Plus size={24} className="text-[var(--text)]" />
              )}
              {activeTab === 'history' && (
                <History size={24} className="text-[var(--text)]" />
              )}
            </div>

            <h2 className="mt-4 text-base font-bold text-[var(--text-h)]">
              {activeTab === 'positions' && 'No positions yet'}
              {activeTab === 'open' && 'No open forecasts'}
              {activeTab === 'history' && 'No portfolio history'}
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[var(--text)]">
              {activeTab === 'positions' &&
                'Your active forecasts and positions will appear here once you start participating.'}
              {activeTab === 'open' &&
                'Forecasts you have started but not completed will appear here.'}
              {activeTab === 'history' &&
                'Your completed forecasts and past portfolio activity will appear here.'}
            </p>

            <Link
              to="/explore"
              className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[#06130E] transition hover:brightness-110"
            >
              Explore forecasts
            </Link>
          </div>
        </section>
      </main>

      <MobileBottomNav />
    </div>
  )
}
