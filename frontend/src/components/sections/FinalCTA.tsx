
import { motion } from 'motion/react'
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

function FinalCTA() {
  return (
    <section className="px-5 pb-20 pt-8 sm:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[var(--accent-border)] bg-[var(--accent-bg)] px-6 py-14 text-center sm:px-12 sm:py-16"
      >
        {/* Decorative elements */}
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border border-[var(--accent-border)] opacity-40" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border border-[var(--accent-border)] opacity-30" />

        <div className="relative mx-auto max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--bg)]/50 px-3 py-1.5 text-xs font-medium text-[var(--accent)]">
            <Sparkles size={13} />
            Your insight matters
          </div>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-[var(--text-h)] sm:text-4xl">
            The future is uncertain.
            <span className="block">Your reputation doesn't have to be.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[var(--text)] sm:text-base">
            Discover meaningful questions, share your perspective, and build
            a track record around the things you get right.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/explore"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 text-sm font-semibold text-[#080D0B] transition hover:brightness-110"
            >
              Explore forecasts
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/#how-it-works"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg)]/50 px-6 text-sm font-medium text-[var(--text-h)] transition hover:border-[var(--accent-border)]"
            >
              See how it works
            </Link>
          </div>

          <div className="mt-7 flex items-center justify-center gap-2 text-xs text-[var(--text)]">
            <ShieldCheck size={15} className="text-[var(--accent)]" />
            Built around transparency and verifiable reputation
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default FinalCTA
