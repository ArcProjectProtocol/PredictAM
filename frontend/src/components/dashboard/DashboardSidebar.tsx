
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
  { name: 'Artificial Intelligence', count: '2.4k forecasts', color: '#00D6A0' },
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

export default function DashboardSidebar() {
  return (
    <aside className="flex min-w-0 flex-col gap-5">
      {/* Trending topics */}
      <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-4">
          <div className="flex items-center gap-2">
            <Flame size={16} className="text-[var(--accent)]" />
            <h3 className="text-sm font-bold text-[var(--text-h)]">
              Trending Topics
            </h3>
          </div>

          <Link
            to="/explore"
            className="text-xs font-semibold text-[var(--text)] transition hover:text-[var(--accent)]"
          >
            See all
          </Link>
        </div>

        <div className="divide-y divide-[var(--border)]">
          {trendingTopics.map((topic, index) => (
            <Link
              key={topic.name}
              to={`/explore?topic=${encodeURIComponent(topic.name)}`}
              className="group flex items-center gap-3 px-4 py-3 transition hover:bg-[var(--social-bg)]"
            >
              <span className="w-5 text-xs font-semibold text-[var(--text)]">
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
                className="text-[var(--text)] transition group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Popular forecasts */}
      <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-4">
          <div className="flex items-center gap-2">
            <TrendingUp size={16} className="text-[var(--accent)]" />
            <h3 className="text-sm font-bold text-[var(--text-h)]">
              Popular Forecasts
            </h3>
          </div>

          <Link
            to="/explore"
            className="text-xs font-semibold text-[var(--text)] transition hover:text-[var(--accent)]"
          >
            Explore
          </Link>
        </div>

        <div className="divide-y divide-[var(--border)]">
          {popularForecasts.map((forecast) => (
            <Link
              key={forecast.id}
              to={`/explore/forecast/${forecast.id}`}
              className="group block px-4 py-4 transition hover:bg-[var(--social-bg)]"
            >
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text)]">
                {forecast.category}
              </span>

              <p className="mt-1.5 text-xs font-semibold leading-5 text-[var(--text-h)] transition group-hover:text-[var(--accent)]">
                {forecast.question}
              </p>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[10px] text-[var(--text)]">
                  YES sentiment
                </span>
                <span className="text-xs font-bold text-[#00D6A0]">
                  {forecast.sentiment}%
                </span>
              </div>

              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-[var(--social-bg)]">
                <div
                  className="h-full rounded-full bg-[#00D6A0]"
                  style={{ width: `${forecast.sentiment}%` }}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured creators */}
      <section className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)]">
        <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-4">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-[var(--accent)]" />
            <h3 className="text-sm font-bold text-[var(--text-h)]">
              Featured Creators
            </h3>
          </div>
        </div>

        <div className="divide-y divide-[var(--border)]">
          {featuredCreators.map((creator) => (
            <div
              key={creator.handle}
              className="flex items-center gap-3 px-4 py-3"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--social-bg)] text-xs font-bold text-[var(--accent)]">
                {creator.initials}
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
                <span className="flex items-center justify-end gap-1 text-xs font-bold text-[var(--accent)]">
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
          to="/explore"
          className="flex items-center justify-center gap-2 border-t border-[var(--border)] px-4 py-3 text-xs font-semibold text-[var(--text)] transition hover:bg-[var(--social-bg)] hover:text-[var(--accent)]"
        >
          Discover creators
          <ArrowUpRight size={14} />
        </Link>
      </section>
    </aside>
  )
}
