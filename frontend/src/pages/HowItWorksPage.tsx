
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Compass,
  FileCheck2,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Wallet,
  CircleDollarSign,
  RefreshCw,
  Award,
} from 'lucide-react'

import EducationNavbar from '../components/layout/EducationNavbar'

const steps = [
  {
    number: '01',
    icon: Compass,
    eyebrow: 'Find something worth exploring',
    title: 'Discover a forecast.',
    description:
      'PredictAM brings together questions about future events, developments and possibilities. Start by exploring the forecasts published across different categories.',
    details: [
      'Explore different categories and subjects.',
      'Find questions that interest you.',
      'Open a forecast to understand what is being asked.',
    ],
  },
  {
    number: '02',
    icon: Search,
    eyebrow: 'Know what you are predicting',
    title: 'Understand the question.',
    description:
      'Every forecast is built around a question. Before making a decision, understand the event being predicted, the timeframe and the conditions that determine the outcome.',
    details: [
      'Identify the event or condition.',
      'Read the timeframe carefully.',
      'Understand what qualifies as YES or NO.',
    ],
  },
  {
    number: '03',
    icon: Wallet,
    eyebrow: 'Prepare your participation balance',
    title: 'Deposit Arc USDC.',
    description:
      'To participate in forecasts, deposit USDC on Arc and use it to purchase Participation Credits. These credits provide an internal balance for participating in PredictAM forecasts.',
    details: [
      'Deposit USDC on the Arc network.',
      'Use your USDC to purchase Participation Credits.',
      'Your available credits appear in your PredictAM account.',
    ],
  },
  {
    number: '04',
    icon: Target,
    eyebrow: 'Make your decision',
    title: 'Use credits to make your forecast.',
    description:
      'Once your Participation Credits are available, choose the outcome you believe is more likely. Select YES or NO and use the required credits to submit your forecast.',
    details: [
      'Choose YES or NO.',
      'Use Participation Credits to participate.',
      'Review your decision before submitting.',
    ],
  },
  {
    number: '05',
    icon: FileCheck2,
    eyebrow: 'See how events unfold',
    title: 'Follow the outcome.',
    description:
      'A forecast remains relevant until its resolution conditions can be evaluated. Follow developments and understand how the evidence relates to the original question.',
    details: [
      'Follow the forecast as events develop.',
      'Review relevant information and evidence.',
      'Understand the final resolved outcome.',
    ],
  },
  {
    number: '06',
    icon: TrendingUp,
    eyebrow: 'Learn from your decisions',
    title: 'Build your reputation.',
    description:
      'Your forecasting activity contributes to your history on PredictAM. Over time, that record can show how your predictions compare with the outcomes of the questions you followed.',
    details: [
      'Build a history of your forecasts.',
      'Review resolved questions.',
      'Develop your forecasting reputation over time.',
    ],
  },
]

const fundingSteps = [
  {
    number: '01',
    icon: Wallet,
    title: 'Deposit USDC on Arc',
    description:
      'Fund your PredictAM participation balance using USDC on the Arc network.',
  },
  {
    number: '02',
    icon: RefreshCw,
    title: 'Purchase Participation Credits',
    description:
      'Use your deposited USDC to purchase Participation Credits for your account.',
  },
  {
    number: '03',
    icon: Target,
    title: 'Participate in forecasts',
    description:
      'Use your available credits when submitting YES or NO forecasts.',
  },
]

const resolutionItems = [
  {
    number: '01',
    title: 'The question',
    description: 'What exactly is expected to happen?',
  },
  {
    number: '02',
    title: 'The timeframe',
    description: 'By when should the predicted event happen?',
  },
  {
    number: '03',
    title: 'The conditions',
    description: 'What determines whether the answer is YES or NO?',
  },
  {
    number: '04',
    title: 'The evidence',
    description: 'What information establishes the final result?',
  },
]

