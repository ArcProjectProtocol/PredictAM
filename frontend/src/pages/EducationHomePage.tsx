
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
  { number: '01', title: 'What is PredictAM?', href: '#what-is-predictam' },
  { number: '02', title: 'Understanding forecasts', href: '#forecasts' },
  { number: '03', title: 'How participation works', href: '#participation' },
  { number: '04', title: 'Creator access', href: '#creator-access' },
  { number: '05', title: 'Reputation and accountability', href: '#reputation' },
  { number: '06', title: 'Platform principles', href: '#principles' },
]

const participationSteps = [
  {
    number: '01',
    title: 'Explore',
    description:
      'Browse questions across different subjects and discover the forecasts that interest you.',
    icon: Compass,
  },
  {
    number: '02',
    title: 'Understand the question',
    description:
      'Read the forecast carefully, including its conditions and the criteria that determine the outcome.',
    icon: BookOpen,
  },
  {
    number: '03',
    title: 'Make your forecast',
    description:
      'Choose YES or NO based on your knowledge, research and reasoning. Use Participation Credits to submit your forecast.',
    icon: Target,
  },
  {
    number: '04',
    title: 'Follow the outcome',
    description:
      'Follow the discussion, see how events unfold and build a record of your forecasting activity.',
    icon: MessageSquareText,
  },
]

const principles = [
  {
    number: '01',
    title: 'Clear questions',
    description:
      'Every forecast should communicate exactly what is being predicted.',
    icon: MessageSquareText,
  },
  {
    number: '02',
    title: 'Defined outcomes',
    description:
      'Forecasts should have understandable conditions for determining their final outcome.',
    icon: Check,
  },
  {
    number: '03',
    title: 'Open participation',
    description:
      'People can explore forecasts and participate using Participation Credits without first becoming approved creators.',
    icon: Users,
  },
  {
    number: '04',
    title: 'Creator accountability',
    description:
      'Creators are expected to publish clear questions and follow the platform’s standards. Publishing access requires approval.',
    icon: ShieldCheck,
  },
]

function SectionLabel({
  number,
  children,
}: {
  number: string
  children: React.ReactNode
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span className="font-mono text-xs font-semibold text-[#052449]">
        {number}
      </span>
      <span className="h-px w-8 bg-[#D8D5CC]" />
      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#777A80]">
        {children}
      </span>
    </div>
  )
}

function ArticleHeading({
  number,
  title,
  description,
}: {
  number: string
  title: string
  description: string
}) {
  return (
    <div className="mb-8">
      <SectionLabel number={number}>The essentials</SectionLabel>
      <h2 className="max-w-3xl text-3xl font-bold tracking-tight text-[#171B24] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-base leading-8 text-[#686D76]">
        {description}
      </p>
    </div>
  )
}

