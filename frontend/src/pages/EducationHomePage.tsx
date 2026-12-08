
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronRight,
  Compass,
  LockKeyhole,
  MessageSquareText,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react'

import EducationNavbar from '../components/layout/EducationNavbar'

const contents = [
  { number: '01', label: 'What is PredictAM?', href: '#what-is-predictam' },
  { number: '02', label: 'Understanding forecasts', href: '#forecasts' },
  { number: '03', label: 'How participation works', href: '#participation' },
  { number: '04', label: 'Creator access', href: '#creator-access' },
  { number: '05', label: 'Reputation and accountability', href: '#reputation' },
  { number: '06', label: 'Platform principles', href: '#principles' },
]

const participationSteps = [
  {
    number: '01',
    icon: Compass,
    title: 'Explore',
    description:
      'Browse questions across different subjects and discover the forecasts that interest you.',
  },
  {
    number: '02',
    icon: MessageSquareText,
    title: 'Understand the question',
    description:
      'Read what the forecast is asking and understand the conditions that determine its outcome.',
  },
  {
    number: '03',
    icon: Target,
    title: 'Make your forecast',
    description:
      'Choose YES or NO based on your own knowledge, research and reasoning. You can participate and stake.',
  },
  {
    number: '04',
    icon: ShieldCheck,
    title: 'Follow the outcome',
    description:
      'Follow what happens and build a record of your forecasting activity over time.',
  },
]

const principles = [
  {
    number: '01',
    title: 'Clear questions',
    description:
      'A forecast should communicate exactly what is being asked so participants can understand the question.',
  },
  {
    number: '02',
    title: 'Defined outcomes',
    description:
      'The conditions for determining a forecast outcome should be understandable before people participate.',
  },
  {
    number: '03',
    title: 'Open participation',
    description:
      'People can explore forecasts, participate and stake without first becoming approved creators.',
  },
  {
    number: '04',
    title: 'Creator accountability',
    description:
      'Publishing access is restricted to creators who have applied and received approval from the PredictAM team.',
  },
]

