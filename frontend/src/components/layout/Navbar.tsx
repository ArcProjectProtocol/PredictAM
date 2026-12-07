
import { useCallback, useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from 'react-router-dom'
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

import logo from '../../assets/logo3.png'
import SignInModal from '../auth/SignInModal'

const navigation = [
  {
    label: 'Home',
    href: '/',
    icon: Home,
  },
  {
    label: 'Explore',
    href: '#explore-forecasts',
    icon: Compass,
  },
  {
    label: 'Create',
    href: '/create',
    icon: Plus,
  },
  {
    label: 'Creators',
    href: '/#for-creators',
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
  const [pendingExploreScroll, setPendingExploreScroll] = useState(false)
  const [pendingCreatorsScroll, setPendingCreatorsScroll] = useState(false)
  const [pendingHomeScroll, setPendingHomeScroll] = useState(false)
  const [activeSection, setActiveSection] = useState('Home')

  const navigate = useNavigate()
  const location = useLocation()

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  const closeMenus = () => {
    setIsMobileMenuOpen(false)
    setIsProfileMenuOpen(false)
  }

  const openSignIn = () => {
    setIsSignInOpen(true)
    closeMenus()
  }

  const closeSignIn = () => {
    setIsSignInOpen(false)
  }

  // Always return to the top of the homepage.
  const handleHomeClick = () => {
    closeMenus()
    setPendingExploreScroll(false)
    setPendingCreatorsScroll(false)

    if (location.pathname === '/') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })

      setActiveSection('Home')
      return
    }

    setPendingHomeScroll(true)
    navigate('/')
  }

  // Scroll to a homepage section.
  const scrollToSection = useCallback((sectionId: string) => {
    const section = document.getElementById(sectionId)

    if (!section) return false

    const headerOffset = 90
    const sectionPosition =
      section.getBoundingClientRect().top + window.scrollY

    window.scrollTo({
      top: sectionPosition - headerOffset,
      behavior: 'smooth',
    })

    return true
  }, [])

  // Handle Explore from any page.
  const handleExploreClick = () => {
    closeMenus()
    setPendingHomeScroll(false)
    setPendingCreatorsScroll(false)

    if (location.pathname === '/') {
      setPendingExploreScroll(false)
      scrollToSection('explore-forecasts')
    } else {
      setPendingExploreScroll(true)
      navigate('/')
    }
  }

  // Handle Creators from any page.
  const handleCreatorsClick = () => {
    closeMenus()
    setPendingHomeScroll(false)
    setPendingExploreScroll(false)

    if (location.pathname === '/') {
      setPendingCreatorsScroll(false)
      scrollToSection('for-creators')
    } else {
      setPendingCreatorsScroll(true)
      navigate('/')
    }
  }

  // Scroll to the homepage top after navigation.
  useEffect(() => {
    if (!pendingHomeScroll || location.pathname !== '/') return

    const timeout = window.setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })

      setActiveSection('Home')
      setPendingHomeScroll(false)
    }, 150)

    return () => window.clearTimeout(timeout)
  }, [pendingHomeScroll, location.pathname])

  // Scroll to Explore after returning to the homepage.
  useEffect(() => {
    if (!pendingExploreScroll || location.pathname !== '/') return

    const timeout = window.setTimeout(() => {
      if (scrollToSection('explore-forecasts')) {
        setPendingExploreScroll(false)
      }
    }, 150)

    return () => window.clearTimeout(timeout)
  }, [pendingExploreScroll, location.pathname, scrollToSection])

  // Scroll to Creators after returning to the homepage.
  useEffect(() => {
    if (!pendingCreatorsScroll || location.pathname !== '/') return

    const timeout = window.setTimeout(() => {
      if (scrollToSection('for-creators')) {
        setPendingCreatorsScroll(false)
      }
    }, 150)

    return () => window.clearTimeout(timeout)
  }, [pendingCreatorsScroll, location.pathname, scrollToSection])

  // Update active navigation item while scrolling.
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('')
      return
    }

    const updateActiveSection = () => {
      const exploreSection = document.getElementById('explore-forecasts')
      const creatorsSection = document.getElementById('for-creators')
      const activeOffset = 120

      if (window.scrollY < 120) {
        setActiveSection('Home')
        return
      }

      if (creatorsSection) {
        const bounds = creatorsSection.getBoundingClientRect()

        if (bounds.top <= activeOffset && bounds.bottom > activeOffset) {
          setActiveSection('Creators')
          return
        }
      }

      if (exploreSection) {
        const bounds = exploreSection.getBoundingClientRect()

        if (bounds.top <= activeOffset && bounds.bottom > activeOffset) {
          setActiveSection('Explore')
          return
        }
      }

      setActiveSection('')
    }

    updateActiveSection()

    window.addEventListener('scroll', updateActiveSection, {
      passive: true,
    })

    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [location.pathname])

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const query = search.trim()

    navigate(
      query
        ? `/explore?search=${encodeURIComponent(query)}`
        : '/explore',
    )

    closeMenus()
  }

  const getNavigationClass = (isActive: boolean) =>
    `flex shrink-0 items-center gap-2 rounded-full px-3 py-2.5 text-[12px] font-bold transition-all duration-200 ${
      isActive
        ? 'bg-[#052449] text-white shadow-sm'
        : 'text-[#526174] hover:bg-[#052449] hover:text-white'
    }`

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 font-sans backdrop-blur-xl">
        <nav className="mx-auto flex h-[60px] max-w-[1600px] items-center gap-5 px-5 sm:px-8 md:h-[76px] xl:px-12">
          {/* LOGO */}
          <Link
            to="/"
            onClick={(event) => {
              event.preventDefault()
              handleHomeClick()
            }}
            className="relative z-10 flex shrink-0 cursor-pointer items-center gap-2.5"
            aria-label="Go to PredictAM homepage"
          >
            <div className="flex size-25 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-xl md:size-30">
              <img
                src={logo}
                alt="PredictAM"
                draggable={false}
                className="pointer-events-none h-full w-full object-contain"
              />
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden flex-1 items-center justify-center gap-0.5 xl:flex">
            {navigation.map((item) => {
              const Icon = item.icon

              if (item.label === 'Explore') {
                const isActive =
                  location.pathname === '/' &&
                  activeSection === 'Explore'

                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={handleExploreClick}
                    aria-current={isActive ? 'location' : undefined}
                    className={getNavigationClass(isActive)}
                  >
                    <Icon size={15} strokeWidth={2} />
                    {item.label}
                  </button>
                )
              }

              if (item.label === 'Home') {
                const isActive =
                  location.pathname === '/' &&
                  activeSection === 'Home'

                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={handleHomeClick}
                    aria-current={isActive ? 'page' : undefined}
                    className={getNavigationClass(isActive)}
                  >
                    <Icon size={15} strokeWidth={2} />
                    {item.label}
                  </button>
                )
              }

              if (item.label === 'Creators') {
                const isActive =
                  location.pathname === '/' &&
                  activeSection === 'Creators'

                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={handleCreatorsClick}
                    aria-current={isActive ? 'location' : undefined}
                    className={getNavigationClass(isActive)}
                  >
                    <Icon size={15} strokeWidth={2} />
                    {item.label}
                  </button>
                )
              }

              return (
                <NavLink
                  key={item.label}
                  to={item.href}
                  className={({ isActive }) =>
                    getNavigationClass(isActive)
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
            className="hidden h-10 w-full max-w-[220px] items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 transition-all focus-within:border-[#3F6D8F]/60 focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(8,47,82,0.06)] 2xl:flex"
          >
            <Search size={16} className="shrink-0 text-gray-400" />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search..."
              aria-label="Search forecasts, topics and creators"
              className="h-full min-w-0 flex-1 bg-transparent text-[12px] font-medium text-[#101B30] outline-none placeholder:text-gray-400"
            />

            <button
              type="submit"
              aria-label="Submit search"
              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-gray-400 transition hover:bg-[#052449] hover:text-white"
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
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#64748B] transition hover:bg-[#052449] hover:text-white"
            >
              <Bell size={19} strokeWidth={1.8} />
              <span className="absolute right-[9px] top-[8px] h-2 w-2 rounded-full border-2 border-white bg-[#00A87D]" />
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
                className="flex h-10 items-center gap-2 rounded-full border border-gray-200 px-3 text-[#526174] transition hover:border-[#052449] hover:bg-[#052449] hover:text-white"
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
                <div className="absolute right-0 top-12 z-[60] w-52 overflow-hidden rounded-2xl border border-gray-100 bg-white p-2 shadow-xl">
                  <button
                    type="button"
                    onClick={openSignIn}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-[#34445A] transition hover:bg-[#052449] hover:text-white"
                  >
                    <UserRound size={16} />
                    My profile
                  </button>

                  <button
                    type="button"
                    onClick={openSignIn}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-[#34445A] transition hover:bg-[#052449] hover:text-white"
                  >
                    <LayoutDashboard size={16} />
                    My dashboard
                  </button>

                  <div className="my-1 border-t border-gray-100" />

                  <button
                    type="button"
                    onClick={openSignIn}
                    className="w-full rounded-xl px-3 py-3 text-left text-sm font-bold text-[#052449] transition hover:bg-[#052449] hover:text-white"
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
              className="hidden cursor-pointer rounded-full px-3 py-2.5 text-[12px] font-bold text-[#526174] transition hover:bg-[#052449] hover:text-white lg:block"
            >
              Sign in
            </button>

            {/* GET STARTED */}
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
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#34445A] transition hover:bg-[#052449] hover:text-white xl:hidden"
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
          <div className="absolute left-0 right-0 top-full z-50 border-b border-gray-100 bg-white px-5 pb-6 pt-4 shadow-[0_18px_35px_rgba(2,13,37,0.09)] xl:hidden">
            <div className="mx-auto flex max-w-xl flex-col">
              {/* MOBILE SEARCH */}
              <form
                onSubmit={handleSearch}
                className="mb-5 flex h-11 items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 focus-within:border-[#3F6D8F]"
              >
                <Search size={17} className="text-gray-400" />

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search forecasts, topics, creators..."
                  aria-label="Search"
                  className="w-full bg-transparent text-sm text-[#101B30] outline-none placeholder:text-gray-400"
                />

                <button
                  type="submit"
                  aria-label="Submit search"
                  className="text-[#052449]"
                >
                  <ArrowUpRight size={17} />
                </button>
              </form>

              <div className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[1.8px] text-gray-400">
                Navigation
              </div>

              <div className="flex flex-col gap-1">
                {navigation.map((item) => {
                  const Icon = item.icon

                  if (item.label === 'Explore') {
                    const isActive =
                      location.pathname === '/' &&
                      activeSection === 'Explore'

                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={handleExploreClick}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-bold transition ${
                          isActive
                            ? 'bg-[#052449] text-white'
                            : 'text-[#526174] hover:bg-[#052449] hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon size={18} />
                          {item.label}
                        </span>

                        <ArrowUpRight size={15} />
                      </button>
                    )
                  }

                  if (item.label === 'Home') {
                    const isActive =
                      location.pathname === '/' &&
                      activeSection === 'Home'

                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={handleHomeClick}
                        aria-current={isActive ? 'page' : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-bold transition ${
                          isActive
                            ? 'bg-[#052449] text-white'
                            : 'text-[#526174] hover:bg-[#052449] hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon size={18} />
                          {item.label}
                        </span>

                        <ArrowUpRight size={15} />
                      </button>
                    )
                  }

                  if (item.label === 'Creators') {
                    const isActive =
                      location.pathname === '/' &&
                      activeSection === 'Creators'

                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={handleCreatorsClick}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm font-bold transition ${
                          isActive
                            ? 'bg-[#052449] text-white'
                            : 'text-[#526174] hover:bg-[#052449] hover:text-white'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <Icon size={18} />
                          {item.label}
                        </span>

                        <ArrowUpRight size={15} />
                      </button>
                    )
                  }

                  return (
                    <NavLink
                      key={item.label}
                      to={item.href}
                      onClick={closeMobileMenu}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-bold transition ${
                          isActive
                            ? 'bg-[#052449] text-white'
                            : 'text-[#526174] hover:bg-[#052449] hover:text-white'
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
              <div className="my-4 border-t border-gray-100" />

              <button
                type="button"
                onClick={openSignIn}
                className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-bold text-[#526174] transition hover:bg-[#052449] hover:text-white"
              >
                <Bell size={18} />
                Notifications
              </button>

              <button
                type="button"
                onClick={openSignIn}
                className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-bold text-[#526174] transition hover:bg-[#052449] hover:text-white"
              >
                <UserRound size={18} />
                My profile
              </button>

              {/* MOBILE AUTHENTICATION */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={openSignIn}
                  className="h-11 rounded-full border border-gray-200 text-sm font-bold text-[#052449] transition hover:bg-[#052449] hover:text-white"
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
