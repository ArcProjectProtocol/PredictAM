
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  FileText,
  Lightbulb,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react'

import EducationNavbar from '../components/layout/EducationNavbar'

const guideGroups = [
  {
    id: 'getting-started',
    label: 'Getting started',
    description: 'Learn the fundamentals of participating in PredictAM.',
    guides: [
      {
        number: '01',
        icon: BookOpen,
        title: 'What is PredictAM?',
        description:
          'Understand the purpose of the platform, how forecasts work and what makes PredictAM different.',
        points: [
          'The purpose of a forecasting ecosystem.',
          'How creators and participants work together.',
          'How forecasting reputation fits into the platform.',
        ],
      },
      {
        number: '02',
        icon: Search,
        title: 'Finding forecasts',
        description:
          'Learn how to explore questions and identify forecasts that interest you.',
        points: [
          'Explore different categories.',
          'Read forecast questions carefully.',
          'Review closing dates and criteria.',
        ],
      },
    ],
  },
  {
    id: 'forecasting',
    label: 'Making forecasts',
    description: 'Learn how to make clear and informed predictions.',
    guides: [
      {
        number: '03',
        icon: Target,
        title: 'Understanding YES and NO',
        description:
          'Understand what your selection means and how to interpret the conditions of a forecast.',
        points: [
          'What YES represents.',
          'What NO represents.',
          'Why the exact wording matters.',
        ],
      },
      {
        number: '04',
        icon: TrendingUp,
        title: 'Making informed predictions',
        description:
          'Develop a thoughtful approach to forecasting by reviewing information and evaluating evidence.',
        points: [
          'Research the question.',
          'Consider relevant information.',
          'Avoid relying only on assumptions.',
        ],
      },
    ],
  },
  {
    id: 'creators',
    label: 'For creators',
    description: 'Learn how to create useful and understandable forecasts.',
    guides: [
      {
        number: '05',
        icon: Lightbulb,
        title: 'Writing a good forecast question',
        description:
          'Learn how to write specific questions that participants can understand and evaluate.',
        points: [
          'Ask one clear question.',
          'Define the timeframe.',
          'Avoid vague or subjective wording.',
        ],
      },
      {
        number: '06',
        icon: FileText,
        title: 'Setting resolution criteria',
        description:
          'Make it clear how a forecast will be evaluated and what evidence should determine its outcome.',
        points: [
          'Define YES and NO conditions.',
          'Identify relevant evidence sources.',
          'Make the resolution process understandable.',
        ],
      },
    ],
  },
  {
    id: 'reputation',
    label: 'Reputation and outcomes',
    description: 'Understand how your history and forecast outcomes matter.',
    guides: [
      {
        number: '07',
        icon: ShieldCheck,
        title: 'Understanding your reputation',
        description:
          'Learn why a consistent forecasting history matters and how reputation reflects your activity.',
        points: [
          'Build a history of forecasts.',
          'Learn from resolved questions.',
          'Develop a track record over time.',
        ],
      },
      {
        number: '08',
        icon: Users,
        title: 'Participating in the community',
        description:
          'Understand how creators and participants contribute to a useful forecasting environment.',
        points: [
          'Explore different perspectives.',
          'Respect clearly defined forecast criteria.',
          'Contribute thoughtful questions and predictions.',
        ],
      },
    ],
  },
]

