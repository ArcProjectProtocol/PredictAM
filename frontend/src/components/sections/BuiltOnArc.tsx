
import { motion } from 'motion/react'
import {
  Blocks,
  ShieldCheck,
  Fingerprint,
  FileCheck2,
  ArrowDown,
  LockKeyhole,
  Activity,
} from 'lucide-react'
import ArcLogo from '../../assets/arc.png'

const infrastructureFeatures = [
  {
    icon: ShieldCheck,
    title: 'Transparent records',
    description:
      'Forecast activity and its history are designed to be independently reviewed.',
  },
  {
    icon: Fingerprint,
    title: 'Verifiable reputation',
    description:
      'Build a track record around forecasts, accuracy, and resolved outcomes.',
  },
  {
    icon: FileCheck2,
    title: 'Evidence-backed resolution',
    description:
      'Give every resolved forecast a clear outcome supported by relevant evidence.',
  },
]

function BuiltOnArc() {
  return (
    <section
      id="built-on-arc"
      className="relative overflow-hidden px-5 py-20 sm:px-8 sm:py-24 lg:px-14"
    >
      <div className="pointer-events-none absolute left-[-150px] top-20 h-[400px] w-[400px] rounded-full bg-[#052449]/[0.04] blur-[140px]" />

      <div className="relative mx-auto max-w-[1440px]">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-[720px] text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-secondary)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[var(--text)]">
            <Blocks size={13} className="text-[#052449]" />
            Our infrastructure
          </span>

          <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-1.5px] text-[var(--text-h)] sm:text-4xl lg:text-5xl">
            Built for forecasting.
            <span className="block text-[#052449]">
              Powered by Arc.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[560px] text-sm leading-7 text-[var(--text)] sm:text-base">
            PredictAM brings creators, forecasts, and reputation together.
            Arc provides the blockchain infrastructure supporting our
            onchain foundation.
          </p>
        </motion.div>

        {/* Architecture */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="relative mx-auto mt-14 max-w-[1000px]"
        >
          <div className="relative overflow-hidden rounded-[28px] border border-[var(--border)] bg-white p-6 sm:p-10 lg:p-14">
            {/* Background decoration */}
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#052449]/[0.035] blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#3F6D8F]/[0.06] blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
              {/* PredictAM */}
              <div className="flex flex-col items-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#020D25] shadow-lg shadow-[#020D25]/10">
                  <Fingerprint size={30} className="text-white" />
                </div>

                <p className="mt-5 text-lg font-bold text-[var(--text-h)]">
                  PredictAM
                </p>

                <p className="mt-1 text-xs text-[var(--text)]">
                  Forecasting application
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {['Creators', 'Forecasts', 'Reputation'].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface-secondary)] px-3 py-1.5 text-[10px] font-medium text-[var(--text)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Connection */}
              <div className="flex flex-col items-center justify-center gap-2 lg:flex-row">
                <div className="hidden h-px w-10 border-t border-dashed border-[#052449]/40 lg:block" />

                <div className="flex flex-col items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] px-4 py-3">
                  <ArrowDown
                    size={17}
                    className="text-[#052449] lg:hidden"
                  />
                  <Activity
                    size={17}
                    className="hidden text-[#052449] lg:block"
                  />
                  <span className="whitespace-nowrap text-[9px] font-semibold uppercase tracking-wider text-[var(--text)]">
                    Onchain infrastructure
                  </span>
                </div>

                <div className="hidden h-px w-10 border-t border-dashed border-[#052449]/40 lg:block" />
              </div>

              {/* Arc */}
              <div className="flex flex-col items-center text-center">
                <div className="flex h-28 w-full max-w-[260px] items-center justify-center overflow-hidden rounded-3xl border border-[#052449]/10 bg-white p-5 shadow-sm">
                  <img
                    src={ArcLogo}
                    alt="Arc logo"
                    className="h-full w-full rounded-2xl object-contain"
                  />
                </div>

                <p className="mt-5 text-lg font-bold text-[var(--text-h)]">
                  Arc
                </p>

                <p className="mt-1 text-xs text-[var(--text)]">
                  Blockchain infrastructure
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {['EVM compatible', 'USDC gas', 'Fast finality'].map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#052449]/10 bg-[#052449]/[0.04] px-3 py-1.5 text-[10px] font-medium text-[#052449]"
                      >
                        {item}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>

            <div className="relative mt-10 border-t border-[var(--border)] pt-5 text-center">
              <p className="text-[10px] text-[var(--text)]">
                PredictAM application layer connected to Arc blockchain infrastructure
              </p>
            </div>
          </div>
        </motion.div>

        {/* Infrastructure features */}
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
                className="rounded-2xl border border-[var(--border)] bg-white p-6 transition-colors duration-300 hover:border-[#052449]/25"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#052449]/[0.06]">
                  <Icon size={19} className="text-[#052449]" />
                </div>

                <h3 className="mt-5 text-sm font-semibold text-[var(--text-h)]">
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
        <div className="mt-8 flex items-center justify-center gap-2 text-center">
          <LockKeyhole size={13} className="text-[#052449]" />
          <span className="text-[10px] text-[var(--text)]">
            Designed for transparent and verifiable forecasting
          </span>
        </div>
      </div>
    </section>
  )
}

export default BuiltOnArc
