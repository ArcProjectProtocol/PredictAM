
import { useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  ChartNoAxesCombined,
  PlusCircle,
  FileText,
  Users,
  ClipboardCheck,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Bell,
  ArrowUpRight,
  UserRound,
} from 'lucide-react'
import logo from '../../../assets/logo3.png'

const navigation = [
  { label: 'Forecasts', path: '/admin/forecasts', icon: ChartNoAxesCombined },
  { label: 'Create forecast', path: '/admin/forecasts/create', icon: PlusCircle },
  { label: 'Posts', path: '/admin/posts', icon: FileText },
  { label: 'Applications', path: '/admin/applications', icon: ClipboardCheck },
  { label: 'Creators', path: '/admin/creators', icon: Users },
  { label: 'Users', path: '/admin/users', icon: UserRound },
]

export default function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  const currentPage =
    navigation.find((item) =>
      location.pathname === item.path ||
      location.pathname.startsWith(`${item.path}/`),
    )?.label ?? 'Admin'

  const sidebarWidth = collapsed ? 'w-[82px]' : 'w-[260px]'

  return (
    <div className="min-h-screen bg-[#F5F3ED] text-[#17212B]">
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-[#071B31]/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-[#E8E5DC] bg-white transition-all duration-300 ${sidebarWidth} ${
          mobileOpen
            ? 'translate-x-0'
            : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex h-[76px] items-center justify-between border-b border-[#EEF0F3] px-5">
          <Link to="/app" className="flex min-w-0 items-center gap-3">
            <img
              src={logo}
              alt="PredictAM"
              className="h-9 w-9 shrink-0 object-contain"
            />

            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-[17px] font-extrabold tracking-tight text-[#17212B]">
                  Predict<span className="text-[#052449]">AM</span>
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#98A2AE]">
                  Administration
                </p>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-2 text-[#647180] transition-colors hover:bg-[#F5F3ED] lg:hidden"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-6">
          {!collapsed && (
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#A0A9B4]">
              Workspace
            </p>
          )}

          <nav className="space-y-1.5">
            {navigation.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  title={collapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#052449] text-white shadow-sm'
                        : 'text-[#687482] hover:bg-[#F5F3ED] hover:text-[#052449]'
                    }`
                  }
                >
                  <Icon size={18} className="shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </NavLink>
              )
            })}
          </nav>
        </div>

        <div className="border-t border-[#EEF0F3] p-3">
          <Link
            to="/app"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-[12px] font-semibold text-[#687482] transition-colors hover:bg-[#F5F3ED] hover:text-[#052449]"
          >
            <ArrowUpRight size={17} />
            {!collapsed && 'Back to PredictAM'}
          </Link>

          <button
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            className="mt-1 hidden w-full items-center gap-3 rounded-xl px-3 py-3 text-[12px] font-semibold text-[#687482] transition-colors hover:bg-[#F5F3ED] hover:text-[#052449] lg:flex"
          >
            {collapsed ? (
              <ChevronRight size={17} />
            ) : (
              <ChevronLeft size={17} />
            )}
            {!collapsed && 'Collapse sidebar'}
          </button>
        </div>
      </aside>

      <div
        className={`min-h-screen transition-all duration-300 ${
          collapsed ? 'lg:pl-[82px]' : 'lg:pl-[260px]'
        }`}
      >
        <header className="sticky top-0 z-30 flex h-[88px] items-center justify-between border-b border-[#E8E5DC] bg-white/95 px-4 backdrop-blur sm:px-7">
          <div className="flex items-center gap-3 pb-2">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-[#526171] transition-colors hover:bg-[#F5F3ED] hover:text-[#052449] lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9AA4AF]">
                PredictAM / Admin
              </p>
              <h1 className="mt-0.5 text-[17px] font-extrabold tracking-tight text-[#17212B]">
                {currentPage}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-[#052449] px-3 py-1.5 text-[10px] font-bold text-white sm:inline-flex">
              DEMO ADMIN
            </span>

            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-xl border border-[#E9EDF0] p-2.5 text-[#687482] transition-colors hover:bg-[#F5F3ED] hover:text-[#052449]"
            >
              <Bell size={17} />
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#00A87D]" />
            </button>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#052449] text-xs font-bold text-white">
              A
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] px-4 pb-4 pt-8 sm:px-7 sm:pb-7 sm:pt-10 lg:px-8 lg:pb-8 lg:pt-12">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
