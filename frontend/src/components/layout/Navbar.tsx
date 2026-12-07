
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import {
  ArrowUpRight,
  Bell,
  ChevronDown,
  Compass,
  Home,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  Trophy,
  UserRound,
  Users,
  X,
} from 'lucide-react'
import logo from '../../assets/logo1.png'

import SignInModal from '../auth/SignInModal'

const navigation = [
  {
    label: 'Home',
    href: '/',
    icon: Home,
  },
  {
    label: 'Explore',
    href: '/explore',
    icon: Compass,
  },
  {
    label: 'Create',
    href: '/create',
    icon: Plus,
  },
  {
    label: 'Creators',
    href: '/creators',
    icon: Users,
  },
  {
    label: 'Leaderboard',
    href: '/leaderboard',
    icon: Trophy,
  },
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
]

const arcButton =
  'bg-[linear-gradient(180deg,#020D25_0%,#052449_48%,#082F52_75%,#3F6D8F_100%)] text-white'

function Navbar() {
  const [search, setSearch] = useState('')
  const [isSignInOpen, setIsSignInOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false)

  const navigate = useNavigate()

  const openSignIn = () => {
    setIsSignInOpen(true)
    setIsMobileMenuOpen(false)
    setIsProfileMenuOpen(false)
  }

  const closeSignIn = () => {
    setIsSignInOpen(false)
  }

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const query = search.trim()

    navigate(
      query
        ? `/explore?search=${encodeURIComponent(query)}`
        : '/explore',
    )

    setIsMobileMenuOpen(false)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#E7EBF0] bg-white/95 backdrop-blur-xl">
        {/* MAIN NAVBAR */}
        <nav className="mx-auto flex h-[60px] items-center gap-5 px-5 sm:px-8 md:h-[76px] xl:px-12 max-w-[1600px]">

          {/* LOGO */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex shrink-0 items-center gap-2.5"
            aria-label="PredictAM home"
          >
            <div className="flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-xl md:h-20 md:w-20">
              <img
                src={logo}
                alt="PredictAM"
                className="h-full w-full object-contain"
              />
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden flex-1 items-center justify-center gap-0.5 xl:flex">
            {navigation.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.label}
                  to={item.href}
                  end={item.href === '/'}
                  className={({ isActive }) =>
                    `flex shrink-0 items-center gap-2 rounded-full px-3 py-2.5 text-[12px] font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-[#EAF0F7] text-[#082F52]'
                        : 'text-[#687587] hover:bg-[#F3F6F9] hover:text-[#082F52]'
                    }`
                  }
                >
                  <Icon size={15} strokeWidth={2} />
                  {item.label}
                </NavLink>
              )
            })}
          </div>

          {/* DESKTOP SEARCH */}
          <form
            onSubmit={handleSearch}
            className="hidden h-10 w-full max-w-[220px] items-center gap-2 rounded-full border border-[#E7EBF0] bg-[#F8FAFC] px-3 transition-all focus-within:border-[#3F6D8F]/60 focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(8,47,82,0.06)] 2xl:flex"
          >
            <Search
              size={16}
              className="shrink-0 text-[#8290A1]"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search..."
              aria-label="Search forecasts, topics and creators"
              className="h-full min-w-0 flex-1 bg-transparent text-[12px] font-medium text-[#101B30] outline-none placeholder:text-[#9AA5B3]"
            />

            <button
              type="submit"
              aria-label="Submit search"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#8290A1] transition hover:bg-[#EAF0F7] hover:text-[#082F52]"
            >
              <ArrowUpRight size={14} />
            </button>
          </form>

          {/* RIGHT ACTIONS */}
          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">

            {/* NOTIFICATIONS */}
            <button
              type="button"
              onClick={openSignIn}
              aria-label="Notifications"
              title="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#64748B] transition hover:bg-[#F3F6F9] hover:text-[#082F52]"
            >
              <Bell size={19} strokeWidth={1.8} />
              <span className="absolute right-[9px] top-[8px] h-2 w-2 rounded-full border-2 border-white bg-[#3F6D8F]" />
            </button>

            {/* PROFILE */}
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() =>
                  setIsProfileMenuOpen((previous) => !previous)
                }
                aria-label="Open profile menu"
                aria-expanded={isProfileMenuOpen}
                className="flex h-10 items-center gap-2 rounded-full border border-[#E7EBF0] px-3 text-[#526174] transition hover:border-[#A9BACB] hover:bg-[#F8FAFC]"
              >
                <UserRound size={17} />
                <ChevronDown
                  size={14}
                  className={`transition-transform ${
                    isProfileMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isProfileMenuOpen && (
                <div className="absolute right-0 top-12 z-[60] w-52 overflow-hidden rounded-2xl border border-[#E7EBF0] bg-white p-2 shadow-xl">
                  <button
                    type="button"
                    onClick={openSignIn}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-[#34445A] transition hover:bg-[#F3F6F9]"
                  >
                    <UserRound size={16} />
                    My profile
                  </button>

                  <button
                    type="button"
                    onClick={openSignIn}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-[#34445A] transition hover:bg-[#F3F6F9]"
                  >
                    <LayoutDashboard size={16} />
                    My dashboard
                  </button>

                  <div className="my-1 border-t border-[#EAEFF4]" />

                  <button
                    type="button"
                    onClick={openSignIn}
                    className="w-full rounded-xl px-3 py-3 text-left text-sm font-semibold text-[#082F52] transition hover:bg-[#EAF0F7]"
                  >
                    Sign in / Sign up
                  </button>
                </div>
              )}
            </div>

            {/* SIGN IN */}
            <button
              type="button"
              onClick={openSignIn}
              className="hidden cursor-pointer rounded-full px-3 py-2.5 text-[12px] font-semibold text-[#526174] transition hover:bg-[#F3F6F9] hover:text-[#082F52] lg:block"
            >
              Sign in
            </button>

            {/* SIGN UP */}
            <button
              type="button"
              onClick={openSignIn}
              className={`hidden h-10 items-center gap-2 rounded-full px-5 text-[12px] font-bold shadow-[0_4px_12px_rgba(2,13,37,0.12)] transition-all hover:-translate-y-0.5 hover:shadow-[0_7px_18px_rgba(2,13,37,0.18)] lg:flex ${arcButton}`}
            >
              Get started
              <ArrowUpRight size={15} />
            </button>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              onClick={() =>
                setIsMobileMenuOpen((previous) => !previous)
              }
              aria-label={
                isMobileMenuOpen ? 'Close navigation' : 'Open navigation'
              }
              aria-expanded={isMobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#34445A] transition hover:bg-[#F3F6F9] lg:hidden"
            >
              {isMobileMenuOpen ? (
                <X size={21} />
              ) : (
                <Menu size={21} />
              )}
            </button>
          </div>
        </nav>

        {/* MOBILE NAVIGATION */}
        {isMobileMenuOpen && (
          <div className="absolute left-0 right-0 top-full z-50 border-b border-[#E7EBF0] bg-white px-5 pb-6 pt-4 shadow-[0_18px_35px_rgba(2,13,37,0.09)] lg:hidden">
            <div className="mx-auto flex max-w-xl flex-col">

              {/* MOBILE SEARCH */}
              <form
                onSubmit={handleSearch}
                className="mb-5 flex h-11 items-center gap-3 rounded-xl border border-[#E7EBF0] bg-[#F8FAFC] px-4 focus-within:border-[#3F6D8F]"
              >
                <Search size={17} className="text-[#8290A1]" />

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search forecasts, topics, creators..."
                  aria-label="Search"
                  className="w-full bg-transparent text-sm text-[#101B30] outline-none placeholder:text-[#9AA5B3]"
                />

                <button
                  type="submit"
                  aria-label="Submit search"
                  className="text-[#082F52]"
                >
                  <ArrowUpRight size={17} />
                </button>
              </form>

              {/* NAVIGATION LINKS */}
              <div className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[1.8px] text-[#94A0AE]">
                Navigation
              </div>

              <div className="flex flex-col gap-1">
                {navigation.map((item) => {
                  const Icon = item.icon

                  return (
                    <NavLink
                      key={item.label}
                      to={item.href}
                      end={item.href === '/'}
                      onClick={closeMobileMenu}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                          isActive
                            ? 'bg-[#EAF0F7] text-[#082F52]'
                            : 'text-[#526174] hover:bg-[#F5F7FA] hover:text-[#082F52]'
                        }`
                      }
                    >
                      <span className="flex items-center gap-3">
                        <Icon size={18} />
                        {item.label}
                      </span>

                      <ArrowUpRight size={15} />
                    </NavLink>
                  )
                })}
              </div>

              {/* ACCOUNT LINKS */}
              <div className="my-4 border-t border-[#EAEFF4]" />

              <button
                type="button"
                onClick={openSignIn}
                className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-semibold text-[#526174] transition hover:bg-[#F5F7FA]"
              >
                <Bell size={18} />
                Notifications
              </button>

              <button
                type="button"
                onClick={openSignIn}
                className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-semibold text-[#526174] transition hover:bg-[#F5F7FA]"
              >
                <UserRound size={18} />
                My profile
              </button>

              {/* MOBILE AUTHENTICATION */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={openSignIn}
                  className="h-11 rounded-full border border-[#DCE4ED] text-sm font-semibold text-[#082F52] transition hover:bg-[#F3F6F9]"
                >
                  Sign in
                </button>

                <button
                  type="button"
                  onClick={openSignIn}
                  className={`flex h-11 items-center justify-center gap-2 rounded-full text-sm font-bold ${arcButton}`}
                >
                  Get started
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* SIGN-IN MODAL */}
      <SignInModal
        isOpen={isSignInOpen}
        onClose={closeSignIn}
        onGoogleSignIn={() => {
          console.info(
            'Google authentication will be connected by the backend.',
          )
        }}
        onEmailSignIn={() => {
          console.info(
            'Email authentication will be connected by the backend.',
          )
        }}
        onWalletSignIn={() => {
          console.info(
            'Wallet/social authentication will be connected by the backend.',
          )
        }}
      />
    </>
  )
}

export default Navbar
