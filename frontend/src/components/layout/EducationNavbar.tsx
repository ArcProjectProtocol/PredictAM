
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'

import logo from '../../assets/logo3.png'

const links = [
  { label: 'Home', to: '/' },
  { label: 'How it works', to: '/how-it-works' },
  { label: 'Guides', to: '/guides' },
]

function EducationNavbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const closeMenu = () => setMobileMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[#E5E2DC] bg-[#F8F7F2]/95 backdrop-blur-xl">
      <nav className="relative mx-auto flex h-[76px] items-center justify-between px-4 sm:h-[82px] sm:px-8 lg:px-12">
        {/* LOGO - LEFT */}
        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center"
          aria-label="PredictAM homepage"
        >
          <img
            src={logo}
            alt="PredictAM"
            draggable={false}
            className="h-11 w-auto object-contain sm:h-14"
          />
        </Link>

        {/* CENTRE NAVIGATION */}
        <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap text-[15px] font-semibold transition-colors lg:text-[16px] ${
                  isActive
                    ? 'text-[#171717]'
                    : 'text-[#77736D] hover:text-[#171717]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* RIGHT ACTIONS */}
        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          {/* APP BUTTON - DESKTOP AND MOBILE */}
          <Link
            to="/app"
            onClick={closeMenu}
            className="flex h-10 items-center gap-1.5 rounded-full bg-[linear-gradient(110deg,#020D25_0%,#052449_45%,#082F52_75%,#3F6D8F_100%)] px-4 text-xs font-bold text-white transition hover:-translate-y-0.5 hover:brightness-110 sm:h-12 sm:gap-2 sm:px-7 sm:text-[15px]"
          >
            App
            <ArrowUpRight size={16} className="sm:size-[18px]" />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((previous) => !previous)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="flex size-10 items-center justify-center rounded-full border border-[#E5E2DC] text-[#171717] transition hover:bg-white sm:size-11 md:hidden"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* MOBILE NAVIGATION - LINKS ONLY */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E5E2DC] bg-[#F8F7F2] px-5 py-5 md:hidden">
          <div className="mx-auto flex max-w-xl flex-col gap-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-4 text-[15px] font-semibold transition ${
                    isActive
                      ? 'bg-[#EAE8E2] text-[#171717]'
                      : 'text-[#77736D] hover:bg-white hover:text-[#171717]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

export default EducationNavbar
