
import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  X,
  Mail,
  Wallet,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react'

interface SignInModalProps {
  isOpen: boolean
  onClose: () => void
  onGoogleSignIn: () => void
  onEmailSignIn: () => void
  onWalletSignIn: () => void
}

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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-[5px]"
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
            className="relative w-full max-w-[440px] overflow-hidden rounded-[28px] border border-white/[0.07] bg-[#191E26] px-6 py-9 shadow-[0_25px_100px_rgba(0,0,0,0.55)] sm:px-10 sm:py-11"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sign in modal"
              className="absolute right-6 top-6 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#A5B5AE] transition hover:bg-white/[0.06] hover:text-white"
            >
              <X size={20} />
            </button>

            {/* Brand logo */}
            <div className="flex flex-col items-center">
              <div className="flex h-[62px] w-[62px] items-center justify-center rounded-[18px] bg-[#00D6A0] shadow-[0_8px_30px_rgba(0,214,160,0.16)]">
                <span className="text-[35px] font-black tracking-[-3px] text-[#080D0B]">
                  P
                </span>
              </div>

              <p className="mt-3 text-[17px] font-bold tracking-[-0.7px] text-white">
                Predict<span className="text-[#00D6A0]">AM</span>
              </p>

              <h2
                id="signin-title"
                className="mt-5 text-center text-[23px] font-bold tracking-[-0.8px] text-white sm:text-[25px]"
              >
                Sign in to start trading
              </h2>

              <p className="mt-2 max-w-[290px] text-center text-[12px] leading-5 text-[#929D98]">
                Access prediction markets, manage your positions and follow
                the outcomes that matter.
              </p>
            </div>

            {/* Authentication options */}
            <div className="mt-8 flex flex-col gap-3">
              {/* Google */}
              <button
                type="button"
                onClick={onGoogleSignIn}
                className="flex h-[50px] cursor-pointer items-center justify-center gap-3 rounded-xl bg-[#F5F6F7] px-4 text-[13px] font-bold text-[#20252B] transition hover:bg-white active:scale-[0.99]"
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
                className="flex h-[50px] cursor-pointer items-center justify-center gap-3 rounded-xl border border-white/[0.09] bg-white/[0.025] px-4 text-[13px] font-semibold text-white transition hover:border-[#00D6A0]/40 hover:bg-[#00D6A0]/[0.06] active:scale-[0.99]"
              >
                <Mail size={18} />
                Continue with Email
              </button>

              {/* Wallet / Social */}
              <button
                type="button"
                onClick={onWalletSignIn}
                className="flex h-[50px] cursor-pointer items-center justify-center gap-3 rounded-xl border border-white/[0.09] bg-white/[0.025] px-4 text-[13px] font-semibold text-white transition hover:border-[#00D6A0]/40 hover:bg-[#00D6A0]/[0.06] active:scale-[0.99]"
              >
                <Wallet size={18} />
                Connect Wallet / Social
              </button>
            </div>

            {/* Security note */}
            <div className="mt-7 flex items-center justify-center gap-2">
              <ShieldCheck size={14} className="text-[#00D6A0]" />
              <p className="text-[10px] font-medium text-[#929D98]">
                Your account and activity are protected
              </p>
            </div>

            {/* Legal */}
            <p className="mx-auto mt-5 max-w-[310px] text-center text-[10px] leading-[18px] text-[#929D98]">
              By continuing, you agree to PredictAM's{' '}
              <a
                href="/terms"
                className="font-semibold text-[#C2CBC6] underline underline-offset-2 transition hover:text-[#00D6A0]"
              >
                Terms of Service
              </a>{' '}
              and{' '}
              <a
                href="/privacy"
                className="font-semibold text-[#C2CBC6] underline underline-offset-2 transition hover:text-[#00D6A0]"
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
