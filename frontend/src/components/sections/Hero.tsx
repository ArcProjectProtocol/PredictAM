
import { motion } from 'motion/react'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Layers3,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import ArcLogo from '../../assets/arc.png'

const BITCOIN_LOGO = 'https://cdn.simpleicons.org/bitcoin/F7931A'

const UP_COLOR = '#00A87D'
const DOWN_COLOR = '#EF4444'

const ARC_NAVY = '#020D25'
const ARC_BLUE = '#052449'
const ARC_MID = '#082F52'
const ARC_LIGHT = '#3F6D8F'

const mvpTargets = [
  { value: '500+', label: 'Forecasts' },
  { value: '150+', label: 'Creators' },
  { value: '25%', label: 'Week-4 retention target' },
]

function FeaturedForecastPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: 2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
      className="relative mx-auto w-full max-w-[510px]"
    >
      <div className="absolute -left-12 top-12 h-48 w-48 rounded-full bg-[#F7931A]/10 blur-3xl" />
      <div className="absolute -right-10 bottom-0 h-52 w-52 rounded-full bg-[#3F6D8F]/10 blur-3xl" />

      <div className="relative rounded-[24px] border border-[#E7EAEF] bg-white p-5 shadow-[0_24px_80px_rgba(2,13,37,0.10)] sm:p-7">
        {/* Forecast creator */}
        <div className="mb-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F7931A]/10">
              <img
                src={BITCOIN_LOGO}
                alt="Bitcoin"
                className="h-7 w-7 object-contain"
              />
            </div>

            <div>
              <div className="flex items-center gap-1.5">
                <p className="text-sm font-bold text-[#020D25]">
                  Bitcoin Forecast
                </p>
                <CheckCircle2 size={14} className="text-[#052449]" />
              </div>

              <p className="mt-0.5 text-xs text-[#7D8999]">
                Community forecast
              </p>
            </div>
          </div>

          <span className="rounded-full bg-[#FFF3E5] px-3 py-1.5 text-[11px] font-semibold text-[#D97706]">
            Crypto
          </span>
        </div>

        {/* Bitcoin question */}
        <div>
          <div className="mb-3 flex items-center gap-3">
            <img
              src={BITCOIN_LOGO}
              alt="Bitcoin logo"
              className="h-12 w-12 object-contain"
            />

            <div>
              <p className="text-xs font-semibold text-[#7D8999]">
                BITCOIN · BTC
              </p>
              <p className="mt-1 text-sm font-bold text-[#020D25]">
                Market direction
              </p>
            </div>
          </div>

          <h2 className="text-xl font-bold leading-snug tracking-tight text-[#020D25] sm:text-2xl">
            Will Bitcoin go up or down this week?
          </h2>

          <p className="mt-2 text-xs leading-5 text-[#7D8999]">
            What is your outlook on Bitcoin's price movement?
          </p>
        </div>

        {/* Up and Down forecast options */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-[#00A87D]/20 bg-[#EAF5EF] p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-[#008A66]">
                UP
              </p>

              <ArrowUpRight
                size={19}
                className="text-[#008A66]"
              />
            </div>

            <p className="mt-3 text-3xl font-bold tabular-nums text-[#008A66]">
              68%
            </p>

            <p className="mt-1 text-[10px] text-[#688579]">
              Community outlook
            </p>
          </div>

          <div className="rounded-2xl border border-[#EF4444]/20 bg-[#FFF0F0] p-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold text-[#EF4444]">
                DOWN
              </p>

              <ArrowDownRight
                size={19}
                className="text-[#EF4444]"
              />
            </div>

            <p className="mt-3 text-3xl font-bold tabular-nums text-[#EF4444]">
              32%
            </p>

            <p className="mt-1 text-[10px] text-[#A77B7B]">
              Community outlook
            </p>
          </div>
        </div>

        {/* Sentiment bar */}
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#F0F0ED]">
          <div className="flex h-full w-full">
            <div
              className="h-full"
              style={{
                width: '68%',
                backgroundColor: UP_COLOR,
              }}
            />

            <div
              className="h-full"
              style={{
                width: '32%',
                backgroundColor: DOWN_COLOR,
              }}
            />
          </div>
        </div>

        {/* Forecast information */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EBEF] pt-4">
          <div className="flex items-center gap-1.5 text-xs text-[#7D8999]">
            <Users size={14} />
            <span>2,458 participants</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-[#7D8999]">
            <Clock3 size={14} />
            <span>Illustrative preview</span>
          </div>
        </div>

        {/* Forecast reputation */}
        <div className="mt-5 flex items-center justify-between rounded-xl bg-[#F4F6F9] p-3">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7D8999]">
              Forecasting reputation
            </p>

            <p className="mt-1 text-xs font-bold text-[#020D25]">
              Build your track record
            </p>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E8EDF4]">
            <CheckCircle2 size={18} className="text-[#052449]" />
          </div>
        </div>
      </div>

      {/* Arc network floating card */}
      <motion.div
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute -right-3 -top-5 hidden items-center gap-2 rounded-xl border border-[#E7EAEF] bg-white px-4 py-3 shadow-lg sm:flex lg:-right-8"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#F4F6FA]">
          <img
          src={ArcLogo}
            alt="Arc Network"
            className="h-6 w-6 object-contain"
          />
        </div>

        <div>
          <p className="text-[10px] text-[#7D8999]">
            Built on
          </p>

          <p className="text-xs font-bold text-[#020D25]">
            Arc Network
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

function ArcInfrastructure() {
  const features = [
    {
      icon: Zap,
      title: 'USDC Gas',
      description: 'Dollar-denominated gas',
    },
    {
      icon: Clock3,
      title: 'Fast Finality',
      description: 'Sub-second finality',
    },
    {
      icon: Layers3,
      title: 'EVM Compatible',
      description: 'Familiar developer tooling',
    },
    {
      icon: ShieldCheck,
      title: 'Onchain Records',
      description: 'Transparent and verifiable',
    },
  ]

  return (
    <div className="mt-16 overflow-hidden rounded-2xl border border-[#E6EAF0] bg-white">
      <div className="grid grid-cols-2 divide-x divide-y divide-[#E6EAF0] md:grid-cols-[1.15fr_repeat(4,1fr)] md:divide-y-0">
        {/* Arc identity */}
        <div className="col-span-2 flex items-center gap-3 p-5 md:col-span-1">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E6EAF0] bg-white p-2">
            <img
              src={ArcLogo}
              alt="Arc Network logo"
              className="h-full w-full object-contain"
            />
          </div>

          <div>
            <p className="text-sm font-bold text-[#020D25]">
              Built on Arc
            </p>

            <p className="mt-1 text-xs text-[#7D8999]">
              Blockchain infrastructure
            </p>
          </div>
        </div>

        {features.map((feature) => {
          const Icon = feature.icon

          return (
            <div
              key={feature.title}
              className="flex items-center gap-3 p-4 md:flex-col md:items-start md:justify-center md:border-l md:border-[#E6EAF0] md:px-5"
            >
              <Icon
                size={18}
                className="shrink-0 text-[#052449]"
              />

              <div>
                <p className="text-xs font-bold text-[#020D25]">
                  {feature.title}
                </p>

                <p className="mt-1 text-[10px] leading-4 text-[#7D8999]">
                  {feature.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="overflow-hidden bg-[#FFFFFF] px-4 pb-16 pt-12 sm:px-7 sm:pb-20 sm:pt-16 lg:px-10 lg:pt-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-12">
          {/* Hero content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-[650px]"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#DCE3EC] bg-[#F4F6FA] px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-[#052449]" />

              <span className="text-[11px] font-semibold text-[#052449] font-bold">
                A Creator-Driven Forecasting Platform
              </span>
            </div>

            <h1 className="text-[clamp(2.7rem,5.4vw,5rem)]  font-black leading-[1.04] tracking-[-0.055em] text-[#020D25] font-bold">
              Your audience has opinions.

              <span className="block text-[#052449] ">
                Give them a place to prove them.
              </span>
            </h1>

            <p className="mt-7 max-w-[560px] text-sm leading-7 text-[#687589] sm:text-base sm:leading-8">
              PredictAM empowers creators to turn ideas, insights, and
              questions into interactive forecasts. Build your community,
              establish your reputation, and make your predictions count.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/dashboard"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#020D25] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#052449]"
              >
                Start Creating

                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/explore"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#DCE3EC] bg-white px-6 py-3 text-sm font-bold text-[#020D25] transition hover:border-[#052449] hover:bg-[#F4F6FA]"
              >
                Explore Forecasts
                <ArrowUpRight size={16} />
              </Link>
            </div>

            {/* MVP targets */}
            <div className="mt-10 grid max-w-[520px] grid-cols-3 divide-x divide-[#E6EAF0] border-t border-[#E6EAF0] pt-7">
              {mvpTargets.map((target) => (
                <div
                  key={target.label}
                  className="px-3 first:pl-0"
                >
                  <p className="text-2xl font-black tracking-tight text-[#020D25] sm:text-3xl">
                    {target.value}
                  </p>

                  <p className="mt-1 text-[10px] leading-4 text-[#7D8999] sm:text-xs">
                    {target.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <FeaturedForecastPreview />
        </div>

        <ArcInfrastructure />
      </div>
    </section>
  )
}

export default Hero
