
import { motion } from 'motion/react'
import {
  Blocks,
  ShieldCheck,
  Fingerprint,
  FileCheck2,
  ArrowUpRight,
  Link2,
  Network,
  LockKeyhole,
} from 'lucide-react'

const infrastructureFeatures = [
  {
    icon: ShieldCheck,
    title: 'Transparent records',
    description:
      'Design forecast records so their history and outcomes can be independently reviewed.',
  },
  {
    icon: Fingerprint,
    title: 'Verifiable history',
    description:
      'Create a foundation for tracking forecasting activity and reputation over time.',
  },
  {
    icon: FileCheck2,
    title: 'Evidence-backed resolution',
    description:
      'Connect forecast outcomes to supporting evidence and transparent resolution processes.',
  },
]

function BuiltOnArc() {
  return (
    <section
      id="built-on-arc"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:px-14"
    >
      <div className="pointer-events-none absolute right-[-120px] top-10 h-[400px] w-[400px] rounded-full bg-[var(--accent)]/[0.045] blur-[140px]" />

      <div className="relative mx-auto max-w-[1440px]">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-[700px] text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[var(--text)]">
            <Blocks size={13} className="text-[var(--accent)]" />
            Built on Arc
          </span>

          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-1.5px] text-[var(--text-h)] sm:text-4xl lg:text-5xl">
            Forecasting deserves
            <span className="text-[var(--accent)]"> a verifiable foundation.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-[560px] text-sm leading-7 text-[var(--text)] sm:text-base">
            PredictAM is designed around transparent records and
            evidence-backed outcomes, with Arc providing the blockchain
            foundation for its onchain infrastructure.
          </p>
        </motion.div>

        {/* Main visual */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="relative mx-auto mt-14 max-w-[900px]"
        >
          <div className="absolute inset-0 rounded-[32px] bg-[var(--accent)]/[0.04] blur-3xl" />

          <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--social-bg)] p-6 sm:p-10">
            {/* Decorative background */}
            <div className="pointer-events-none absolute inset-0 opacity-30">
              <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent-border)]" />
              <div className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent-border)]" />
            </div>

            <div className="relative flex flex-col items-center">
              {/* PredictAM */}
              <div className="flex w-full max-w-[270px] items-center justify-center gap-3 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-bg)] px-5 py-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] text-[#080D0B]">
                  <Fingerprint size={21} />
                </div>

                <div>
                  <p className="text-sm font-bold text-[var(--text-h)]">
                    PredictAM
                  </p>
                  <p className="text-[10px] text-[var(--text)]">
                    Forecasting protocol
                  </p>
                </div>
              </div>

              {/* Connection */}
              <div className="relative flex h-16 items-center justify-center">
                <div className="h-full w-px border-l border-dashed border-[var(--accent)]/60" />
                <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5">
                  <Link2 size={11} className="text-[var(--accent)]" />
                  <span className="text-[9px] text-[var(--text)]">
                    Infrastructure layer
                  </span>
                </div>
              </div>

              {/* Arc */}
              <div className="flex w-full max-w-[340px] items-center justify-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] px-5 py-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)]">
                  <Network size={22} className="text-[var(--accent)]" />
                </div>

                <div>
                  <p className="text-base font-bold text-[var(--text-h)]">
                    Arc
                  </p>
                  <p className="text-[10px] text-[var(--text)]">
                    Blockchain infrastructure
                  </p>
                </div>

                <ArrowUpRight
                  size={17}
                  className="ml-auto text-[var(--accent)]"
                />
              </div>

              <p className="mt-5 text-center text-[9px] text-[var(--text)]">
                Conceptual architecture illustration
              </p>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {infrastructureFeatures.map((feature, index) => {
            const Icon = feature.icon

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.1,
                }}
                className="rounded-2xl border border-[var(--border)] bg-[var(--social-bg)] p-5 transition-colors duration-300 hover:border-[var(--accent-border)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)]">
                  <Icon size={18} className="text-[var(--accent)]" />
                </div>

                <h3 className="mt-4 text-sm font-semibold text-[var(--text-h)]">
                  {feature.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-[var(--text)]">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center sm:flex-row">
          <div className="flex items-center gap-2">
            <LockKeyhole size={13} className="text-[var(--accent)]" />
            <span className="text-[10px] text-[var(--text)]">
              Designed for transparent and verifiable forecasting
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BuiltOnArc
