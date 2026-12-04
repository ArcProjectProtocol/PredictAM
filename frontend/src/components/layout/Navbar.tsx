
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  Menu,
  X,
  ChevronDown,
  House,
  Compass,
} from 'lucide-react'

import SignInModal from '../auth/SignInModal'

const navLinks = [
  { label: 'Home', href: '/', icon: House },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Explore', href: '/explore', icon: Compass },
  { label: 'For creators', href: '/#for-creators' },
]

const SECTION_IDS = [
  'how-it-works',
  'explore',
  'for-creators',
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSignInOpen, setIsSignInOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  const location = useLocation()
  const navigate = useNavigate()

  const isHome = location.pathname === '/'
  const isExplore = location.pathname.startsWith('/explore')

  const closeMenu = () => setIsOpen(false)

  const openSignIn = () => {
    closeMenu()
    setIsSignInOpen(true)
  }

  const closeSignIn = () => {
    setIsSignInOpen(false)
  }

  // Scroll to a homepage section.
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId)

    if (!section) return

    const navbarHeight = 76
    const sectionPosition =
      section.getBoundingClientRect().top + window.scrollY

    window.scrollTo({
      top: Math.max(0, sectionPosition - navbarHeight),
      behavior: 'smooth',
    })
  }

  // Handle navigation across routes.
  const handleNavigation = (href: string) => {
    closeMenu()

    if (href === '/') {
      if (!isHome) {
        navigate('/')
        return
      }

      window.history.replaceState(null, '', '/')
      setActiveSection('')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (href === '/explore') {
      navigate('/explore')
      return
    }

    const sectionId = href.split('#')[1]

    if (!sectionId) return

    if (isHome) {
      if (location.hash === `#${sectionId}`) {
        scrollToSection(sectionId)
      } else {
        navigate(`/#${sectionId}`)
      }
    } else {
      navigate(`/#${sectionId}`)
    }
  }

  // Handle navigation to homepage sections.
  useEffect(() => {
    if (!isHome || !location.hash) return

    const sectionId = location.hash.slice(1)

    const timeout = window.setTimeout(() => {
      scrollToSection(sectionId)
    }, 300)

    return () => window.clearTimeout(timeout)
  }, [isHome, location.hash, location.pathname])

  // Track the currently visible homepage section.
  useEffect(() => {
    if (!isHome) {
      setActiveSection(isExplore ? 'explore-page' : '')
      return
    }

    let ticking = false

    const updateActiveSection = () => {
      if (ticking) return

      ticking = true

      window.requestAnimationFrame(() => {
        const activationPoint = 180

        if (window.scrollY < 180) {
          setActiveSection('')
          ticking = false
          return
        }

        const sections = SECTION_IDS
          .map((id) => document.getElementById(id))
          .filter((section): section is HTMLElement => section !== null)

        let currentSection = ''

        for (const section of sections) {
          const rect = section.getBoundingClientRect()

          if (rect.top <= activationPoint) {
            currentSection = section.id
          }
        }

        // If the last section is close to the bottom of the page,
        // activate it even when its top hasn't reached the threshold.
        const isNearPageBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 80

        if (isNearPageBottom) {
          const lastVisibleSection = [...sections]
            .reverse()
            .find((section) => section.getBoundingClientRect().top < window.innerHeight)

          if (lastVisibleSection) {
            currentSection = lastVisibleSection.id
          }
        }

        setActiveSection(currentSection)
        ticking = false
      })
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
  }, [isHome, isExplore, location.pathname])

  // Determine the active navigation item.
  const isActiveLink = (href: string) => {
    if (href === '/') {
      return isHome && !activeSection
    }

    if (href === '/explore') {
      return (
        isExplore ||
        (isHome && activeSection === 'explore')
      )
    }

    if (href === '/#how-it-works') {
      return isHome && activeSection === 'how-it-works'
    }

    if (href === '/#for-creators') {
      return isHome && activeSection === 'for-creators'
    }

    return false
  }

  const currentPage = isExplore && !isHome
    ? 'Explore forecasts'
    : activeSection === 'how-it-works'
      ? 'How it works'
      : activeSection === 'explore'
        ? 'Explore forecasts'
        : activeSection === 'for-creators'
          ? 'For creators'
          : 'Home'

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-white/[0.07] bg-[#080D0B]/90 backdrop-blur-xl">
        <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">

          {/* Logo */}
          <Link
            to="/"
            onClick={(event) => {
              closeMenu()

              if (isHome) {
                event.preventDefault()
                window.history.replaceState(null, '', '/')
                setActiveSection('')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }
            }}
            className="flex shrink-0 items-center gap-2.5"
            aria-label="PredictAM home"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00D6A0]">
              <span className="text-lg font-black text-[#080D0B]">
                P
              </span>
            </div>

            <span className="text-[21px] font-bold tracking-[-1px] text-white">
              Predict<span className="text-[#00D6A0]">AM</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => {
              const active = isActiveLink(link.href)

              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavigation(link.href)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-[12px] font-semibold transition-all duration-200 ${
                    active
                      ? 'bg-[#00D6A0]/10 text-[#00D6A0]'
                      : 'text-[#A5B5AE] hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {link.icon && <link.icon size={14} />}
                  {link.label}

                  {active && (
                    <motion.span
                      layoutId="navbar-active-indicator"
                      className="absolute -bottom-[1px] left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-[#00D6A0]"
                      transition={{ duration: 0.2 }}
                    />
                  )}
                </button>
              )
            })}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-4 md:flex">
            <button
              type="button"
              onClick={openSignIn}
              className="cursor-pointer rounded-full px-4 py-2.5 text-[13px] font-semibold text-[#A5B5AE] transition-colors hover:bg-white/5 hover:text-white"
            >
              Sign in
            </button>

            <Link
              to="/explore"
              className={`group flex h-10 items-center gap-2 rounded-full px-5 text-[13px] font-bold transition-all duration-300 ${
                isExplore
                  ? 'border border-[#00D6A0]/40 bg-[#00D6A0]/10 text-[#00D6A0]'
                  : 'bg-[#00D6A0] text-[#080D0B] hover:bg-[#36E9B9] hover:shadow-[0_0_25px_rgba(0,214,160,0.2)]'
              }`}
            >
              {isExplore ? 'Browsing forecasts' : 'Explore forecasts'}

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsOpen((previous) => !previous)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/10 text-white transition hover:border-[#00D6A0]/40 hover:text-[#00D6A0] md:hidden"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-white/[0.07] bg-[#080D0B] md:hidden"
            >
              <div className="flex flex-col gap-1 px-5 py-5">

                {/* Current page indicator */}
                <div className="mb-3 flex items-center justify-between rounded-xl border border-[#00D6A0]/20 bg-[#00D6A0]/[0.06] px-3 py-3">
                  <div>
                    <p className="text-[9px] font-semibold uppercase tracking-[1.5px] text-[#A5B5AE]">
                      You are viewing
                    </p>

                    <p className="mt-1 text-sm font-bold text-[#00D6A0]">
                      {currentPage}
                    </p>
                  </div>

                  <span className="h-2 w-2 rounded-full bg-[#00D6A0]" />
                </div>

                {/* Mobile links */}
                {navLinks.map((link) => {
                  const active = isActiveLink(link.href)

                  return (
                    <button
                      key={link.label}
                      type="button"
                      onClick={() => handleNavigation(link.href)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex cursor-pointer items-center justify-between rounded-xl px-3 py-3.5 text-left text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#00D6A0]/10 text-[#00D6A0]'
                          : 'text-[#A5B5AE] hover:bg-white/[0.04] hover:text-[#00D6A0]'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        {link.icon && <link.icon size={16} />}
                        {link.label}
                      </span>

                      {active ? (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#00D6A0]" />
                      ) : (
                        <ChevronDown
                          size={15}
                          className="-rotate-90"
                        />
                      )}
                    </button>
                  )
                })}

                {/* Mobile actions */}
                <div className="mt-3 flex flex-col gap-3 border-t border-white/[0.07] pt-4">
                  <button
                    type="button"
                    onClick={openSignIn}
                    className="cursor-pointer py-2 text-left text-sm font-semibold text-[#A5B5AE] transition-colors hover:text-white"
                  >
                    Sign in
                  </button>

                  <Link
                    to="/explore"
                    onClick={closeMenu}
                    className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#00D6A0] text-sm font-bold text-[#080D0B]"
                  >
                    Explore forecasts
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Sign-in modal */}
      <SignInModal
        isOpen={isSignInOpen}
        onClose={closeSignIn}
        onGoogleSignIn={() => {
          console.info('Google authentication will be connected by the backend.')
        }}
        onEmailSignIn={() => {
          console.info('Email authentication will be connected by the backend.')
        }}
        onWalletSignIn={() => {
          console.info('Wallet/social authentication will be connected by the backend.')
        }}
      />
    </>
  )
}

export default Navbar
