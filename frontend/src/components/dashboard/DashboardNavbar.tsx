
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  Bell,
  Gift,
  UserRound,
  Plus,
} from 'lucide-react'

const NAVY = '#052449'

export default function DashboardNavbar() {
  const [search, setSearch] = useState('')

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const query = search.trim()

    if (query) {
      window.location.href = `/explore?search=${encodeURIComponent(query)}`
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 px-4 sm:h-[72px] sm:gap-5 sm:px-6 lg:px-8">

        {/* Logo and Navigation */}
        <div className="flex shrink-0 items-center gap-4 lg:gap-7">
          <Link
            to="/dashboard"
            className="flex shrink-0 items-center gap-2.5"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-lg text-lg font-black text-white"
              style={{ backgroundColor: NAVY }}
            >
              P
            </span>

            <span className="text-base font-bold tracking-tight text-[var(--text-h)] sm:text-lg">
              Predict<span style={{ color: NAVY }}>AM</span>
            </span>
          </Link>

          <div className="hidden h-6 w-px bg-[var(--border)] md:block" />

          <nav className="hidden items-center gap-5 lg:gap-6 md:flex">
            <Link
              to="/dashboard"
              className="text-sm font-bold transition hover:opacity-70"
              style={{ color: NAVY }}
            >
              Predict
            </Link>

            <Link
              to="/leaderboard"
              className="text-sm font-medium text-[var(--text)] transition hover:text-[var(--text-h)]"
            >
              Reputation
            </Link>
          </nav>
        </div>

        {/* Desktop Search */}
        <form
          onSubmit={handleSearch}
          className="hidden min-w-0 max-w-[540px] flex-1 lg:block"
        >
          <div className="relative">
            <Search
              size={17}
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text)]"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search forecasts..."
              className="h-10 w-full rounded-xl border border-[var(--border)] bg-[#F8F8F8] pl-10 pr-12 text-sm text-[var(--text-h)] outline-none transition placeholder:text-[var(--text)] focus:border-[#052449] focus:bg-white"
            />

            <span className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-[var(--border)] px-2 py-0.5 text-xs text-[var(--text)] xl:block">
              /
            </span>
          </div>
        </form>

        {/* Account Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          {/* Reputation */}
          <Link
            to="/leaderboard"
            className="hidden flex-col items-end px-2 text-right sm:flex"
          >
            <span className="text-xs font-semibold text-[var(--text-h)]">
              Reputation
            </span>
            <span className="text-xs font-bold" style={{ color: NAVY }}>
              View profile
            </span>
          </Link>

          {/* Create Forecast */}
          <Link
            to="/create"
            className="flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold text-white transition hover:opacity-90 sm:gap-2 sm:px-4"
            style={{ backgroundColor: NAVY }}
          >
            <Plus size={16} strokeWidth={2.5} />
            <span>Create</span>
          </Link>

          {/* Rewards */}
          <button
            type="button"
            aria-label="Rewards"
            className="hidden rounded-xl border border-[var(--border)] p-2.5 text-[var(--text)] transition hover:bg-[#F8F8F8] hover:text-[var(--text-h)] sm:block"
          >
            <Gift size={18} />
          </button>

          {/* Notifications */}
          <button
            type="button"
            aria-label="Notifications"
            className="relative rounded-xl border border-[var(--border)] p-2 text-[var(--text)] transition hover:bg-[#F8F8F8] hover:text-[var(--text-h)] sm:p-2.5"
          >
            <Bell size={18} />

            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
          </button>

          {/* Profile */}
          <Link
            to="/dashboard?tab=profile"
            aria-label="Profile"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[#F8F8F8] text-[var(--text-h)] transition hover:border-[#052449] sm:flex"
          >
            <UserRound size={18} />
          </Link>
        </div>
      </div>
    </header>
  )
}
