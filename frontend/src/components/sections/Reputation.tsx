
import { motion } from 'motion/react'
import {
  Award,
  Fingerprint,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  ArrowUpRight,
  Target,
  History,
} from 'lucide-react'

const features = [
  {
    icon: Target,
    title: 'Track your accuracy',
    description: 'See how your forecasts perform as outcomes are resolved.',
  },
  {
    icon: History,
    title: 'Build your history',
    description: 'Every forecast contributes to your public track record.',
  },
  {
    icon: ShieldCheck,
    title: 'Earn credibility',
    description: 'Let your consistency and evidence speak for themselves.',
  },
]

const activities = [
  {
    title: 'Technology forecast',
    status: 'Correct',
    correct: true,
  },
  {
    title: 'Science forecast',
    status: 'Pending',
    correct: false,
  },
  {
    title: 'AI forecast',
    status: 'Correct',
    correct: true,
  },
]

function Reputation() {
  return (
    <section
      id="reputation"
      className="relative overflow-hidden px-5 py-16 sm:px-8 sm:py-20 lg:px-14"
    >
      <div className="pointer-events-none absolute -left-40 top-10 h-[350px] w-[350px] rounded-full bg-[var(--accent)]/[0.04] blur-[130px]" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3.5 py-2">
              <Award size={13} className="text-[var(--accent)]" />
              <span className="text-[10px] font-semibold uppercase tracking-[1.4px] text-[var(--text)]">
                Your reputation, earned
              </span>
            </div>

            <h2 className="mt-6 max-w-[540px] text-3xl font-semibold leading-[1.15] tracking-[-1.5px] text-[var(--text-h)] sm:text-4xl lg:text-[46px]">
              Let your track record
              <span className="text-[var(--accent)]"> speak for itself.</span>
            </h2>

            <p className="mt-4 max-w-[440px] text-sm leading-7 text-[var(--text)]">
              Every forecast adds to your history. Build credibility through
              accuracy, consistency, and evidence-backed outcomes.
            </p>

            {/* FEATURES */}
            <div className="mt-9 grid gap-5 sm:grid-cols-3 lg:grid-cols-1">
              {features.map((feature, index) => {
                const Icon = feature.icon

                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.08,
                    }}
                    className="flex items-start gap-3"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)]">
                      <Icon
                        size={18}
                        className="text-[var(--accent)]"
                      />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-[var(--text-h)]">
                        {feature.title}
                      </h3>

                      <p className="mt-1 max-w-[300px] text-xs leading-5 text-[var(--text)]">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* RIGHT: PROFILE PREVIEW */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="relative mx-auto w-full max-w-[460px]"
          >
            <div className="absolute -inset-4 rounded-[32px] bg-[var(--accent)]/[0.05] blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--social-bg)] p-5 shadow-[var(--shadow)] sm:p-6">
              {/* PROFILE HEADER */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[1.4px] text-[var(--text)]">
                    Reputation profile
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-[var(--text-h)]">
                    Forecaster overview
                  </h3>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)]">
                  <Fingerprint
                    size={19}
                    className="text-[var(--accent)]"
                  />
                </div>
              </div>

              {/* USER */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-bg)] text-sm font-bold text-[var(--accent)]">
                  FO
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[var(--text-h)]">
                    Future Observer
                  </h4>
                  <p className="mt-0.5 text-[10px] text-[var(--text)]">
                    Sample forecaster
                  </p>
                </div>

                <div className="ml-auto flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-2.5 py-1.5">
                  <ShieldCheck
                    size={12}
                    className="text-[var(--accent)]"
                  />
                  <span className="text-[9px] font-semibold text-[var(--text)]">
                    Verified record
                  </span>
                </div>
              </div>

              {/* STATS */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
                  <div className="flex items-center gap-2">
                    <TrendingUp
                      size={14}
                      className="text-[var(--accent)]"
                    />
                    <span className="text-[10px] text-[var(--text)]">
                      Forecasts
                    </span>
                  </div>

                  <p className="mt-2 text-2xl font-semibold text-[var(--text-h)]">
                    128
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      size={14}
                      className="text-[var(--accent)]"
                    />
                    <span className="text-[10px] text-[var(--text)]">
                      Resolved
                    </span>
                  </div>

                  <p className="mt-2 text-2xl font-semibold text-[var(--text-h)]">
                    96
                  </p>
                </div>
              </div>

              {/* ACCURACY */}
              <div className="mt-3 rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-[10px] text-[var(--text)]">
                      Illustrative accuracy
                    </p>
                    <p className="mt-1 text-3xl font-semibold tracking-tight text-[var(--text-h)]">
                      78%
                    </p>
                  </div>

                  <div className="mb-1 flex items-center gap-1 rounded-full bg-[var(--accent-bg)] px-2.5 py-1">
                    <TrendingUp
                      size={12}
                      className="text-[var(--accent)]"
                    />
                    <span className="text-[10px] font-semibold text-[var(--accent)]">
                      Accuracy
                    </span>
                  </div>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--border)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)]"
                    style={{ width: '78%' }}
                  />
                </div>
              </div>

              {/* RECENT ACTIVITY */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-semibold text-[var(--text-h)]">
                    Recent forecasts
                  </h4>

                  <span className="text-[9px] text-[var(--text)]">
                    Sample activity
                  </span>
                </div>

                <div className="mt-3 space-y-3">
                  {activities.map((activity) => (
                    <div
                      key={activity.title}
                      className="flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            activity.correct
                              ? 'bg-[var(--accent)]'
                              : 'bg-gray-400'
                          }`}
                        />

                        <span className="text-[11px] text-[var(--text)]">
                          {activity.title}
                        </span>
                      </div>

                      <span
                        className={`text-[10px] font-semibold ${
                          activity.correct
                            ? 'text-[var(--accent)]'
                            : 'text-[var(--text)]'
                        }`}
                      >
                        {activity.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* BOTTOM NOTE */}
              <div className="mt-6 flex items-center justify-between rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] p-3">
                <div className="flex items-center gap-2">
                  <Award
                    size={15}
                    className="text-[var(--accent)]"
                  />
                  <span className="text-[10px] font-medium text-[var(--text)]">
                    Built one forecast at a time
                  </span>
                </div>

                <ArrowUpRight
                  size={15}
                  className="text-[var(--accent)]"
                />
              </div>
            </div>

            <p className="mt-3 text-center text-[9px] text-[var(--text)]">
              Illustrative profile preview — not live user data.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Reputation
