
import { motion } from 'motion/react'
import {
  Award,
  Fingerprint,
  ShieldCheck,
  TrendingUp,
  CheckCircle2,
  BarChart3,
  ArrowUpRight,
} from 'lucide-react'

const reputationFeatures = [
  {
    icon: BarChart3,
    title: 'Accuracy over time',
    description:
      'Build a track record through resolved forecasts and see how your predictions perform over time.',
  },
  {
    icon: Fingerprint,
    title: 'A record that matters',
    description:
      'Create a consistent forecasting history that helps others understand your experience and reliability.',
  },
  {
    icon: ShieldCheck,
    title: 'Evidence-backed outcomes',
    description:
      'Support forecast resolutions with transparent evidence and clear outcome records.',
  },
]

function Reputation() {
  return (
    <section
      id="reputation"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:px-14"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-[350px] w-[350px] rounded-full bg-[var(--accent)]/[0.04] blur-[130px]" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[var(--text)]">
              <Award size={13} className="text-[var(--accent)]" />
              Reputation matters
            </span>

            <h2 className="mt-6 max-w-[600px] text-3xl font-semibold leading-tight tracking-[-1.5px] text-[var(--text-h)] sm:text-4xl lg:text-5xl">
              Don't just make predictions.
              <span className="text-[var(--accent)]">
                {' '}Build a reputation.
              </span>
            </h2>

            <p className="mt-5 max-w-[520px] text-sm leading-7 text-[var(--text)] sm:text-base">
              Every forecast is an opportunity to demonstrate your insight.
              PredictAM helps turn your forecasting history into a track
              record others can evaluate.
            </p>

            <div className="mt-9 space-y-6">
              {reputationFeatures.map((feature, index) => {
                const Icon = feature.icon

                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.1,
                    }}
                    className="flex gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)]">
                      <Icon
                        size={19}
                        className="text-[var(--accent)]"
                      />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-[var(--text-h)]">
                        {feature.title}
                      </h3>

                      <p className="mt-1 max-w-[420px] text-xs leading-6 text-[var(--text)] sm:text-sm">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          {/* Reputation preview */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[490px]"
          >
            <div className="absolute -inset-5 rounded-[32px] bg-[var(--accent)]/[0.045] blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--social-bg)] p-5 shadow-[var(--shadow)] sm:p-7">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[var(--text)]">
                    Forecaster profile
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-[var(--text-h)]">
                    Reputation overview
                  </h3>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)]">
                  <Fingerprint
                    size={20}
                    className="text-[var(--accent)]"
                  />
                </div>
              </div>

              {/* Profile */}
              <div className="mt-7 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] text-base font-bold text-[var(--accent)]">
                  FO
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-[var(--text-h)]">
                    Future Observer
                  </h4>
                  <p className="mt-0.5 text-[10px] text-[var(--text)]">
                    Sample forecaster profile
                  </p>
                </div>

                <div className="ml-auto flex items-center gap-1 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-2.5 py-1">
                  <ShieldCheck
                    size={12}
                    className="text-[var(--accent)]"
                  />
                  <span className="text-[9px] font-semibold text-[var(--text)]">
                    Profile
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
                  <div className="flex items-center gap-2 text-[var(--text)]">
                    <TrendingUp size={14} className="text-[var(--accent)]" />
                    <span className="text-[10px]">Forecasts made</span>
                  </div>

                  <p className="mt-3 text-2xl font-semibold text-[var(--text-h)]">
                    128
                  </p>
                </div>

                <div className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
                  <div className="flex items-center gap-2 text-[var(--text)]">
                    <CheckCircle2 size={14} className="text-[var(--accent)]" />
                    <span className="text-[10px]">Resolved forecasts</span>
                  </div>

                  <p className="mt-3 text-2xl font-semibold text-[var(--text-h)]">
                    96
                  </p>
                </div>
              </div>

              {/* Accuracy preview */}
              <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-[var(--text)]">
                      Illustrative accuracy
                    </p>
                    <p className="mt-1 text-2xl font-semibold text-[var(--text-h)]">
                      78%
                    </p>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-bg)]">
                    <TrendingUp
                      size={18}
                      className="text-[var(--accent)]"
                    />
                  </div>
                </div>

                <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--border)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent)]"
                    style={{ width: '78%' }}
                  />
                </div>

                <p className="mt-2 text-[9px] text-[var(--text)]">
                  Example metric for the landing page preview
                </p>
              </div>

              {/* Activity */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold text-[var(--text-h)]">
                    Recent activity
                  </p>

                  <span className="text-[9px] text-[var(--text)]">
                    Sample data
                  </span>
                </div>

                <div className="mt-3 space-y-3">
                  {[
                    {
                      title: 'Technology forecast resolved',
                      status: 'Correct',
                    },
                    {
                      title: 'Science forecast submitted',
                      status: 'Pending',
                    },
                    {
                      title: 'AI forecast resolved',
                      status: 'Correct',
                    },
                  ].map((activity) => (
                    <div
                      key={activity.title}
                      className="flex items-center justify-between gap-3 border-b border-[var(--border)] pb-3 last:border-0 last:pb-0"
                    >
                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                        <p className="text-[10px] text-[var(--text)]">
                          {activity.title}
                        </p>
                      </div>

                      <span className="shrink-0 text-[9px] font-semibold text-[var(--text)]">
                        {activity.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="mt-6 flex items-center justify-between rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] p-3">
                <div className="flex items-center gap-2">
                  <Award size={16} className="text-[var(--accent)]" />
                  <p className="text-[10px] font-medium text-[var(--text)]">
                    Reputation is built over time
                  </p>
                </div>

                <ArrowUpRight
                  size={15}
                  className="text-[var(--accent)]"
                />
              </div>
            </div>

            <div className="relative mt-3 text-center">
              <p className="text-[9px] text-[var(--text)]">
                Illustrative profile preview — not live user data.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Reputation
