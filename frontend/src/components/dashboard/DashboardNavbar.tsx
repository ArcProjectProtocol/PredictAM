
import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Search,
  Bell,
  Gift,
  UserRound,
  Plus,
} from 'lucide-react'

export default function DashboardNavbar() {
  const [search, setSearch] = useState('')

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const query = search.trim()

    if (query) {
      window.location.href = `/explore?search=${encodeURIComponent(query)}`
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[#080D0B]">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:gap-5 sm:px-6 lg:px-8">

        {/* Logo */}
        <div className="flex shrink-0 items-center gap-5 lg:gap-7">
          <Link to="/dashboard" className="flex cursor-pointer items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)] text-lg font-black text-[#06130E]">
              P
            </span>

            <span className="text-base font-bold tracking-tight text-[var(--text-h)] sm:text-lg">
              Predict<span className="text-[var(--accent)]">AM</span>
            </span>
          </Link>

          <div className="hidden h-6 w-px bg-[var(--border)] md:block" />

          <nav className="hidden items-center gap-6 md:flex">
            <Link
              to="/dashboard"
              className="cursor-pointer text-sm font-semibold text-[var(--text-h)] transition hover:text-[var(--accent)]"
            >
              Predict
            </Link>

            <Link
              to="/dashboard?tab=reputation"
              className="cursor-pointer text-sm font-medium text-[var(--text)] transition hover:text-[var(--text-h)]"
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
              size={19}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text)]"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search forecasts..."
              className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--code-bg)] pl-11 pr-12 text-sm text-[var(--text-h)] outline-none transition placeholder:text-[var(--text)] focus:border-[var(--accent)]"
            />

            <span className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-[var(--border)] px-2 py-0.5 text-xs text-[var(--text)] xl:block">
              /
            </span>
          </div>
        </form>

        {/* Account Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">

          <Link
            to="/dashboard?tab=portfolio"
            className="hidden cursor-pointer flex-col items-center px-2 text-right sm:flex"
          >
            <span className="text-xs font-semibold text-[var(--text-h)]">
              Reputation
            </span>
            <span className="text-xs font-bold text-[var(--accent)]">
              View profile
            </span>
          </Link>

          {/* Deposit */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('predictam:open-deposit'))}
            className="flex cursor-pointer items-center gap-1.5 rounded-xl bg-[var(--accent)] px-3 py-2.5 text-xs font-bold text-[#06130E] transition hover:brightness-110 sm:gap-2 sm:px-4"
          >
            <Plus size={16} strokeWidth={2.5} />
            <span>Deposit</span>
          </button>

          {/* Rewards - desktop */}
          <button
            type="button"
            aria-label="Rewards"
            className="hidden cursor-pointer rounded-xl border border-[var(--border)] p-2.5 text-[var(--text)] transition hover:bg-[var(--social-bg)] hover:text-[var(--text-h)] sm:block"
          >
            <Gift size={19} />
          </button>

          {/* Notifications */}
          <button
            type="button"
            aria-label="Notifications"
            className="relative cursor-pointer rounded-xl border border-[var(--border)] p-2 sm:p-2.5 text-[var(--text)] transition hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]"
          >
            <Bell size={19} />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          </button>

          {/* Profile - desktop */}
          <Link
            to="/dashboard?tab=profile"
            aria-label="Profile"
            className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--code-bg)] text-[var(--text-h)] transition hover:border-[var(--accent)] sm:flex"
          >
            <UserRound size={19} />
          </Link>
        </div>
      </div>
    </header>
  )
}