export default function EducationHomePage() {
  return (
    <main className="min-h-screen bg-white text-[#171B24]">
      <EducationNavbar />

      {/* INTRODUCTION */}
      <section className="border-b border-[#E7E4DC] bg-white">
        <div className="mx-auto max-w-[1440px] px-5 pb-16 pt-10 sm:px-8 sm:pb-20 lg:px-12 lg:pt-14">
          <div className="mb-12 flex items-center gap-2 text-xs text-[#858991]">
            <Link to="/" className="transition hover:text-[#052449]">
              PredictAM
            </Link>
            <ChevronRight size={13} />
            <span className="font-medium text-[#171B24]">
              Learning centre
            </span>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.75fr] lg:items-end lg:gap-20">
            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#052449]">
                THE FUTURE IS YOURS TO FORECAST
              </p>

              <h1 className="max-w-3xl text-5xl font-bold leading-[1.08] tracking-[-0.055em] text-[#171B24] sm:text-6xl lg:text-7xl">
                Don't just watch the future.
                <span className="mt-2 block text-[#052449]">
                  Predict it.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-lg font-semibold leading-8 text-[#343A44]">
                Explore possibilities. Make predictions. Turn your insights
                into influence.
              </p>
            </div>

            <div className="lg:pb-2">
              <p className="max-w-xl text-base leading-8 text-[#686D76] sm:text-lg sm:leading-9">
                PredictAM is where curious minds, sharp thinkers and
                forecasting enthusiasts come together to predict outcomes,
                discover perspectives and shape conversations around what
                happens next.
              </p>

              <a
                href="#what-is-predictam"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[linear-gradient(110deg,#020D25_0%,#052449_45%,#082F52_75%,#3F6D8F_100%)] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110"
              >
                Start learning
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 border-t border-[#E7E4DC] pt-7 sm:grid-cols-4">
            {[
              { label: 'Learn', value: 'The platform' },
              { label: 'Understand', value: 'Forecasts' },
              { label: 'Discover', value: 'Participation' },
              { label: 'Explore', value: 'Creator access' },
            ].map((item) => (
              <div key={item.label} className="py-3 pr-4">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#858991]">
                  {item.label}
                </p>
                <p className="mt-2 text-sm font-semibold text-[#171B24] sm:text-base">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MAIN READING AREA */}
      <section className="mx-auto grid max-w-[1440px] gap-14 px-5 py-16 sm:px-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-20 lg:px-12 lg:py-24">
        {/* CONTENTS SIDEBAR */}
        <aside className="h-fit lg:sticky lg:top-28">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.17em] text-[#858991]">
            On this page
          </p>

          <nav className="space-y-1">
            {contents.map((item) => (
              <a
                key={item.number}
                href={item.href}
                className="group flex items-start gap-3 rounded-lg px-3 py-3 transition hover:bg-[#F8F8F8]"
              >
                <span className="pt-0.5 font-mono text-[11px] text-[#92969D] group-hover:text-[#052449]">
                  {item.number}
                </span>
                <span className="text-sm font-medium leading-5 text-[#555B65] transition group-hover:text-[#052449]">
                  {item.title}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-10 rounded-2xl border border-[#E7E4DC] bg-[#F8F8F8] p-5">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#052449]">
              <BookOpen size={19} />
            </div>
            <h3 className="text-sm font-bold text-[#171B24]">
              Want the full walkthrough?
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#777C84]">
              Follow the complete guide to understand how PredictAM works,
              from exploring forecasts to building your reputation.
            </p>
            <Link
              to="/how-it-works"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#052449] hover:underline"
            >
              How it works
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </aside>

        {/* ARTICLES */}
        <div className="min-w-0 space-y-24">
          {/* 01 WHAT IS PREDICTAM */}
          <article id="what-is-predictam" className="scroll-mt-28">
            <ArticleHeading
              number="01"
              title="What is PredictAM?"
              description="A place to explore possibilities, share informed perspectives and build a record of your forecasting activity."
            />

            <div className="space-y-5 text-base leading-8 text-[#686D76]">
              <p>
                PredictAM is a creator-driven forecasting ecosystem built on
                Arc. It brings people together around questions about the
                future, giving them a place to explore different possibilities
                and express what they think will happen.
              </p>
              <p>
                From technology and business to sports, science and world
                events, PredictAM makes it possible to discover forecasts
                across different subjects and consider perspectives beyond
                your own.
              </p>
              <p>
                Users can explore forecasts, make YES or NO predictions using
                Participation Credits and follow outcomes as events unfold.
                Approved creators can also publish questions for the
                community.
              </p>
            </div>

            <div className="mt-9 rounded-2xl border border-[#E7E4DC] bg-[#F8F8F8] p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#052449]">
                  <Compass size={20} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#171B24]">
                    The idea behind PredictAM
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#686D76]">
                    The future is full of possibilities. PredictAM gives
                    people a shared space to think about those possibilities,
                    make forecasts and learn from how their expectations
                    compare with real-world outcomes.
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* 02 UNDERSTANDING FORECASTS */}
          <article id="forecasts" className="scroll-mt-28">
            <ArticleHeading
              number="02"
              title="Understanding forecasts"
              description="A forecast is a question about something that may happen, with possible outcomes that can be evaluated when the relevant information becomes available."
            />

            <p className="text-base leading-8 text-[#686D76]">
              Every forecast presents a question. Your task is to consider
              the available information and decide which outcome you believe
              is more likely.
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-[#E7E4DC]">
              <div className="border-b border-[#E7E4DC] bg-[#F8F8F8] px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#858991]">
                  Example forecast
                </p>
              </div>

              <div className="p-5 sm:p-7">
                <h3 className="max-w-2xl text-xl font-bold leading-8 text-[#171B24] sm:text-2xl">
                  Will AI agents become mainstream by 2027?
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#777C84]">
                  Consider the question, research the subject and decide which
                  outcome you believe is more likely.
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#B8E3D6] bg-[#F1FAF6] p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#008563]">
                      YES
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#47534F]">
                      You believe AI agents will become mainstream by 2027.
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#F3C9C9] bg-[#FFF5F5] p-5">
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D33E3E]">
                      NO
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#5C4B4B]">
                      You believe AI agents will not become mainstream by
                      2027.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-6 text-sm leading-7 text-[#777C84]">
              The example above is illustrative. Always read the full
              question and its resolution criteria before submitting a
              forecast.
            </p>
          </article>

          {/* 03 HOW PARTICIPATION WORKS */}
          <article id="participation" className="scroll-mt-28">
            <ArticleHeading
              number="03"
              title="How participation works"
              description="Getting involved starts with exploring the questions that interest you. You do not need creator approval to participate in existing forecasts."
            />

            <div className="mb-8 rounded-2xl border border-[#E7E4DC] bg-[#F8F8F8] p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#052449]">
                  <LockKeyhole size={19} />
                </div>
                <div>
                  <h3 className="font-bold text-[#171B24]">
                    Participation Credits
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#686D76]">
                    To participate, users fund their account with Arc USDC
                    and purchase Participation Credits. These credits are a
                    prepaid, non-transferable platform balance used to
                    participate in forecasts. They are not a cryptocurrency
                    or a tradable token.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-0">
              {participationSteps.map((step, index) => {
                const Icon = step.icon

                return (
                  <div
                    key={step.number}
                    className="relative flex gap-5 border-b border-[#E7E4DC] py-6 last:border-b-0"
                  >
                    <div className="relative flex w-12 shrink-0 justify-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7E4DC] bg-white text-[#052449]">
                        <Icon size={19} />
                      </div>
                      {index !== participationSteps.length - 1 && (
                        <div className="absolute left-1/2 top-12 h-[calc(100%-12px)] w-px -translate-x-1/2 bg-[#E7E4DC]" />
                      )}
                    </div>

                    <div className="flex-1 pt-1">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#92969D]">
                          {step.number}
                        </span>
                        <h3 className="text-base font-bold text-[#171B24]">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-2 max-w-2xl text-sm leading-7 text-[#777C84]">
                        {step.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            <Link
              to="/how-it-works"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(110deg,#020D25_0%,#052449_45%,#082F52_75%,#3F6D8F_100%)] px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Explore how it works
              <ArrowRight size={16} />
            </Link>
          </article>

          {/* 04 CREATOR ACCESS */}
          <article id="creator-access" className="scroll-mt-28">
            <ArticleHeading
              number="04"
              title="Creator access"
              description="PredictAM is built for both people who want to participate and creators who want to bring meaningful questions to the community."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E7E4DC] p-6 sm:p-7">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#F8F8F8] text-[#052449]">
                  <Users size={20} />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#858991]">
                  For participants
                </p>
                <h3 className="mt-3 text-xl font-bold text-[#171B24]">
                  Everyone can participate.
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#777C84]">
                  Anyone can explore existing forecasts, choose YES or NO
                  and submit forecasts using Participation Credits. You do
                  not need to become a creator to take part.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    'Explore forecasts across categories',
                    'Submit YES or NO forecasts',
                    'Follow outcomes and your activity',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#555B65]"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-[#052449]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E7E4DC] bg-[#F8F8F8] p-6 sm:p-7">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#052449]">
                  <BookOpen size={20} />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#858991]">
                  For creators
                </p>
                <h3 className="mt-3 text-xl font-bold text-[#171B24]">
                  Create meaningful forecasts.
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#777C84]">
                  Creators introduce questions, define the conditions for
                  resolving them and help bring new topics into the
                  PredictAM community.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    'Apply for creator access',
                    'Submit questions for review',
                    'Publish after approval',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#555B65]"
                    >
                      <Check
                        size={16}
                        className="mt-0.5 shrink-0 text-[#052449]"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-6 text-sm leading-7 text-[#777C84]">
              Creator access is subject to an application and approval
              process. Being able to participate in forecasts does not
              automatically grant permission to publish them.
            </p>
          </article>

          {/* 05 REPUTATION */}
          <article id="reputation" className="scroll-mt-28">
            <ArticleHeading
              number="05"
              title="Reputation and accountability"
              description="Forecasting is not only about making a prediction. It is also about building a record of how you think and how your forecasts compare with real outcomes."
            />

            <div className="space-y-5 text-base leading-8 text-[#686D76]">
              <p>
                PredictAM is designed to make forecasting activity visible
                over time. As users participate, their activity can contribute
                to a record of their forecasting journey.
              </p>
              <p>
                Reputation is intended to recognise consistency,
                participation and accountability. It gives the community
                more context when discovering contributors and considering
                their perspectives.
              </p>
              <p>
                Reputation points are separate from Participation Credits.
                They are not a cash balance and cannot be transferred,
                redeemed or exchanged for money.
              </p>
            </div>

            <div className="mt-8 rounded-2xl border border-[#E7E4DC] bg-[#F8F8F8] p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#052449]">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-[#171B24]">
                    Reputation is built through activity
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#686D76]">
                    A user's reputation is intended to reflect their
                    contribution and forecasting history, not a promise of
                    financial returns.
                  </p>
                </div>
              </div>
            </div>
          </article>

          {/* 06 PLATFORM PRINCIPLES */}
          <article id="principles" className="scroll-mt-28">
            <ArticleHeading
              number="06"
              title="Platform principles"
              description="A useful forecasting community depends on clear questions, understandable outcomes and responsible participation."
            />

            <div className="divide-y divide-[#E7E4DC] border-y border-[#E7E4DC]">
              {principles.map((principle) => {
                const Icon = principle.icon

                return (
                  <div
                    key={principle.number}
                    className="flex gap-5 py-6"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8F8F8] text-[#052449]">
                      <Icon size={19} />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs text-[#92969D]">
                          {principle.number}
                        </span>
                        <h3 className="font-bold text-[#171B24]">
                          {principle.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-7 text-[#777C84]">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </article>
        </div>
      </section>

      {/* CONTINUE LEARNING */}
      <section className="border-t border-[#E7E4DC] bg-[#F8F8F8]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.17em] text-[#052449]">
                Keep exploring
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#171B24] sm:text-4xl">
                Continue learning.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#777C84]">
                Go deeper into the platform with these learning resources.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Link
              to="/how-it-works"
              className="group rounded-2xl border border-[#E7E4DC] bg-white p-6 transition hover:-translate-y-1 hover:border-[#052449]/30 sm:p-8"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8F8F8] text-[#052449]">
                  <Compass size={21} />
                </div>
                <ArrowUpRight
                  size={20}
                  className="text-[#92969D] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#052449]"
                />
              </div>
              <p className="mt-8 text-xs font-bold uppercase tracking-[0.15em] text-[#858991]">
                Step-by-step guide
              </p>
              <h3 className="mt-2 text-xl font-bold text-[#171B24]">
                How PredictAM works
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#777C84]">
                Understand the full process, from exploring forecasts and
                using Participation Credits to following outcomes.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#052449]">
                Read the walkthrough
                <ArrowRight size={15} />
              </span>
            </Link>

            <Link
              to="/guides"
              className="group rounded-2xl border border-[#E7E4DC] bg-white p-6 transition hover:-translate-y-1 hover:border-[#052449]/30 sm:p-8"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F8F8F8] text-[#052449]">
                  <BookOpen size={21} />
                </div>
                <ArrowUpRight
                  size={20}
                  className="text-[#92969D] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#052449]"
                />
              </div>
              <p className="mt-8 text-xs font-bold uppercase tracking-[0.15em] text-[#858991]">
                Learning resources
              </p>
              <h3 className="mt-2 text-xl font-bold text-[#171B24]">
                Explore the guides
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#777C84]">
                Find useful explanations covering forecasts, participation,
                creator access and reputation.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#052449]">
                Browse the guides
                <ArrowRight size={15} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* APP CTA */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(110deg,#020D25_0%,#052449_45%,#082F52_75%,#3F6D8F_100%)] px-7 py-12 text-white sm:px-12 sm:py-16">
            <div className="relative z-10 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/65">
                Your perspective matters
              </p>
              <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                Ready to explore what happens next?
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Discover forecasts, explore different perspectives and make
                your own predictions on PredictAM.
              </p>
              <Link
                to="/app"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#052449] transition hover:-translate-y-0.5 hover:bg-[#F1F1F1]"
              >
                Explore PredictAM
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full border border-white/10 sm:-right-8 sm:h-[440px] sm:w-[440px]" />
            <div className="pointer-events-none absolute -right-4 -top-12 h-64 w-64 rounded-full border border-white/10 sm:right-16 sm:h-[340px] sm:w-[340px]" />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#E7E4DC] bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <div>
            <Link
              to="/"
              className="text-lg font-extrabold tracking-tight text-[#171B24]"
            >
              PredictAM
            </Link>
            <p className="mt-1 text-xs text-[#92969D]">
              The future is yours to forecast.
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#686D76]">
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
              Open app
            </Link>
          </nav>

          <p className="text-xs text-[#92969D]">
            © {new Date().getFullYear()} PredictAM
          </p>
        </div>
      </footer>
    </main>
  )
}
