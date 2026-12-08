
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Flame,
  Users,
  TrendingUp,
  Sparkles,
  ChevronRight,
} from 'lucide-react'

const trendingTopics = [
  { name: 'Artificial Intelligence', count: '2.4k forecasts', color: '#00A87D' },
  { name: 'Bitcoin', count: '1.8k forecasts', color: '#F7931A' },
  { name: 'US Politics', count: '1.2k forecasts', color: '#818CF8' },
  { name: 'Football', count: '980 forecasts', color: '#34D399' },
  { name: 'Technology', count: '760 forecasts', color: '#38BDF8' },
]

const popularForecasts = [
  {
    id: 1,
    question: 'Will Bitcoin reach $150k in 2027?',
    category: 'Crypto',
    sentiment: 64,
  },
  {
    id: 2,
    question: 'Will AI replace 10% of office jobs by 2028?',
    category: 'Technology',
    sentiment: 57,
  },
  {
    id: 3,
    question: 'Will Nigeria qualify for the 2027 AFCON final?',
    category: 'Sports',
    sentiment: 72,
  },
]

const featuredCreators = [
  { name: 'ForecastLab', handle: '@forecastlab', reputation: '98.4', initials: 'FL' },
  { name: 'The Macro Desk', handle: '@macrodesk', reputation: '95.7', initials: 'MD' },
  { name: 'FutureScope', handle: '@futurescope', reputation: '93.2', initials: 'FS' },
]

const sectionClass =
  'overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]'

const sectionHeaderClass =
  'flex items-center justify-between border-b border-[var(--border)] px-4 py-3.5'

const sectionTitleClass =
  'text-sm font-bold text-[var(--text-h)]'

const headerLinkClass =
  'text-xs font-semibold text-[var(--text)] transition hover:text-[var(--accent)]'

export default function DashboardSidebar() {
  return (
    <aside className="flex min-w-0 flex-col gap-4">

      {/* Trending Topics */}
      <section className={sectionClass}>
        <div className={sectionHeaderClass}>
          <div className="flex items-center gap-2">
            <Flame size={16} className="text-[var(--accent)]" />
            <h3 className={sectionTitleClass}>Trending Topics</h3>
          </div>

          <Link to="/explore" className={headerLinkClass}>
            See all
          </Link>
        </div>

        <div className="divide-y divide-[var(--border)]">
          {trendingTopics.map((topic, index) => (
            <Link
              key={topic.name}
              to={`/explore?topic=${encodeURIComponent(topic.name)}`}
              className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-[var(--social-bg)]"
            >
              <span className="w-4 shrink-0 text-xs font-semibold tabular-nums text-[var(--text)]">
                {index + 1}
              </span>

              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: topic.color }}
              />

              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-[var(--text-h)]">
                  {topic.name}
                </span>
                <span className="mt-0.5 block text-[10px] text-[var(--text)]">
                  {topic.count}
                </span>
              </span>

              <ChevronRight
                size={14}
                className="shrink-0 text-[var(--text)] transition group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Forecasts */}
      <section className={sectionClass}>
        <div className={sectionHeaderClass}>
          <div className="flex items-center gap-2">
            <TrendingUp size={16} className="text-[var(--accent)]" />
            <h3 className={sectionTitleClass}>Popular Forecasts</h3>
          </div>

          <Link to="/explore" className={headerLinkClass}>
            Explore
          </Link>
        </div>

        <div className="divide-y divide-[var(--border)]">
          {popularForecasts.map((forecast) => (
            <Link
              key={forecast.id}
              to={`/explore/forecast/${forecast.id}`}
              className="group block px-4 py-3.5 transition-colors hover:bg-[var(--social-bg)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text)]">
                  {forecast.category}
                </span>

                <ArrowUpRight
                  size={13}
                  className="shrink-0 text-[var(--text)] opacity-0 transition group-hover:opacity-100"
                />
              </div>

              <p className="mt-1.5 text-xs font-semibold leading-[1.6] text-[var(--text-h)] transition group-hover:text-[var(--accent)]">
                {forecast.question}
              </p>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[10px] text-[var(--text)]">
                  YES sentiment
                </span>

                <span className="text-xs font-bold tabular-nums text-[#00A87D]">
                  {forecast.sentiment}%
                </span>
              </div>

              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-[var(--social-bg)]">
                <div
                  className="h-full rounded-full bg-[#00A87D]"
                  style={{ width: `${forecast.sentiment}%` }}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Creators */}
      <section className={sectionClass}>
        <div className={sectionHeaderClass}>
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-[var(--accent)]" />
            <h3 className={sectionTitleClass}>Featured Creators</h3>
          </div>

          <Link to="/leaderboard" className={headerLinkClass}>
            Rankings
          </Link>
        </div>

        <div className="divide-y divide-[var(--border)]">
          {featuredCreators.map((creator, index) => (
            <div
              key={creator.handle}
              className="flex items-center gap-3 px-4 py-3"
            >
              <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--social-bg)] text-xs font-bold text-[var(--accent)]">
                {creator.initials}

                {index === 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--card-bg)] bg-[#F59E0B] text-[9px] font-bold text-white">
                    1
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-[var(--text-h)]">
                  {creator.name}
                </p>

                <p className="mt-0.5 truncate text-[10px] text-[var(--text)]">
                  {creator.handle}
                </p>
              </div>

              <div className="text-right">
                <span className="flex items-center justify-end gap-1 text-xs font-bold tabular-nums text-[var(--accent)]">
                  {creator.reputation}
                  <Users size={12} />
                </span>

                <span className="text-[9px] text-[var(--text)]">
                  Reputation
                </span>
              </div>
            </div>
          ))}
        </div>

        <Link
          to="/leaderboard"
          className="flex items-center justify-center gap-2 border-t border-[var(--border)] px-4 py-3 text-xs font-semibold text-[var(--text)] transition hover:bg-[var(--social-bg)] hover:text-[var(--accent)]"
        >
          Discover creators
          <ArrowUpRight size={14} />
        </Link>
      </section>
    </aside>
  )
}