function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#202923]">
      <EducationNavbar />

      <main>
        {/* INTRODUCTION */}
        <section className="border-b border-[#E7E4DC] px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:px-12 lg:pb-20">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[2px] text-[#89928B]">
              <span>PredictAM</span>
              <ChevronRight size={13} />
              <span>Learning centre</span>
              <ChevronRight size={13} />
              <span>How it works</span>
            </div>

            <div className="mt-14 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[2px] text-[#89928B]">
                  A guide to participation
                </p>

                <h1 className="mt-6 max-w-[850px] text-[46px] font-semibold leading-[1.02] tracking-[-2.8px] sm:text-[66px] lg:text-[78px]">
                  How PredictAM
                  <span className="block text-[#89928B]">works.</span>
                </h1>
              </div>

              <div className="max-w-[470px] lg:ml-auto">
                <p className="text-base leading-8 text-[#69736D] sm:text-lg">
                  From discovering a question to funding your participation,
                  making a forecast and following its outcome, understand how
                  PredictAM works.
                </p>

                <a
                  href="#the-process"
                  className="mt-7 inline-flex items-center gap-3 text-sm font-bold text-[#052449] transition hover:gap-5"
                >
                  Explore the process
                  <ArrowRight size={17} />
                </a>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-2 border-y border-[#E7E4DC] sm:grid-cols-6">
              {[
                'Discover',
                'Understand',
                'Deposit USDC',
                'Get credits',
                'Forecast',
                'Build reputation',
              ].map((item, index) => (
                <div
                  key={item}
                  className={`py-5 ${
                    index % 2 === 0 ? 'pr-4' : 'pl-4'
                  } sm:border-r sm:border-[#E7E4DC] sm:px-5 ${
                    index === 5 ? 'sm:border-r-0' : ''
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#A0A69F]">
                    0{index + 1}
                  </span>
                  <p className="mt-2 text-sm font-semibold">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section
          id="the-process"
          className="scroll-mt-24 px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-[1400px]">
            <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
              <div className="lg:sticky lg:top-28 lg:h-fit">
                <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#89928B]">
                  The process
                </p>

                <h2 className="mt-5 max-w-[440px] text-[34px] font-semibold leading-[1.12] tracking-[-1.5px] sm:text-[46px]">
                  Six steps to participating on PredictAM.
                </h2>

                <p className="mt-6 max-w-[400px] text-sm leading-7 text-[#69736D]">
                  Anyone can explore existing forecasts. To participate,
                  users fund their account with Arc USDC and purchase
                  Participation Credits.
                </p>

                <div className="mt-9 flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl border border-[#E7E4DC] bg-[#F8F8F8]">
                    <Users size={18} strokeWidth={1.5} />
                  </div>
                  <p className="text-xs font-medium text-[#69736D]">
                    Open forecast discovery for everyone
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E7E4DC]">
                {steps.map((step) => {
                  const Icon = step.icon

                  return (
                    <article
                      key={step.number}
                      className="grid gap-5 border-b border-[#E7E4DC] py-9 sm:grid-cols-[75px_1fr] sm:gap-8 sm:py-11"
                    >
                      <div className="flex items-start justify-between sm:block">
                        <span className="text-xs font-bold text-[#A0A69F]">
                          {step.number}
                        </span>

                        <div className="flex size-11 items-center justify-center rounded-xl border border-[#E7E4DC] bg-[#F8F8F8] sm:mt-7">
                          <Icon size={20} strokeWidth={1.5} />
                        </div>
                      </div>

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[1.6px] text-[#89928B]">
                          {step.eyebrow}
                        </p>

                        <h3 className="mt-3 text-[26px] font-semibold tracking-[-0.8px] sm:text-[32px]">
                          {step.title}
                        </h3>

                        <p className="mt-4 max-w-[700px] text-sm leading-7 text-[#69736D] sm:text-[15px] sm:leading-8">
                          {step.description}
                        </p>

                        <div className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                          {step.details.map((detail) => (
                            <div
                              key={detail}
                              className="flex items-start gap-3"
                            >
                              <Check
                                size={15}
                                className="mt-1 shrink-0 text-[#052449]"
                              />
                              <span className="text-xs leading-6 text-[#69736D]">
                                {detail}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* FUNDING AND PARTICIPATION CREDITS */}
        <section className="border-y border-[#E7E4DC] bg-[#F8F8F8] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#89928B]">
                  Funding your participation
                </p>

                <h2 className="mt-6 max-w-[520px] text-[35px] font-semibold leading-[1.1] tracking-[-1.5px] sm:text-[46px]">
                  From Arc USDC to Participation Credits.
                </h2>

                <p className="mt-6 max-w-[500px] text-sm leading-8 text-[#69736D]">
                  PredictAM uses Participation Credits as the internal
                  balance for forecast participation. You fund your account
                  with USDC on Arc and purchase credits before submitting
                  forecasts.
                </p>

                <div className="mt-8 rounded-2xl border border-[#E7E4DC] bg-white p-5 sm:p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#F1F1F1] text-[#052449]">
                      <CircleDollarSign size={21} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold">
                        What are Participation Credits?
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#69736D]">
                        They are a prepaid, non-transferable internal
                        participation balance. They are not a cryptocurrency
                        or a tradable token.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-[#E7E4DC]">
                {fundingSteps.map((step) => {
                  const Icon = step.icon

                  return (
                    <div
                      key={step.number}
                      className="grid grid-cols-[52px_1fr] gap-5 border-b border-[#E7E4DC] py-7 sm:grid-cols-[65px_1fr] sm:gap-7"
                    >
                      <div className="flex size-11 items-center justify-center rounded-xl border border-[#E7E4DC] bg-white text-[#052449]">
                        <Icon size={20} strokeWidth={1.5} />
                      </div>

                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#89928B]">
                          Step {step.number}
                        </span>
                        <h3 className="mt-2 text-lg font-semibold">
                          {step.title}
                        </h3>
                        <p className="mt-2 max-w-[500px] text-sm leading-7 text-[#69736D]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl border border-[#E7E4DC] bg-white p-6 sm:p-8">
                <div className="flex size-10 items-center justify-center rounded-xl bg-[#F1F1F1] text-[#052449]">
                  <RefreshCw size={19} />
                </div>
                <h3 className="mt-5 text-lg font-semibold">
                  Unused credits
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#69736D]">
                  Unused Participation Credits are refundable under the
                  applicable platform rules. Credits already spent on
                  participation are not refundable.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E7E4DC] bg-white p-6 sm:p-8">
                <div className="flex size-10 items-center justify-center rounded-xl bg-[#F1F1F1] text-[#052449]">
                  <ShieldCheck size={19} />
                </div>
                <h3 className="mt-5 text-lg font-semibold">
                  No monetary payout for outcomes
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#69736D]">
                  Selecting YES or NO records your forecast. It does not
                  create a monetary wager, promise a payout or turn a
                  resolved forecast into a cash reward.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* RESOLUTION */}
        <section className="border-b border-[#E7E4DC] bg-white px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#89928B]">
                Before you participate
              </p>

              <h2 className="mt-6 max-w-[520px] text-[35px] font-semibold leading-[1.1] tracking-[-1.5px] sm:text-[46px]">
                Understand how a forecast is resolved.
              </h2>

              <p className="mt-6 max-w-[500px] text-sm leading-8 text-[#69736D]">
                A forecast needs clear conditions for determining its
                outcome. Before participating, take time to understand what
                is being evaluated and what evidence matters.
              </p>
            </div>

            <div className="border-t border-[#E7E4DC]">
              {resolutionItems.map((item) => (
                <div
                  key={item.number}
                  className="grid grid-cols-[45px_1fr] gap-4 border-b border-[#E7E4DC] py-6"
                >
                  <span className="text-xs font-bold text-[#A0A69F]">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="text-base font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#69736D]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CREATOR ACCESS */}
        <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#89928B]">
                  Creating on PredictAM
                </p>

                <h2 className="mt-6 max-w-[540px] text-[35px] font-semibold leading-[1.1] tracking-[-1.5px] sm:text-[46px]">
                  Participation is open. Publishing requires approval.
                </h2>

                <p className="mt-6 max-w-[520px] text-sm leading-8 text-[#69736D]">
                  Everyone can explore existing forecasts and participate
                  using Participation Credits. Creating and publishing new
                  forecast questions is different: you must apply and be
                  approved by the PredictAM team first.
                </p>

                <Link
                  to="/guides"
                  className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#052449] transition hover:gap-5"
                >
                  Explore the guides
                  <ArrowRight size={17} />
                </Link>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#E7E4DC] bg-white">
                <div className="border-b border-[#E7E4DC] p-7 sm:p-9">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#F1F1F1] text-[#052449]">
                      <Users size={19} strokeWidth={1.5} />
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-[1.6px] text-[#89928B]">
                      Everyone
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                    Participate in forecasts
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#69736D]">
                    Explore questions, fund your participation balance and
                    submit forecasts without needing creator approval.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {[
                      'Explore',
                      'Deposit USDC',
                      'Get credits',
                      'Make forecasts',
                    ].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#E7E4DC] bg-[#F8F8F8] px-3 py-2 text-xs font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-[#F8F8F8] p-7 sm:p-9">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-xl bg-[#052449] text-white">
                      <ShieldCheck size={19} strokeWidth={1.5} />
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-[1.6px] text-[#89928B]">
                      Approved creators
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-semibold tracking-tight">
                    Create and publish questions
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#69736D]">
                    People who want to publish forecasts must submit an
                    application and receive approval from the PredictAM team.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {['Apply', 'Team review', 'Approval'].map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#E7E4DC] bg-white px-3 py-2 text-xs font-medium"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PAM REPUTATION */}
        <section className="border-y border-[#E7E4DC] bg-[#F8F8F8] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-[100px_1fr] md:gap-16">
            <div className="flex size-14 items-center justify-center rounded-2xl border border-[#E7E4DC] bg-white text-[#052449]">
              <Award size={24} strokeWidth={1.5} />
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#89928B]">
                The PredictAM reputation system
              </p>

              <h2 className="mt-5 max-w-[720px] text-[34px] font-semibold leading-[1.12] tracking-[-1.5px] sm:text-[46px]">
                Meet $PAM. Your reputation on PredictAM.
              </h2>

              <p className="mt-6 max-w-[760px] text-sm leading-8 text-[#69736D]">
                $PAM is part of PredictAM's reputation system. It represents
                reputation and engagement within the ecosystem, separate
                from the USDC and Participation Credits used to participate
                in forecasts.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E7E4DC] bg-white p-6">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#F1F1F1] text-[#052449]">
                    <Award size={19} />
                  </div>
                  <h3 className="mt-4 text-base font-semibold">
                    Reputation points
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#69736D]">
                    $PAM reflects your reputation and activity on PredictAM.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E7E4DC] bg-white p-6">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#F1F1F1] text-[#052449]">
                    <ShieldCheck size={19} />
                  </div>
                  <h3 className="mt-4 text-base font-semibold">
                    Not a purchased balance
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#69736D]">
                    $PAM is non-transferable and non-redeemable. It cannot be
                    bought with Participation Credits, exchanged or withdrawn
                    for cash.
                  </p>
                </div>
              </div>

              <p className="mt-6 max-w-[760px] text-xs leading-6 text-[#89928B]">
                Participation Credits and $PAM serve different purposes.
                Credits are used for forecast participation; $PAM represents
                reputation within the PredictAM ecosystem.
              </p>
            </div>
          </div>
        </section>

        {/* CONTINUE */}
        <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1400px]">
            <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#89928B]">
              Continue learning
            </p>

            <div className="mt-5 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div>
                <h2 className="max-w-[650px] text-[35px] font-semibold leading-[1.1] tracking-[-1.5px] sm:text-[46px]">
                  There is more to understand.
                </h2>

                <p className="mt-5 max-w-[550px] text-sm leading-7 text-[#69736D]">
                  Explore the learning resources for more information about
                  participating, Participation Credits, forecasts and
                  reputation on PredictAM.
                </p>
              </div>

              <Link
                to="/guides"
                className="inline-flex h-13 shrink-0 items-center justify-center gap-3 rounded-full bg-[linear-gradient(110deg,#020D25_0%,#052449_55%,#3F6D8F_100%)] px-7 text-sm font-bold text-white transition hover:brightness-110"
              >
                Browse the guides
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* APP CTA */}
        <section className="border-t border-[#E7E4DC] bg-[#F8F8F8] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-[650px]">
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#89928B]">
                Put it into practice
              </p>

              <h2 className="mt-5 text-[32px] font-semibold leading-tight tracking-[-1.3px] sm:text-[40px]">
                Explore what people are forecasting.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#69736D]">
                Discover questions, prepare your participation balance and
                take part in the PredictAM community.
              </p>
            </div>

            <Link
              to="/app"
              className="inline-flex h-14 shrink-0 items-center justify-center gap-3 rounded-full bg-[linear-gradient(110deg,#020D25_0%,#052449_55%,#3F6D8F_100%)] px-8 text-sm font-bold text-white transition hover:brightness-110"
            >
              Open PredictAM
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#E7E4DC] bg-white px-5 py-9 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-7 sm:flex-row sm:items-center">
          <div>
            <Link
              to="/"
              className="text-xl font-bold tracking-[-1px] text-[#202923]"
            >
              PredictAM
            </Link>

            <p className="mt-2 text-xs text-[#89928B]">
              Create the question. Make your forecast. Build your reputation.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-7 gap-y-4 text-xs font-semibold text-[#69736D]">
            <Link to="/" className="transition hover:text-[#052449]">
              Home
            </Link>

            <Link
              to="/how-it-works"
              className="transition hover:text-[#052449]"
            >
              How it works
            </Link>

            <Link to="/guides" className="transition hover:text-[#052449]">
              Guides
            </Link>

            <Link to="/app" className="transition hover:text-[#052449]">
              App
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-[1400px] border-t border-[#E7E4DC] pt-6 text-xs text-[#A0A69F]">
          © {new Date().getFullYear()} PredictAM. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default HowItWorksPage
