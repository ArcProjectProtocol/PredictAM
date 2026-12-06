
import { NavLink } from 'react-router-dom'
import {
  ChartNoAxesCombined,
  Compass,
  Search,
  Wallet,
} from 'lucide-react'

const navigation = [
  {
    label: 'Predict',
    path: '/dashboard',
    icon: ChartNoAxesCombined,
  },
  {
    label: 'Explore',
    path: '/explore',
    icon: Compass,
  },
  {
    label: 'Search',
    path: '/explore?focus=search',
    icon: Search,
  },
  {
    label: 'Portfolio',
    path: '/portfolio',
    icon: Wallet,
  },
]

export default function MobileBottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-[var(--border)] bg-[#080D0B]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
      <div className="mx-auto grid h-[68px] max-w-[600px] grid-cols-4 items-center px-3">
        {navigation.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.label}
              to={item.path}
              end={item.label === 'Predict'}
              className={({ isActive }) => {
                const active =
                  isActive ||
                  (item.label === 'Search' &&
                    window.location.search.includes('focus=search'))

                return `flex h-full cursor-pointer flex-col items-center justify-center gap-1 transition-colors ${
                  active
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--text)] hover:text-[var(--text-h)]'
                }`
              }}
            >
              {({ isActive }) => {
                const active =
                  isActive ||
                  (item.label === 'Search' &&
                    window.location.search.includes('focus=search'))

                return (
                  <>
                    <Icon size={20} strokeWidth={active ? 2.4 : 1.8} />
                    <span className="text-[10px] font-semibold">
                      {item.label}
                    </span>
                  </>
                )
              }}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
