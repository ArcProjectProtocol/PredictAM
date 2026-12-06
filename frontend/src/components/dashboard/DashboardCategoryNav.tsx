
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

export default function DashboardCategoryNav() {
  const location = useLocation()

  const activeCategory =
    new URLSearchParams(location.search).get('category') || 'trending'

  return (
    <div className="border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex w-full max-w-[1600px] items-center overflow-x-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex min-w-max items-center gap-5 sm:gap-6">
          {categories.map((category) => {
            const Icon = category.icon
            const isActive = activeCategory === category.slug

            return (
              <Link
                key={category.slug}
                to={`/dashboard?category=${category.slug}`}
                className={`group relative flex h-12 shrink-0 cursor-pointer items-center gap-2 text-[12px] font-semibold transition-colors sm:text-[13px] ${
                  isActive
                    ? 'text-[var(--text-h)]'
                    : 'text-[var(--text)] hover:text-[var(--text-h)]'
                }`}
              >
                <Icon
                  size={15}
                  strokeWidth={2}
                  className={
                    isActive
                      ? 'text-[var(--accent)]'
                      : 'text-[var(--text)] transition-colors group-hover:text-[var(--text-h)]'
                  }
                />

                {category.name}

                {category.slug === 'live' && (
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                  </span>
                )}

                <span
                  className={`absolute bottom-0 left-0 h-[2px] w-full rounded-full ${
                    isActive ? 'bg-[var(--accent)]' : 'bg-transparent'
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
