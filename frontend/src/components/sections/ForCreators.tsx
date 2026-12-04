
import { motion } from 'motion/react'
import {
  PlusCircle,
  Users,
  Target,
  ShieldCheck,
  FileCheck2,
  ArrowRight,
  ArrowUpRight,
  Lightbulb,
  MessageSquareText,
} from 'lucide-react'

const creatorBenefits = [
  {
    icon: Lightbulb,
    title: 'Turn ideas into questions',
    description:
      'Transform important ideas, trends, and uncertainties into clear questions people can forecast.',
  },
  {
    icon: Users,
    title: 'Gather different perspectives',
    description:
      'Bring together forecasters with different experiences, knowledge, and points of view.',
  },
  {
    icon: ShieldCheck,
    title: 'Build creator credibility',
    description:
      'Develop a transparent history of your questions, resolutions, and forecasting activity.',
  },
]

function ForCreators() {
  return (
    <section
      id="for-creators"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:px-14"
    >
      <div className="pointer-events-none absolute -left-40 top-20 h-[350px] w-[350px] rounded-full bg-[var(--accent)]/[0.04] blur-[130px]" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Creator preview */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto w-full max-w-[490px] lg:order-1"
          >
            <div className="absolute -inset-5 rounded-[32px] bg-[var(--accent)]/[0.045] blur-2xl" />

            <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--social-bg)] p-5 shadow-[var(--shadow)] sm:p-7">
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[1.5px] text-[var(--text)]">
                    Creator workspace
                  </p>

                  <h3 className="mt-1 text-lg font-semibold text-[var(--text-h)]">
                    Create a forecast
                  </h3>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)]">
                  <PlusCircle size={20} className="text-[var(--accent)]" />
                </div>
              </div>

              {/* Question */}
              <div className="mt-7">
                <label className="text-[10px] font-semibold text-[var(--text)]">
                  Forecast question
                </label>

                <div className="mt-2 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
                  <p className="text-sm font-medium leading-6 text-[var(--text-h)]">
                    Will AI agents become mainstream in everyday business by 2027?
                  </p>
                </div>
              </div>

              {/* Category and deadline */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-semibold text-[var(--text)]">
                    Category
                  </label>

                  <div className="mt-2 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] px-3 py-3">
                    <Target size={13} className="text-[var(--accent)]" />
                    <span className="text-[10px] text-[var(--text-h)]">
                      Technology
                    </span>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-[var(--text)]">
                    Resolution date
                  </label>

                  <div className="mt-2 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] px-3 py-3">
                    <FileCheck2 size={13} className="text-[var(--accent)]" />
                    <span className="text-[10px] text-[var(--text-h)]">
                      Dec 31, 2027
                    </span>
                  </div>
                </div>
              </div>

              {/* Resolution criteria */}
              <div className="mt-4">
                <label className="text-[10px] font-semibold text-[var(--text)]">
                  Resolution criteria
                </label>

                <div className="mt-2 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
                  <p className="text-[10px] leading-6 text-[var(--text)]">
                    Define what evidence will determine the final outcome.
                    Keep the criteria clear, specific, and verifiable.
                  </p>
                </div>
              </div>

              {/* Submit preview */}
              <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] p-3">
                <div className="flex items-center gap-2">
                  <MessageSquareText
                    size={16}
                    className="text-[var(--accent)]"
                  />

                  <span className="text-[10px] font-medium text-[var(--text)]">
                    Clear questions invite better forecasts
                  </span>
                </div>

                <ArrowUpRight
                  size={15}
                  className="shrink-0 text-[var(--accent)]"
                />
              </div>

              <p className="mt-4 text-center text-[9px] text-[var(--text)]">
                Illustrative creator interface preview
              </p>
            </div>
          </motion.div>

          {/* Creator content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:order-2"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[var(--text)]">
              <PlusCircle size={13} className="text-[var(--accent)]" />
              For creators
            </span>

            <h2 className="mt-6 max-w-[600px] text-3xl font-semibold leading-tight tracking-[-1.5px] text-[var(--text-h)] sm:text-4xl lg:text-5xl">
              Turn your questions into
              <span className="text-[var(--accent)]">
                {' '}shared discoveries.
              </span>
            </h2>

            <p className="mt-5 max-w-[520px] text-sm leading-7 text-[var(--text)] sm:text-base">
              Have a question about what comes next? Publish it on PredictAM,
              invite different perspectives, and create a transparent
              process for discovering the outcome.
            </p>

            <div className="mt-9 space-y-6">
              {creatorBenefits.map((benefit, index) => {
                const Icon = benefit.icon

                return (
                  <motion.div
                    key={benefit.title}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.1,
                    }}
                    className="flex gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)]">
                      <Icon size={19} className="text-[var(--accent)]" />
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-[var(--text-h)]">
                        {benefit.title}
                      </h3>

                      <p className="mt-1 max-w-[420px] text-xs leading-6 text-[var(--text)] sm:text-sm">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <a
              href="#explore"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-xs font-bold text-[#080D0B] transition-all duration-200 hover:gap-3 hover:shadow-[0_0_25px_rgba(0,214,160,0.18)]"
            >
              Explore the platform
              <ArrowRight size={15} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default ForCreators
