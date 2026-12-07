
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
  Sparkles,
  Network,
  TrendingUp,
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
    title: 'Bring perspectives together',
    description:
      'Invite people with different experiences and knowledge to contribute their forecasts.',
  },
  {
    icon: ShieldCheck,
    title: 'Build a track record',
    description:
      'Create a transparent history of your questions, resolutions, and forecasting activity.',
  },
]

const creatorSteps = [
  {
    number: '01',
    title: 'Create',
    description:
      'Turn an idea, observation, or uncertainty into a clear forecast question.',
    icon: MessageSquareText,
  },
  {
    number: '02',
    title: 'Connect',
    description:
      'Bring forecasters together to share knowledge and different perspectives.',
    icon: Network,
  },
  {
    number: '03',
    title: 'Establish credibility',
    description:
      'Build a visible track record through thoughtful forecasts and resolutions.',
    icon: TrendingUp,
  },
]

function ForCreators() {
  return (
    <section
      id="for-creators"
      className="relative isolate overflow-hidden px-5 py-20 sm:px-8 sm:py-28 lg:px-14"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -left-48 top-10 -z-10 h-[480px] w-[480px] rounded-full bg-[var(--accent)]/[0.035] blur-[140px]" />
      <div className="pointer-events-none absolute -right-48 bottom-0 -z-10 h-[480px] w-[480px] rounded-full bg-[#052449]/[0.04] blur-[140px]" />

      <div className="mx-auto max-w-[1440px]">
        {/* Main creator introduction */}
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
          {/* Creator workspace visual */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="relative mx-auto w-full max-w-[550px]"
          >
            <div className="absolute -inset-5 rounded-[36px] bg-[var(--accent)]/[0.055] blur-2xl" />

            <div className="relative overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--social-bg)] shadow-[var(--shadow)]">
              {/* Workspace header */}
              <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-5 sm:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)]">
                    <PlusCircle size={19} className="text-[var(--accent)]" />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[var(--text-h)]">
                      Creator studio
                    </p>
                    <p className="mt-0.5 text-[10px] text-[var(--text)]">
                      Create something worth exploring
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-3 py-1.5 text-[9px] font-bold tracking-wider text-[var(--accent)]">
                  NEW FORECAST
                </span>
              </div>

              <div className="p-5 sm:p-7">
                {/* Question */}
                <div className="flex items-center justify-between">
                  <label className="text-[10px] font-bold uppercase tracking-[1.3px] text-[var(--text)]">
                    Forecast question
                  </label>
                  <span className="text-[9px] font-medium text-[var(--text)]">
                    01 / 04
                  </span>
                </div>

                {/* Bitcoin forecast card */}
                <div className="mt-3 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)]">
                  <div className="relative h-[155px] overflow-hidden bg-[#F7931A] sm:h-[175px]">
                    <img
                      src="https://assets.coingecko.com/coins/images/1/large/bitcoin.png"
                      alt="Bitcoin cryptocurrency"
                      className="absolute inset-0 h-full w-full object-cover opacity-35"
                      onError={(event) => {
                        event.currentTarget.style.display = 'none'
                      }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-r from-[#1D1308]/80 via-[#3A210B]/30 to-transparent" />

                    <div className="relative flex h-full flex-col justify-between p-5">
                      <div className="flex items-center gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
                          <span className="text-xl font-extrabold text-[#F7931A]">
                            ₿
                          </span>
                        </div>

                        <div>
                          <p className="text-xs font-bold text-white">
                            Bitcoin
                          </p>
                          <p className="text-[9px] font-medium text-white/75">
                            BTC · Cryptocurrency
                          </p>
                        </div>
                      </div>

                      <div>
                        <span className="rounded-full border border-white/30 bg-black/20 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white">
                          Crypto forecast
                        </span>
                        <p className="mt-2 text-xs font-semibold text-white/80">
                          Bitcoin price outlook
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-2">
                      <Sparkles size={14} className="text-[var(--accent)]" />
                      <span className="text-[9px] font-semibold uppercase tracking-wider text-[var(--text)]">
                        Your next big question
                      </span>
                    </div>

                    <p className="mt-4 text-base font-bold leading-7 text-[var(--text-h)] sm:text-lg">
                      Will Bitcoin reach $150,000 before January 1, 2028?
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
                      <span className="text-[9px] text-[var(--text)]">
                        Clear questions lead to better forecasts
                      </span>
                      <span className="text-[10px] font-semibold text-[var(--accent)]">
                        84 / 140
                      </span>
                    </div>
                  </div>
                </div>

                {/* Forecast details */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
                    <div className="flex items-center gap-2">
                      <Target size={14} className="text-[var(--accent)]" />
                      <span className="text-[9px] font-bold tracking-wider text-[var(--text)]">
                        CATEGORY
                      </span>
                    </div>
                    <p className="mt-3 text-xs font-bold text-[var(--text-h)]">
                      Crypto
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
                    <div className="flex items-center gap-2">
                      <FileCheck2 size={14} className="text-[var(--accent)]" />
                      <span className="text-[9px] font-bold tracking-wider text-[var(--text)]">
                        RESOLUTION
                      </span>
                    </div>
                    <p className="mt-3 text-xs font-bold text-[var(--text-h)]">
                      Dec 31, 2027
                    </p>
                  </div>
                </div>

                {/* Resolution criteria */}
                <div className="mt-5">
                  <label className="text-[10px] font-bold uppercase tracking-[1.3px] text-[var(--text)]">
                    Resolution criteria
                  </label>

                  <div className="mt-3 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
                    <p className="text-[11px] leading-6 text-[var(--text)]">
                      The forecast resolves YES if the BTC/USD price reaches
                      or exceeds $150,000 on a recognized price index before
                      January 1, 2028. Otherwise, it resolves NO.
                    </p>
                  </div>
                </div>

                {/* Invite community */}
                <div className="mt-5 flex items-center gap-3 rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] p-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--social-bg)]">
                    <Users size={17} className="text-[var(--accent)]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-bold text-[var(--text-h)]">
                      Make it a community question
                    </p>
                    <p className="mt-1 text-[9px] leading-4 text-[var(--text)]">
                      Invite others to share their forecasts.
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-[var(--accent)]"
                  />
                </div>

                {/* Workspace footer */}
                <div className="mt-5 flex items-center justify-between">
                  <span className="text-[9px] text-[var(--text)]">
                    Illustrative interface preview
                  </span>
                  <span className="flex items-center gap-1.5 text-[9px] font-medium text-[var(--text)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    Creator workspace
                  </span>
                </div>
              </div>
            </div>

            {/* Arc identity card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="absolute -bottom-8 -right-2 flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--social-bg)] p-3 shadow-xl sm:-right-7 sm:p-4"
            >
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[linear-gradient(145deg,#020D25_0%,#052449_48%,#082F52_75%,#3F6D8F_100%)]">
                <div className="absolute h-7 w-7 rotate-[-35deg] rounded-full border-[3px] border-white/80 border-r-transparent" />
                <div className="absolute h-4 w-4 rotate-45 rounded-full border-2 border-white/50 border-l-transparent" />
              </div>

              <div>
                <p className="text-[11px] font-bold text-[var(--text-h)]">
                  Built on Arc
                </p>
                <p className="mt-0.5 text-[9px] text-[var(--text)]">
                  Powered by Arc infrastructure
                </p>
              </div>

              <ArrowUpRight
                size={14}
                className="ml-1 text-[var(--text)]"
              />
            </motion.div>
          </motion.div>

          {/* Creator messaging */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="lg:pl-2"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-bg)] px-4 py-2 text-[10px] font-bold uppercase tracking-[1.5px] text-[var(--text)]">
              <PlusCircle size={13} className="text-[var(--accent)]" />
              For creators
            </span>

            <h2 className="mt-7 max-w-[620px] text-3xl font-bold leading-[1.14] tracking-[-1.6px] text-[var(--text-h)] sm:text-4xl lg:text-[52px]">
              The future needs
              <span className="block text-[var(--accent)]">
                better questions.
              </span>
              Be the one to ask them.
            </h2>

            <p className="mt-6 max-w-[510px] text-sm leading-7 text-[var(--text)] sm:text-base">
              PredictAM gives creators a place to turn curiosity into
              meaningful forecasts. Start conversations around what matters,
              bring different perspectives together, and build a reputation
              through the quality of your contributions.
            </p>

            {/* Benefits */}
            <div className="mt-10 space-y-7">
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
                      <h3 className="text-sm font-bold text-[var(--text-h)]">
                        {benefit.title}
                      </h3>
                      <p className="mt-1.5 max-w-[420px] text-xs leading-6 text-[var(--text)] sm:text-sm">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <a
              href="/create"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-7 py-3.5 text-xs font-bold text-white transition-all duration-200 hover:gap-4 hover:shadow-lg"
            >
              Start creating
              <ArrowRight size={16} />
            </a>

            <p className="mt-4 text-[10px] text-[var(--text)]">
              Have a question worth exploring? Start with it.
            </p>
          </motion.div>
        </div>

        {/* Creator journey */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mt-28 border-t border-[var(--border)] pt-14"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[1.8px] text-[var(--accent)]">
                Your creator journey
              </p>

              <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text-h)] sm:text-3xl">
                From curiosity to credibility.
              </h3>
            </div>

            <p className="max-w-[360px] text-xs leading-6 text-[var(--text)] sm:text-sm">
              Every question is an opportunity to contribute something
              meaningful to the community.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {creatorSteps.map((step, index) => {
              const Icon = step.icon

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.12,
                  }}
                  className="group relative rounded-2xl border border-[var(--border)] bg-[var(--social-bg)] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow)] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-wider text-[var(--accent)]">
                      {step.number}
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-bg)] transition-transform duration-300 group-hover:scale-110">
                      <Icon size={18} className="text-[var(--accent)]" />
                    </div>
                  </div>

                  <h4 className="mt-7 text-lg font-bold text-[var(--text-h)]">
                    {step.title}
                  </h4>

                  <p className="mt-2 max-w-[280px] text-xs leading-6 text-[var(--text)] sm:text-sm">
                    {step.description}
                  </p>

                  {index !== 2 && (
                    <ArrowRight
                      size={16}
                      className="absolute bottom-7 right-7 text-[var(--text)]/40 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  )}
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ForCreators