function GuidesPage() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#202923]">
      <EducationNavbar />

      <main>
        {/* PAGE HEADER */}
        <section className="border-b border-[#E7E4DC] bg-[#F8F8F8] px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-24 lg:px-12">
          <div className="mx-auto max-w-[1100px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8D5CC] bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-[1.7px] text-[#052449]">
              <BookOpen size={14} />
              PredictAM learning centre
            </div>

            <h1 className="mt-8 max-w-[850px] text-[42px] font-semibold leading-[1.1] tracking-[-2px] text-[#17231D] sm:text-[60px]">
              Learn how to
              <span className="text-[#052449]"> forecast better.</span>
            </h1>

            <p className="mt-7 max-w-[650px] text-base leading-8 text-[#737B84] sm:text-lg">
              Everything you need to understand PredictAM, make informed
              forecasts, create clear questions and build your forecasting
              reputation.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              {guideGroups.map((group) => (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  className="rounded-full border border-[#E7E4DC] bg-white px-5 py-3 text-xs font-bold text-[#626B75] transition hover:border-[#052449] hover:bg-[#F8F8F8] hover:text-[#052449]"
                >
                  {group.label}
                </a>
              ))}
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#E7E4DC] pt-6 text-xs font-semibold text-[#737B84]">
              <span className="flex items-center gap-2">
                <BookOpen size={15} className="text-[#052449]" />
                8 learning guides
              </span>
              <span className="flex items-center gap-2">
                <Target size={15} className="text-[#052449]" />
                4 learning categories
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#052449]" />
                Beginner friendly
              </span>
            </div>
          </div>
        </section>

        {/* GUIDE COLLECTIONS */}
        <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="mx-auto max-w-[1100px] space-y-20">
            {guideGroups.map((group, groupIndex) => (
              <div
                key={group.id}
                id={group.id}
                className="scroll-mt-28"
              >
                <div className="mb-8 flex flex-col gap-4 border-b border-[#E7E4DC] pb-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="mb-3 text-[11px] font-bold uppercase tracking-[1.8px] text-[#052449]">
                      Section 0{groupIndex + 1}
                    </div>

                    <h2 className="text-2xl font-semibold tracking-tight text-[#17231D] sm:text-[28px]">
                      {group.label}
                    </h2>

                    <p className="mt-2 text-sm leading-7 text-[#737B84]">
                      {group.description}
                    </p>
                  </div>

                  <span className="text-xs font-semibold text-[#89919A]">
                    {group.guides.length} guides
                  </span>
                </div>

                <div className="grid gap-5 md:grid-cols-2">
                  {group.guides.map((guide) => {
                    const Icon = guide.icon

                    return (
                      <article
                        key={guide.number}
                        className="group rounded-[24px] border border-[#E7E4DC] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#C8D1DC] hover:shadow-[0_16px_40px_rgba(2,13,37,0.06)] sm:p-8"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex size-12 items-center justify-center rounded-2xl border border-[#E7E4DC] bg-[#F8F8F8] text-[#052449] transition group-hover:border-[#052449]/20 group-hover:bg-[#052449]/[0.06]">
                            <Icon size={22} />
                          </div>

                          <span className="text-xs font-bold tracking-[1px] text-[#A0A6AD]">
                            GUIDE {guide.number}
                          </span>
                        </div>

                        <h3 className="mt-7 text-xl font-semibold tracking-tight text-[#17231D]">
                          {guide.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-[#737B84]">
                          {guide.description}
                        </p>

                        <div className="mt-6 space-y-3 border-t border-[#ECEAE5] pt-6">
                          {guide.points.map((point) => (
                            <div
                              key={point}
                              className="flex items-start gap-3"
                            >
                              <CheckCircle2
                                size={16}
                                className="mt-0.5 shrink-0 text-[#052449]"
                              />
                              <span className="text-xs leading-6 text-[#737B84]">
                                {point}
                              </span>
                            </div>
                          ))}
                        </div>

                        <div className="mt-7 flex items-center justify-between border-t border-[#ECEAE5] pt-5">
                          <span className="text-xs font-semibold text-[#89919A]">
                            Learning guide
                          </span>

                          <span className="flex items-center gap-2 text-xs font-bold text-[#052449] transition group-hover:gap-3">
                            Explore topic
                            <ArrowUpRight size={15} />
                          </span>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* HELP SECTION */}
        <section className="border-y border-[#E7E4DC] bg-[#F8F8F8] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <div className="flex size-12 items-center justify-center rounded-2xl border border-[#E7E4DC] bg-white text-[#052449]">
                <BookOpen size={22} />
              </div>

              <h2 className="mt-6 text-[30px] font-semibold tracking-[-1px] text-[#17231D] sm:text-[38px]">
                Want to understand the full process?
              </h2>

              <p className="mt-4 max-w-[600px] text-sm leading-7 text-[#737B84]">
                Visit the How It Works page for a step-by-step explanation
                of discovering forecasts, making predictions and building
                your reputation.
              </p>
            </div>

            <Link
              to="/how-it-works"
              className="inline-flex h-12 items-center justify-center gap-3 rounded-full border border-[#D8D5CC] bg-white px-7 text-sm font-bold text-[#052449] transition hover:border-[#052449] hover:bg-[#F1F1F1]"
            >
              How it works
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="arc-section mx-auto max-w-[1100px] overflow-hidden rounded-[28px] px-7 py-14 text-center shadow-[0_24px_48px_-12px_rgba(2,13,37,0.16)] sm:px-12 sm:py-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[2px] text-white/80">
              <BookOpen size={13} />
              Take the next step
            </span>

            <h2 className="mx-auto mt-6 max-w-[650px] text-[32px] font-semibold tracking-[-1px] text-white sm:text-[42px]">
              Put your knowledge into practice.
            </h2>

            <p className="mx-auto mt-4 max-w-[540px] text-sm leading-7 text-white/70">
              Explore the PredictAM application and discover the questions
              the community is forecasting.
            </p>

            <Link
              to="/app"
              className="arc-button mt-8 rounded-full px-8 py-4 text-sm font-bold text-white"
            >
              Enter PredictAM
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#E7E4DC] bg-white px-5 py-8 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1100px] flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-sm font-bold text-[#27313D]">
            Predict<span className="text-[#052449]">AM</span>
          </p>

          <div className="flex flex-wrap gap-5 text-xs font-semibold text-[#737B84]">
            <Link to="/" className="transition hover:text-[#052449]">
              Home
            </Link>
            <Link
              to="/how-it-works"
              className="transition hover:text-[#052449]"
            >
              How it works
            </Link>
            <Link to="/app" className="transition hover:text-[#052449]">
              Open app
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default GuidesPage
