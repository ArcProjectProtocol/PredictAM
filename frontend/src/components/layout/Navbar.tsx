
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowUpRight,
  Search,
} from 'lucide-react'

import SignInModal from '../auth/SignInModal'

function Navbar() {
  const [search, setSearch] = useState('')
  const [isSignInOpen, setIsSignInOpen] = useState(false)

  const navigate = useNavigate()

  const openSignIn = () => {
    setIsSignInOpen(true)
  }

  const closeSignIn = () => {
    setIsSignInOpen(false)
  }

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const query = search.trim()

    if (!query) {
      navigate('/explore')
      return
    }

    navigate(`/explore?search=${encodeURIComponent(query)}`)
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[#E5E2D9] bg-[#F5F3ED]/95 backdrop-blur-xl">
        <nav className="mx-auto flex h-[76px] max-w-[1440px] items-center gap-4 px-5 sm:px-8 lg:px-14">

          {/* Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center gap-2.5"
            aria-label="PredictAM home"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#00D6A0]">
              <span className="text-lg font-black text-[#080D0B]">
                P
              </span>
            </div>

            <span className="text-[21px] font-bold tracking-[-1px] text-[#202923]">
              Predict<span className="text-[#00A87D]">AM</span>
            </span>
          </Link>

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="mx-auto hidden md:flex h-11 w-full max-w-[480px] items-center gap-3 rounded-full border border-[#E5E2D9] bg-white px-4 transition-all duration-200 focus-within:border-[#00A87D]/50 focus-within:shadow-[0_0_0_3px_rgba(0,168,125,0.07)]"
          >
            <Search
              size={18}
              className="shrink-0 text-[#89928B]"
            />

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search forecasts..."
              aria-label="Search forecasts"
              className="h-full w-full bg-transparent text-[13px] font-medium text-[#202923] outline-none placeholder:text-[#9AA39D]"
            />

            <button
              type="submit"
              aria-label="Submit search"
              className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#89928B] transition-colors hover:bg-[#F5F3ED] hover:text-[#00A87D]"
            >
              <ArrowUpRight size={16} />
            </button>
          </form>

          {/* Authentication */}
          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={openSignIn}
              className="cursor-pointer rounded-full px-3 py-2.5 text-[13px] font-semibold text-[#48544D] transition-colors hover:bg-white hover:text-[#00A87D] sm:px-4"
            >
              Sign in
            </button>

            <button
              type="button"
              onClick={openSignIn}
              className="flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[#00D6A0] px-4 text-[12px] font-bold text-[#080D0B] transition-all duration-200 hover:bg-[#36E9B9] hover:shadow-[0_4px_15px_rgba(0,168,125,0.15)] sm:px-5 sm:text-[13px]"
            >
              Sign up
              <ArrowUpRight size={15} />
            </button>
          </div>

        </nav>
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