function EducationHomePage() {
  return (
    <div className="min-h-screen bg-[#F5F3EE] font-sans text-[#171717]">
      <EducationNavbar />

      <main>
        {/* INTRODUCTION */}
        <section className="border-b border-[#DEDAD1] px-5 pb-16 pt-14 sm:px-8 sm:pt-20 lg:px-12 lg:pb-20">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[2px] text-[#89847B]">
              <span>PredictAM</span>
              <ChevronRight size={13} />
              <span>Learning centre</span>
            </div>

            <div className="mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[2px] text-[#89847B]">
                  Start here
                </p>

                <h1 className="mt-6 max-w-[850px] text-[44px] font-semibold leading-[1.04] tracking-[-2.5px] sm:text-[64px] lg:text-[76px]">
                  Understanding
                  <span className="block text-[#89847B]">PredictAM.</span>
                </h1>
              </div>

              <div className="max-w-[480px] lg:ml-auto">
                <p className="text-base leading-8 text-[#6E6A63] sm:text-lg">
                  New to PredictAM? This is where to understand what the
                  platform does, how forecasting works, how you can participate
                  and what it takes to publish your own forecasts.
                </p>

                <a
                  href="#what-is-predictam"
                  className="mt-7 inline-flex items-center gap-3 text-sm font-bold transition hover:gap-5"
                >
                  Start reading
                  <ArrowRight size={17} />
                </a>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-2 border-y border-[#DEDAD1] sm:grid-cols-4">
              <div className="border-r border-[#DEDAD1] py-5 pr-4 sm:pr-7">
                <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#969087]">
                  Learn
                </span>
                <p className="mt-2 text-sm font-semibold">The platform</p>
              </div>

              <div className="border-r border-[#DEDAD1] py-5 pl-4 sm:px-7">
                <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#969087]">
                  Understand
                </span>
                <p className="mt-2 text-sm font-semibold">Forecasts</p>
              </div>

              <div className="border-r border-[#DEDAD1] py-5 pr-4 sm:px-7">
                <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#969087]">
                  Discover
                </span>
                <p className="mt-2 text-sm font-semibold">Participation</p>
              </div>

              <div className="py-5 pl-4 sm:pl-7">
                <span className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#969087]">
                  Explore
                </span>
                <p className="mt-2 text-sm font-semibold">Creator access</p>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN READING AREA */}
        <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-24">
            {/* CONTENT INDEX */}
            <aside className="lg:sticky lg:top-28 lg:h-fit">
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#969087]">
                On this page
              </p>

              <nav className="mt-6 space-y-1">
                {contents.map((item) => (
                  <a
                    key={item.number}
                    href={item.href}
                    className="group flex items-start gap-4 border-b border-[#E4E0D8] py-4 transition hover:border-[#171717]"
                  >
                    <span className="pt-0.5 text-[10px] font-bold text-[#A29D94]">
                      {item.number}
                    </span>

                    <span className="flex-1 text-sm font-medium text-[#68645D] transition group-hover:text-[#171717]">
                      {item.label}
                    </span>

                    <ArrowUpRight
                      size={14}
                      className="mt-0.5 text-[#A29D94] opacity-0 transition group-hover:opacity-100"
                    />
                  </a>
                ))}
              </nav>

              <div className="mt-10 border border-[#DEDAD1] bg-white p-5">
                <BookOpen size={19} strokeWidth={1.5} />

                <p className="mt-4 text-sm font-semibold">
                  Want the full walkthrough?
                </p>

                <p className="mt-2 text-xs leading-6 text-[#77736D]">
                  Read the step-by-step explanation of how the platform works.
                </p>

                <Link
                  to="/how-it-works"
                  className="mt-5 inline-flex items-center gap-2 text-xs font-bold transition hover:gap-3"
                >
                  How it works
                  <ArrowRight size={15} />
                </Link>
              </div>
            </aside>

            {/* ARTICLE CONTENT */}
            <div className="min-w-0">
              {/* 01 - WHAT IS PREDICTAM */}
              <article
                id="what-is-predictam"
                className="scroll-mt-28 border-b border-[#DEDAD1] pb-16 sm:pb-20"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#A29D94]">01</span>
                  <span className="h-px w-8 bg-[#BEB9AF]" />
                  <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#89847B]">
                    The basics
                  </span>
                </div>

                <h2 className="mt-7 max-w-[760px] text-[34px] font-semibold leading-[1.12] tracking-[-1.5px] sm:text-[48px]">
                  What is PredictAM?
                </h2>

                <div className="mt-8 grid gap-8 md:grid-cols-[1fr_0.75fr]">
                  <div>
                    <p className="text-base leading-8 text-[#625E57]">
                      PredictAM is a creator-driven forecasting ecosystem
                      built on Arc. It brings people together around questions
                      about future events and developments.
                    </p>

                    <p className="mt-5 text-base leading-8 text-[#625E57]">
                      People can explore forecasts, consider different
                      possibilities, make YES or NO forecasts and stake on
                      the questions they participate in.
                    </p>

                    <p className="mt-5 text-base leading-8 text-[#625E57]">
                      The platform also gives approved creators the ability
                      to bring new questions to the community. This creates a
                      space where questions, participation and forecasting
                      history come together.
                    </p>
                  </div>

                  <div className="flex flex-col justify-between bg-[#EAE7DF] p-7 sm:p-8">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[1.7px] text-[#89847B]">
                        The idea
                      </span>

                      <p className="mt-6 text-[26px] font-semibold leading-[1.25] tracking-[-0.8px] sm:text-[30px]">
                        Create the question.
                        <br />
                        Make your forecast.
                        <br />
                        Build your reputation.
                      </p>
                    </div>

                    <p className="mt-10 text-xs leading-6 text-[#77736D]">
                      A community built around thinking about what happens
                      next.
                    </p>
                  </div>
                </div>
              </article>

              {/* 02 - UNDERSTANDING FORECASTS */}
              <article
                id="forecasts"
                className="scroll-mt-28 border-b border-[#DEDAD1] py-16 sm:py-20"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#A29D94]">02</span>
                  <span className="h-px w-8 bg-[#BEB9AF]" />
                  <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#89847B]">
                    Understanding the format
                  </span>
                </div>

                <h2 className="mt-7 max-w-[760px] text-[34px] font-semibold leading-[1.12] tracking-[-1.5px] sm:text-[48px]">
                  Understanding forecasts.
                </h2>

                <p className="mt-7 max-w-[760px] text-base leading-8 text-[#625E57]">
                  A forecast is a specific question about something that
                  could happen. Instead of discussing a possibility in
                  general terms, participants consider a question with
                  conditions that determine its outcome.
                </p>

                <div className="mt-10 border border-[#DEDAD1] bg-white p-6 sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8E5DE] pb-5">
                    <span className="text-[10px] font-bold uppercase tracking-[1.7px] text-[#89847B]">
                      Illustrative example
                    </span>

                    <span className="border border-[#DEDAD1] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1px] text-[#77736D]">
                      Technology
                    </span>
                  </div>

                  <h3 className="mt-7 max-w-[650px] text-[25px] font-semibold leading-[1.25] tracking-[-0.8px] sm:text-[34px]">
                    Will AI agents become mainstream by 2027?
                  </h3>

                  <p className="mt-4 max-w-[650px] text-sm leading-7 text-[#77736D]">
                    This is an example of the kind of question people can
                    consider. Participants assess the question and its
                    outcome criteria before making a forecast.
                  </p>

                  <div className="mt-8 grid grid-cols-2 gap-3">
                    <div className="border border-[#DEDAD1] bg-[#F5F3EE] p-5 sm:p-7">
                      <p className="text-xs font-bold uppercase tracking-[1.5px]">
                        YES
                      </p>
                      <p className="mt-3 text-sm leading-6 text-[#77736D]">
                        You think the stated condition will be met.
                      </p>
                    </div>

                    <div className="border border-[#DEDAD1] bg-[#F5F3EE] p-5 sm:p-7">
                      <p className="text-xs font-bold uppercase tracking-[1.5px]">
                        NO
                      </p>
                      <p className="mt-3 text-sm leading-6 text-[#77736D]">
                        You think the stated condition will not be met.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-bold">
                      Read the question carefully
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#77736D]">
                      Understand the event being discussed and exactly what
                      needs to happen for the forecast to be resolved.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold">
                      Understand the criteria
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#77736D]">
                      The conditions attached to a question matter. They
                      establish how its outcome is determined.
                    </p>
                  </div>
                </div>
              </article>

              {/* 03 - PARTICIPATION */}
              <article
                id="participation"
                className="scroll-mt-28 border-b border-[#DEDAD1] py-16 sm:py-20"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#A29D94]">03</span>
                  <span className="h-px w-8 bg-[#BEB9AF]" />
                  <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#89847B]">
                    Taking part
                  </span>
                </div>

                <h2 className="mt-7 max-w-[760px] text-[34px] font-semibold leading-[1.12] tracking-[-1.5px] sm:text-[48px]">
                  How participation works.
                </h2>

                <p className="mt-7 max-w-[760px] text-base leading-8 text-[#625E57]">
                  Participation is open to everyone. You do not need to be
                  an approved creator to explore forecasts, make a forecast
                  or stake.
                </p>

                <div className="mt-12">
                  {participationSteps.map((step) => {
                    const Icon = step.icon

                    return (
                      <div
                        key={step.number}
                        className="grid gap-5 border-t border-[#DEDAD1] py-7 sm:grid-cols-[65px_1fr] sm:gap-7"
                      >
                        <div className="flex items-start justify-between sm:block">
                          <span className="text-xs font-bold text-[#A29D94]">
                            {step.number}
                          </span>

                          <Icon
                            size={22}
                            strokeWidth={1.5}
                            className="sm:mt-6"
                          />
                        </div>

                        <div>
                          <h3 className="text-xl font-semibold tracking-tight">
                            {step.title}
                          </h3>

                          <p className="mt-3 max-w-[620px] text-sm leading-7 text-[#77736D]">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    )
                  })}
                </div>

                <Link
                  to="/how-it-works"
                  className="mt-8 inline-flex items-center gap-3 border border-[#D5D1C8] px-6 py-4 text-sm font-bold transition hover:bg-white"
                >
                  Read the full process
                  <ArrowRight size={16} />
                </Link>
              </article>

              {/* 04 - CREATOR ACCESS */}
              <article
                id="creator-access"
                className="scroll-mt-28 border-b border-[#DEDAD1] py-16 sm:py-20"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#A29D94]">04</span>
                  <span className="h-px w-8 bg-[#BEB9AF]" />
                  <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#89847B]">
                    Publishing forecasts
                  </span>
                </div>

                <h2 className="mt-7 max-w-[760px] text-[34px] font-semibold leading-[1.12] tracking-[-1.5px] sm:text-[48px]">
                  Understanding creator access.
                </h2>

                <p className="mt-7 max-w-[760px] text-base leading-8 text-[#625E57]">
                  Participating in forecasts and creating forecasts are two
                  different things on PredictAM. Everyone can participate,
                  but publishing new forecasts is reserved for approved
                  creators.
                </p>

                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  <div className="border border-[#DEDAD1] bg-white p-7 sm:p-8">
                    <div className="flex size-11 items-center justify-center bg-[#F0EEE8]">
                      <Users size={20} strokeWidth={1.5} />
                    </div>

                    <p className="mt-6 text-[10px] font-bold uppercase tracking-[1.7px] text-[#89847B]">
                      Open to everyone
                    </p>

                    <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                      Participants
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#77736D]">
                      Anyone can explore existing forecasts, choose YES or
                      NO, participate and stake.
                    </p>

                    <div className="mt-7 space-y-3 border-t border-[#E8E5DE] pt-5">
                      {[
                        'Explore forecasts',
                        'Make forecasts',
                        'Participate and stake',
                      ].map((item) => (
                        <div key={item} className="flex items-center gap-3">
                          <Check size={15} />
                          <span className="text-xs font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border border-[#DEDAD1] bg-[#EAE7DF] p-7 sm:p-8">
                    <div className="flex size-11 items-center justify-center bg-[#171717] text-white">
                      <LockKeyhole size={20} strokeWidth={1.5} />
                    </div>

                    <p className="mt-6 text-[10px] font-bold uppercase tracking-[1.7px] text-[#89847B]">
                      Approval required
                    </p>

                    <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                      Creators
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#77736D]">
                      People who want to publish their own forecast questions
                      must first apply and receive approval from the
                      PredictAM team.
                    </p>

                    <div className="mt-7 space-y-3 border-t border-[#D8D4CB] pt-5">
                      {[
                        'Submit an application',
                        'Application review',
                        'Approval before publishing',
                      ].map((item) => (
                        <div key={item} className="flex items-center gap-3">
                          <Check size={15} />
                          <span className="text-xs font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 border-l-2 border-[#171717] py-2 pl-5">
                  <p className="text-sm font-semibold">
                    Remember the distinction.
                  </p>
                  <p className="mt-2 text-sm leading-7 text-[#77736D]">
                    You can participate without creator approval. You need
                    approval to create and publish forecasts.
                  </p>
                </div>
              </article>

              {/* 05 - REPUTATION */}
              <article
                id="reputation"
                className="scroll-mt-28 border-b border-[#DEDAD1] py-16 sm:py-20"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#A29D94]">05</span>
                  <span className="h-px w-8 bg-[#BEB9AF]" />
                  <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#89847B]">
                    Your forecasting history
                  </span>
                </div>

                <h2 className="mt-7 max-w-[760px] text-[34px] font-semibold leading-[1.12] tracking-[-1.5px] sm:text-[48px]">
                  Reputation and accountability.
                </h2>

                <p className="mt-7 max-w-[760px] text-base leading-8 text-[#625E57]">
                  Forecasting is not only about making a prediction. It is
                  also about developing a track record over time.
                </p>

                <div className="mt-10 grid gap-8 border border-[#DEDAD1] bg-white p-7 sm:grid-cols-[90px_1fr] sm:p-10">
                  <div className="flex size-14 items-center justify-center bg-[#F0EEE8]">
                    <ShieldCheck size={25} strokeWidth={1.4} />
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold">
                      Build a record of your forecasts
                    </h3>

                    <p className="mt-4 max-w-[650px] text-sm leading-7 text-[#77736D]">
                      Your forecasting history provides a record of the
                      forecasts you have made. Over time, that history can
                      reflect how your judgement develops and how your
                      forecasts compare with actual outcomes.
                    </p>

                    <p className="mt-4 max-w-[650px] text-sm leading-7 text-[#77736D]">
                      Reputation is part of the wider PredictAM experience:
                      encouraging thoughtful participation and accountability
                      rather than focusing only on individual questions.
                    </p>
                  </div>
                </div>
              </article>

              {/* 06 - PLATFORM PRINCIPLES */}
              <article
                id="principles"
                className="scroll-mt-28 py-16 sm:py-20"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#A29D94]">06</span>
                  <span className="h-px w-8 bg-[#BEB9AF]" />
                  <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#89847B]">
                    What guides the platform
                  </span>
                </div>

                <h2 className="mt-7 max-w-[760px] text-[34px] font-semibold leading-[1.12] tracking-[-1.5px] sm:text-[48px]">
                  The principles behind PredictAM.
                </h2>

                <p className="mt-7 max-w-[760px] text-base leading-8 text-[#625E57]">
                  A useful forecasting environment depends on more than
                  questions. It also needs clear expectations about how
                  questions are presented, how people participate and who
                  can publish them.
                </p>

                <div className="mt-10 divide-y divide-[#DEDAD1] border-y border-[#DEDAD1]">
                  {principles.map((principle) => (
                    <div
                      key={principle.number}
                      className="grid gap-3 py-7 sm:grid-cols-[65px_1fr]"
                    >
                      <span className="text-xs font-bold text-[#A29D94]">
                        {principle.number}
                      </span>

                      <div>
                        <h3 className="text-lg font-semibold">
                          {principle.title}
                        </h3>

                        <p className="mt-3 max-w-[620px] text-sm leading-7 text-[#77736D]">
                          {principle.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* CONTINUE LEARNING */}
        <section className="border-y border-[#DEDAD1] bg-white px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1400px]">
            <div className="max-w-[700px]">
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#89847B]">
                Continue learning
              </p>

              <h2 className="mt-5 text-[36px] font-semibold leading-[1.1] tracking-[-1.5px] sm:text-[48px]">
                Go deeper into PredictAM.
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#77736D]">
                This page introduces the platform. Continue with the
                dedicated resources to understand the process in more detail.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-2">
              <Link
                to="/how-it-works"
                className="group flex min-h-[220px] flex-col justify-between border border-[#DEDAD1] bg-[#F5F3EE] p-7 transition hover:border-[#171717] sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <Target size={23} strokeWidth={1.5} />
                  <ArrowUpRight
                    size={19}
                    className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[1.7px] text-[#89847B]">
                    Step-by-step explanation
                  </p>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                    How it works
                  </h3>

                  <p className="mt-3 max-w-[390px] text-sm leading-6 text-[#77736D]">
                    Follow the process of discovering and participating in
                    forecasts.
                  </p>
                </div>
              </Link>

              <Link
                to="/guides"
                className="group flex min-h-[220px] flex-col justify-between border border-[#DEDAD1] bg-[#F5F3EE] p-7 transition hover:border-[#171717] sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <BookOpen size={23} strokeWidth={1.5} />
                  <ArrowUpRight
                    size={19}
                    className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[1.7px] text-[#89847B]">
                    Learning resources
                  </p>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                    Guides
                  </h3>

                  <p className="mt-3 max-w-[390px] text-sm leading-6 text-[#77736D]">
                    Explore individual topics and learn more about using
                    PredictAM.
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* APP LINK */}
        <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 border-b border-[#DEDAD1] pb-14 md:flex-row md:items-center">
            <div className="max-w-[650px]">
              <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#89847B]">
                Ready to explore?
              </p>

              <h2 className="mt-4 text-[32px] font-semibold leading-tight tracking-[-1.3px] sm:text-[40px]">
                Put your understanding into practice.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#77736D]">
                Explore the questions on PredictAM and discover what the
                community is forecasting.
              </p>
            </div>

            <Link
              to="/app"
              className="inline-flex h-14 shrink-0 items-center justify-center gap-3 bg-[#171717] px-8 text-sm font-bold text-white transition hover:bg-[#383838]"
            >
              Explore PredictAM
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#DEDAD1] bg-[#F5F3EE] px-5 py-10 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <Link
              to="/"
              className="text-xl font-bold tracking-[-1px] text-[#171717]"
            >
              PredictAM
            </Link>

            <p className="mt-2 text-xs text-[#858078]">
              Create the question. Make your forecast. Build your reputation.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-7 gap-y-4 text-xs font-semibold text-[#77736D]">
            <Link to="/" className="transition hover:text-[#171717]">
              Home
            </Link>

            <Link
              to="/how-it-works"
              className="transition hover:text-[#171717]"
            >
              How it works
            </Link>

            <Link to="/guides" className="transition hover:text-[#171717]">
              Guides
            </Link>

            <Link to="/app" className="transition hover:text-[#171717]">
              App
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-[1400px] border-t border-[#DEDAD1] pt-6 text-xs text-[#A29D94]">
          © {new Date().getFullYear()} PredictAM. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default EducationHomePage
