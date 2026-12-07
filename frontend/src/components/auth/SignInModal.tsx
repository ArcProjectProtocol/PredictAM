
import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  X,
  Mail,
  Wallet,
  ShieldCheck,
} from 'lucide-react'

import logo from '../../assets/logo1.png'

interface SignInModalProps {
  isOpen: boolean
  onClose: () => void
  onGoogleSignIn: () => void
  onEmailSignIn: () => void
  onWalletSignIn: () => void
}

const arcButton =
  'bg-[linear-gradient(180deg,#020D25_0%,#052449_48%,#082F52_75%,#3F6D8F_100%)] text-white'

function SignInModal({
  isOpen,
  onClose,
  onGoogleSignIn,
  onEmailSignIn,
  onWalletSignIn,
}: SignInModalProps) {
  // Close modal with Escape and prevent background scrolling.
  useEffect(() => {
    if (!isOpen) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020D25]/65 px-4 py-6 backdrop-blur-[5px]"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{
              duration: 0.25,
              ease: 'easeOut',
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="signin-title"
            className="relative w-full max-w-[440px] overflow-hidden rounded-[28px] border border-[#E7E4DC] bg-[#FFFEFA] px-6 py-9 shadow-[0_25px_100px_rgba(2,13,37,0.22)] sm:px-10 sm:py-11"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sign in modal"
              className="absolute right-6 top-6 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#526174] transition hover:bg-[#F0EEE7] hover:text-[#052449]"
            >
              <X size={20} />
            </button>

            {/* Brand logo */}
            <div className="flex flex-col items-center">
              <div className="flex h-[76px] w-[76px] items-center justify-center overflow-hidden rounded-[20px]">
                <img
                  src={logo}
                  alt="PredictAM logo"
                  className="h-full w-full object-contain"
                />
              </div>

              <h2
                id="signin-title"
                className="mt-5 text-center text-[23px] font-bold tracking-[-0.8px] text-[#020D25] sm:text-[25px]"
              >
                Sign in to PredictAM
              </h2>

              <p className="mt-2 max-w-[290px] text-center text-[12px] leading-5 text-[#687587]">
                Access forecasts, manage your activity and follow
                the outcomes that matter.
              </p>
            </div>

            {/* Authentication options */}
            <div className="mt-8 flex flex-col gap-3">
              {/* Google */}
              <button
                type="button"
                onClick={onGoogleSignIn}
                className="flex h-[50px] cursor-pointer items-center justify-center gap-3 rounded-xl border border-[#E7E4DC] bg-white px-4 text-[13px] font-bold text-[#20252B] transition hover:bg-[#F8FAFC] active:scale-[0.99]"
              >
                <svg
                  viewBox="0 0 48 48"
                  className="h-[19px] w-[19px]"
                  aria-hidden="true"
                >
                  <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                    transform="translate(0 4)"
                  />
                  <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.73 7.18l7.65 5.93c4.47-4.13 7.12-10.2 7.12-17.58Z"
                    transform="translate(0 -1)"
                  />
                  <path
                    fill="#FBBC05"
                    d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z"
                    transform="translate(0 4)"
                  />
                  <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.65-5.93c-2.13 1.43-4.86 2.28-8.26 2.28-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
                    transform="translate(0 -4)"
                  />
                </svg>

                Continue with Google
              </button>

              {/* Email */}
              <button
                type="button"
                onClick={onEmailSignIn}
                className="flex h-[50px] cursor-pointer items-center justify-center gap-3 rounded-xl border border-[#D8D5CC] bg-[#F5F3ED] px-4 text-[13px] font-semibold text-[#052449] transition hover:border-[#3F6D8F]/50 hover:bg-[#F0EEE7] active:scale-[0.99]"
              >
                <Mail size={18} />
                Continue with Email
              </button>

              {/* Wallet / Social */}
              <button
                type="button"
                onClick={onWalletSignIn}
                className={`flex h-[50px] cursor-pointer items-center justify-center gap-3 rounded-xl px-4 text-[13px] font-semibold shadow-[0_4px_12px_rgba(2,13,37,0.12)] transition hover:opacity-90 active:scale-[0.99] ${arcButton}`}
              >
                <Wallet size={18} />
                Connect Wallet / Social
              </button>
            </div>

            {/* Security note */}
            <div className="mt-7 flex items-center justify-center gap-2">
              <ShieldCheck size={14} className="text-[#052449]" />
              <p className="text-[10px] font-medium text-[#687587]">
                Your account and activity are protected
              </p>
            </div>

            {/* Legal */}
            <p className="mx-auto mt-5 max-w-[310px] text-center text-[10px] leading-[18px] text-[#687587]">
              By continuing, you agree to PredictAM's{' '}
              <a
                href="/terms"
                className="font-semibold text-[#052449] underline underline-offset-2 transition hover:text-[#3F6D8F]"
              >
                Terms of Service
              </a>{' '}
              and{' '}
              <a
                href="/privacy"
                className="font-semibold text-[#052449] underline underline-offset-2 transition hover:text-[#3F6D8F]"
              >
                Privacy Policy
              </a>
              .
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default SignInModal
