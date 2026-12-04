
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react'

const navLinks = [
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Explore', href: '#explore' },
  { label: 'For creators', href: '#for-creators' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
   <header className="sticky top-0 z-50 w-full border-b border-white/[0.07] bg-[#080D0B]/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5"
          onClick={closeMenu}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00D6A0]">
            <span className="text-lg font-black text-[#080D0B]">P</span>
          </div>

          <span className="text-[21px] font-bold tracking-[-1px] text-white">
            Predict<span className="text-[#00D6A0]">AM</span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] font-medium text-[#A5B5AE] transition-colors duration-200 hover:text-[#00D6A0]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-6 md:flex">
          <button className="text-[13px] font-semibold text-[#A5B5AE] transition-colors hover:text-white hover:bg-white/5 hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] cursor-pointer rounded-full px-5 py-2.5 text-center text-sm font-medium transition-colors hover:bg-white/5 hover:text-white">
            Sign in
          </button>

          <a
            href="#explore"
            className="group flex h-10 items-center gap-2 rounded-full bg-[#00D6A0] px-5 text-[13px] font-bold text-[#080D0B] transition-all duration-300 hover:bg-[#36E9B9] hover:shadow-[0_0_25px_rgba(0,214,160,0.2)]"
          >
            Explore forecasts
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-white md:hidden"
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
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className="flex items-center justify-between rounded-xl px-3 py-3.5 text-sm font-medium text-[#A5B5AE] transition-colors hover:bg-white/[0.04] hover:text-[#00D6A0]"
                >
                  {link.label}
                  <ChevronDown size={15} className="-rotate-90" />
                </a>
              ))}

              <div className="mt-3 flex flex-col gap-3 border-t border-white/[0.07] pt-4">
                <button
                  onClick={closeMenu}
                  className="py-2 text-left text-sm font-semibold text-[#A5B5AE]"
                >
                  Sign in
                </button>

                <a
                  href="#explore"
                  onClick={closeMenu}
                  className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#00D6A0] text-sm font-bold text-[#080D0B]"
                >
                  Explore forecasts
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
