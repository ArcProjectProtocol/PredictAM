
import { motion } from 'motion/react'
import {
  ArrowUpRight,
  CircleHelp,
  ChartNoAxesCombined,
  Fingerprint,
  ArrowRight,
} from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Create a question',
    description:
      'Turn an important uncertainty into a clear, verifiable question about a future event.',
    detail: 'Set the question and resolution criteria.',
    icon: CircleHelp,
  },
  {
    number: '02',
    title: 'Make a forecast',
    description:
      'Share your perspective, choose an outcome, and explain the reasoning behind your forecast.',
    detail: 'Choose an outcome and provide evidence.',
    icon: ChartNoAxesCombined,
  },
  {
    number: '03',
    title: 'Build your reputation',
    description:
      'As forecasts are resolved, your track record becomes a reflection of your accuracy and reliability.',
    detail: 'Build a record of demonstrated insight.',
    icon: Fingerprint,
  },
]

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:px-14"
    >
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[350px] w-[650px] -translate-x-1/2 rounded-full bg-[var(--accent)]/[0.035] blur-[130px]" />

      <div className="mx-auto max-w-[1440px]">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-[650px] text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[var(--text)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            How PredictAM works
          </span>

          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-1.5px] text-[var(--text-h)] sm:text-4xl lg:text-5xl">
            From questions to
            <span className="text-[var(--accent)]"> reputation.</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[var(--text)] sm:text-base">
            A simple process that turns thoughtful forecasts into a
            transparent record of insight and reliability.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon

            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--social-bg)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--accent-border)] sm:p-7"
              >
                {/* Number and icon */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-[2px] text-[var(--accent)]">
                    {step.number}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] transition-transform duration-300 group-hover:scale-110">
                    <Icon size={20} className="text-[var(--accent)]" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="mt-9 text-xl font-semibold tracking-tight text-[var(--text-h)]">
                  {step.title}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-6 text-[var(--text)]">
                  {step.description}
                </p>

                {/* Detail */}
                <div className="mt-7 flex items-center gap-2 border-t border-[var(--border)] pt-5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent-bg)]">
                    <ArrowUpRight size={12} className="text-[var(--accent)]" />
                  </span>

                  <span className="text-[11px] font-medium text-[var(--text)]">
                    {step.detail}
                  </span>
                </div>

                <div className="pointer-events-none absolute -bottom-16 -right-16 h-36 w-36 rounded-full bg-[var(--accent)]/[0.035] blur-3xl transition-all duration-500 group-hover:bg-[var(--accent)]/[0.09]" />
              </motion.div>
            )
          })}
        </div>

        {/* Bottom message */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 text-center sm:flex-row"
        >
          <p className="text-xs text-[var(--text)]">
            Better forecasts. Stronger reputations. More informed communities.
          </p>

          <a
            href="#explore"
            className="group inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent)] transition-colors hover:opacity-80"
          >
            Explore forecasts
            <ArrowRight
              size={14}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorks
