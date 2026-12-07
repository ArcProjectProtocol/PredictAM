
import { Link, useLocation } from 'react-router-dom'
import {
  Flame,
  Sparkles,
  Radio,
  Landmark,
  Trophy,
  Bitcoin,
  Cpu,
  FlaskConical,
  BriefcaseBusiness,
  Globe2,
} from 'lucide-react'

const categories = [
  { name: 'Trending', icon: Flame, slug: 'trending' },
  { name: 'New', icon: Sparkles, slug: 'new' },
  { name: 'Live', icon: Radio, slug: 'live' },
  { name: 'Politics', icon: Landmark, slug: 'politics' },
  { name: 'Sports', icon: Trophy, slug: 'sports' },
  { name: 'Crypto', icon: Bitcoin, slug: 'crypto' },
  { name: 'Technology', icon: Cpu, slug: 'technology' },
  { name: 'Science', icon: FlaskConical, slug: 'science' },
  { name: 'Business', icon: BriefcaseBusiness, slug: 'business' },
  { name: 'World', icon: Globe2, slug: 'world' },
]

const NAVY = '#052449'
const LIVE_RED = '#EF4444'

export default function DashboardCategoryNav() {
  const location = useLocation()

  const activeCategory =
    new URLSearchParams(location.search).get('category') || 'trending'

  return (
    <div className="border-b border-[var(--border)] bg-white">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">
        <nav className="-mb-px flex min-w-0 items-center gap-5 overflow-x-auto scrollbar-hide sm:gap-7">
          {categories.map((category) => {
            const Icon = category.icon
            const isActive = activeCategory === category.slug
            const isLive = category.slug === 'live'

            return (
              <Link
                key={category.slug}
                to={`/dashboard?category=${category.slug}`}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative flex h-12 shrink-0 items-center gap-2 text-xs font-semibold transition-colors sm:text-[13px] ${
                  isActive
                    ? 'text-[#052449]'
                    : 'text-[var(--text)] hover:text-[#052449]'
                }`}
              >
                <Icon
                  size={15}
                  strokeWidth={2}
                  className={`shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#052449]'
                      : 'text-[var(--text)] group-hover:text-[#052449]'
                  }`}
                />

                <span>{category.name}</span>

                {isLive && (
                  <span className="relative ml-0.5 flex h-2 w-2">
                    <span
                      className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                      style={{ backgroundColor: LIVE_RED }}
                    />
                    <span
                      className="relative inline-flex h-2 w-2 rounded-full"
                      style={{ backgroundColor: LIVE_RED }}
                    />
                  </span>
                )}

                <span
                  className={`absolute bottom-0 left-0 h-[2px] w-full rounded-full transition-colors ${
                    isActive ? 'bg-[#052449]' : 'bg-transparent'
                  }`}
                />
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
