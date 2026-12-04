
import { useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  TrendingUp,
  Clock3,
  ShieldCheck,
  Blocks,
  Fingerprint,
  CheckCircle2,
  Image as ImageIcon,
} from 'lucide-react'

const forecasts = [
  { label: 'Yes', percentage: 68, color: '#00D6A0' },
  { label: 'No', percentage: 32, color: '#64756D' },
]

function Hero() {
  const [selectedForecast, setSelectedForecast] = useState<'Yes' | 'No' | null>(null)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  return (
    <section className="relative isolate overflow-hidden px-5 pb-14 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:px-14 lg:pt-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-[#00D6A0]/[0.06] blur-[140px]" />
        <div className="absolute right-[-150px] top-[300px] h-[350px] w-[350px] rounded-full bg-[#00D6A0]/[0.04] blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.018)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.018)_1px,transparent_1px)] bg-[size:70px_70px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">

        {/* Hero content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="relative z-10"
        >
          <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-4 py-2">
            <Blocks size={14} className="text-[var(--accent)]" />
            <span className="text-[11px] font-semibold uppercase tracking-[1.5px] text-[var(--text)]">
              Building on Arc
            </span>
            <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
            <span className="text-[11px] text-[var(--text)]">
              Forecasting infrastructure
            </span>
          </div>

          <h1 className="max-w-[720px] text-5xl font-semibold leading-[1.08] tracking-[-2.5px] text-[var(--text-h)] sm:text-6xl lg:text-[76px] lg:tracking-[-4px]">
            Forecast the future.
            <br />
            <span className="relative inline-block">
              Build a reputation
              <span className="absolute -bottom-1 left-0 h-[5px] w-full rounded-full bg-[var(--accent)]/70" />
            </span>
            <br />
            that lasts.
          </h1>

          <p className="mt-7 max-w-[550px] text-base leading-8 text-[var(--text)] sm:text-lg">
            PredictAM is a creator-driven forecasting and reputation protocol
            built on Arc. Create meaningful questions, make thoughtful
            forecasts, and build a verifiable track record of insight.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#explore"
              className="group inline-flex h-[54px] items-center justify-center gap-3 rounded-full bg-[var(--accent)] px-7 text-sm font-bold text-[var(--bg)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(0,214,160,0.18)]"
            >
              Explore the protocol
              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href="#how-it-works"
              className="inline-flex h-[54px] items-center justify-center gap-3 rounded-full border border-[var(--border)] px-7 text-sm font-semibold text-[var(--text-h)] transition-all duration-300 hover:border-[var(--accent-border)] hover:bg-[var(--accent-bg)]"
            >
              How it works
              <ArrowRight size={16} />
            </a>
          </div>

          {/* Protocol features */}
          <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-[var(--border)] pt-7">
            <div className="flex items-center gap-2">
              <Blocks size={17} className="text-[var(--accent)]" />
              <span className="text-xs font-medium text-[var(--text)]">
                Built on Arc
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Fingerprint size={17} className="text-[var(--accent)]" />
              <span className="text-xs font-medium text-[var(--text)]">
                Verifiable records
              </span>
            </div>

            <div className="flex items-center gap-2">
              <TrendingUp size={17} className="text-[var(--accent)]" />
              <span className="text-xs font-medium text-[var(--text)]">
                Reputation-driven
              </span>
            </div>
          </div>
        </motion.div>

        {/* Compact interactive forecast preview */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="relative mx-auto w-full max-w-[390px]"
        >
          <div className="absolute -right-5 -top-8 h-32 w-32 rounded-full bg-[var(--accent)]/10 blur-[70px]" />

          {/* Floating reputation card */}
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-5 top-12 z-20 hidden items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-3 shadow-2xl sm:flex"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-bg)]">
              <Sparkles size={18} className="text-[var(--accent)]" />
            </div>
            <div>
              <p className="text-xs font-semibold text-[var(--text-h)]">
                Reputation matters
              </p>
              <p className="mt-0.5 text-[10px] text-[var(--text)]">
                Built through forecast accuracy
              </p>
            </div>
          </motion.div>

          {/* Main interactive card */}
          <div className="relative overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--bg)] p-3 shadow-[0_25px_80px_rgba(0,0,0,0.3)] sm:p-4">

            {/* Card top */}
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-bg)]">
                  <TrendingUp size={16} className="text-[var(--accent)]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[var(--text-h)]">
                    Forecast overview
                  </p>
                  <p className="text-[10px] text-[var(--text)]">
                    PredictAM protocol preview
                  </p>
                </div>
              </div>

              <span className="flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-2.5 py-1 text-[9px] font-semibold text-[var(--text)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                Demo
              </span>
            </div>

            {/* Forecast image */}
            <div className="relative mt-3 h-[90px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--social-bg)]">
              {!imageError && (
                <img
                  src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=85"
                  alt="Abstract artificial intelligence technology"
                  loading="lazy"
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    imageLoaded ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                  }`}
                />
              )}

              {!imageLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <ImageIcon size={22} className="text-[var(--accent)]" />
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

              <div className="absolute bottom-2.5 left-3 flex items-center gap-2">
                <span className="rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                  AI & Technology
                </span>
                <span className="text-[9px] text-white/80">
                  Featured topic
                </span>
              </div>
            </div>

            {/* Question */}
            <div className="py-3">
              <div className="mb-2 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                <span className="text-[9px] font-semibold uppercase tracking-[1.5px] text-[var(--text)]">
                  Featured forecast
                </span>
              </div>

              <h2 className="text-[18px] font-semibold leading-[1.3] tracking-[-0.5px] text-[var(--text-h)] sm:text-[19px]">
                Will AI agents become mainstream in everyday business by 2027?
              </h2>

              <p className="mt-2 text-[10px] leading-5 text-[var(--text)]">
                What do you think? Select an answer to try the forecasting experience.
              </p>
            </div>

            {/* Interactive Yes / No */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedForecast('Yes')}
                aria-pressed={selectedForecast === 'Yes'}
                className={`flex h-10 items-center justify-center gap-2 rounded-xl border text-xs font-bold transition-all duration-200 ${
                  selectedForecast === 'Yes'
                    ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--text-h)] shadow-[0_0_20px_rgba(0,214,160,0.12)]'
                    : 'border-[var(--border)] bg-[var(--social-bg)] text-[var(--text)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-bg)]'
                }`}
              >
                <CheckCircle2 size={15} className={selectedForecast === 'Yes' ? 'text-[var(--accent)]' : ''} />
                Yes
              </button>

              <button
                type="button"
                onClick={() => setSelectedForecast('No')}
                aria-pressed={selectedForecast === 'No'}
                className={`flex h-10 items-center justify-center gap-2 rounded-xl border text-xs font-bold transition-all duration-200 ${
                  selectedForecast === 'No'
                    ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--text-h)] shadow-[0_0_20px_rgba(0,214,160,0.12)]'
                    : 'border-[var(--border)] bg-[var(--social-bg)] text-[var(--text)] hover:border-[var(--accent-border)] hover:bg-[var(--accent-bg)]'
                }`}
              >
                <ArrowDownRight size={15} className={selectedForecast === 'No' ? 'text-[var(--accent)]' : ''} />
                No
              </button>
            </div>

            {/* Selection feedback */}
            <motion.div
              initial={false}
              animate={{
                opacity: selectedForecast ? 1 : 0,
                height: selectedForecast ? 'auto' : 0,
                marginTop: selectedForecast ? 10 : 0,
              }}
              className="overflow-hidden"
            >
              {selectedForecast && (
                <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3 py-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="shrink-0 text-[var(--accent)]" />
                    <p className="text-[10px] font-semibold text-[var(--text-h)]">
                      You selected {selectedForecast}!
                    </p>
                  </div>
                  <p className="mt-1 pl-[21px] text-[9px] text-[var(--text)]">
                    This is a demo selection. No forecast has been submitted.
                  </p>
                </div>
              )}
            </motion.div>

            {/* Community consensus */}
            <div className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--social-bg)] p-3">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[10px] font-semibold text-[var(--text-h)]">
                  Community consensus
                </p>
                <span className="text-[9px] text-[var(--text)]">
                  Illustrative data
                </span>
              </div>

              <div className="mb-2 flex items-center justify-between">
                {forecasts.map((forecast) => (
                  <div key={forecast.label}>
                    <p className="text-[9px] text-[var(--text)]">
                      {forecast.label}
                    </p>
                    <p className="mt-0.5 text-lg font-bold tracking-tight text-[var(--text-h)]">
                      {forecast.percentage}%
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex h-2 w-full overflow-hidden rounded-full bg-[var(--border)]">
                {forecasts.map((forecast) => (
                  <div
                    key={forecast.label}
                    style={{
                      width: `${forecast.percentage}%`,
                      backgroundColor: forecast.color,
                    }}
                    className="h-full transition-all duration-700"
                  />
                ))}
              </div>

              <div className="mt-2 flex items-center justify-between text-[9px] text-[var(--text)]">
                <span>Yes forecasts</span>
                <span>No forecasts</span>
              </div>
            </div>

            {/* Record preview */}
            <div className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--social-bg)] p-2.5">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-bg)]">
                  <Fingerprint size={15} className="text-[var(--accent)]" />
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-[var(--text-h)]">
                    Verifiable record
                  </p>
                  <p className="mt-0.5 text-[9px] text-[var(--text)]">
                    Evidence-backed resolution
                  </p>
                </div>
              </div>

              <CheckCircle2 size={16} className="shrink-0 text-[var(--accent)]" />
            </div>

            {/* Card footer */}
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {['A', 'M', 'J', 'K'].map((initial) => (
                    <div
                      key={initial}
                      className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--bg)] bg-[var(--code-bg)] text-[8px] font-bold text-[var(--text-h)]"
                    >
                      {initial}
                    </div>
                  ))}
                </div>
                <span className="text-[9px] text-[var(--text)]">
                  Forecaster community
                </span>
              </div>

              <div className="flex items-center gap-1 text-[9px] text-[var(--text)]">
                <Clock3 size={11} />
                Future event
              </div>
            </div>
          </div>

          {/* Floating Arc record card */}
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -bottom-5 -right-3 z-20 hidden items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-2.5 shadow-2xl sm:flex"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-bg)]">
              <ShieldCheck size={16} className="text-[var(--accent)]" />
            </div>
            <div>
              <p className="text-[10px] font-semibold text-[var(--text-h)]">
                Transparent by design
              </p>
              <p className="mt-0.5 text-[9px] text-[var(--text)]">
                Reputation you can verify
              </p>
            </div>
            <ArrowDownRight size={13} className="text-[var(--accent)]" />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom indicator */}
      <div className="mx-auto mt-16 flex max-w-[1440px] items-center justify-center gap-3">
        <div className="h-px w-10 bg-[var(--border)]" />
        <span className="text-[10px] font-semibold uppercase tracking-[2px] text-[var(--text)]">
          A new layer of reputation on Arc
        </span>
        <div className="h-px w-10 bg-[var(--border)]" />
      </div>
    </section>
  )
}

export default Hero
