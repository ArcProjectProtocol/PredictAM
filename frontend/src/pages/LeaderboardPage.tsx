import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  ChevronDown,
  Crown,
  Medal,
  Search,
  ShieldCheck,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react'

import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

type Creator = {
  id: number
  name: string
  username: string
  initials: string
  category: string
  reputation: number
  accuracy: number
  resolved: number
  forecasts: number
  change: number
  featured?: boolean
}

const creators: Creator[] = [
  {
    id: 1,
    name: 'Alex Morgan',
    username: '@alexmorgan',
    initials: 'AM',
    category: 'Technology',
    reputation: 9840,
    accuracy: 94.8,
    resolved: 156,
    forecasts: 184,
    change: 2,
    featured: true,
  },
  {
    id: 2,
    name: 'Sarah Chen',
    username: '@sarahchen',
    initials: 'SC',
    category: 'Crypto',
    reputation: 9215,
    accuracy: 91.6,
    resolved: 132,
    forecasts: 159,
    change: 1,
    featured: true,
  },
  {
    id: 3,
    name: 'David Okafor',
    username: '@davidokafor',
    initials: 'DO',
    category: 'Business',
    reputation: 8960,
    accuracy: 89.4,
    resolved: 118,
    forecasts: 143,
    change: -1,
    featured: true,
  },
  {
    id: 4,
    name: 'Emily Carter',
    username: '@emilycarter',
    initials: 'EC',
    category: 'Politics',
    reputation: 8540,
    accuracy: 87.9,
    resolved: 104,
    forecasts: 126,
    change: 3,
  },
  {
    id: 5,
    name: 'Michael Adeyemi',
    username: '@michaeladeyemi',
    initials: 'MA',
    category: 'Sports',
    reputation: 8290,
    accuracy: 86.5,
    resolved: 97,
    forecasts: 121,
    change: 1,
  },
  {
    id: 6,
    name: 'Jessica Lee',
    username: '@jessicalee',
    initials: 'JL',
    category: 'Technology',
    reputation: 7980,
    accuracy: 85.2,
    resolved: 91,
    forecasts: 109,
    change: -2,
  },
  {
    id: 7,
    name: 'Daniel Williams',
    username: '@danwilliams',
    initials: 'DW',
    category: 'Crypto',
    reputation: 7640,
    accuracy: 83.7,
    resolved: 86,
    forecasts: 103,
    change: 2,
  },
  {
    id: 8,
    name: 'Grace Nwosu',
    username: '@gracenwosu',
    initials: 'GN',
    category: 'Business',
    reputation: 7310,
    accuracy: 82.4,
    resolved: 79,
    forecasts: 96,
    change: 1,
  },
  {
    id: 9,
    name: 'Samuel James',
    username: '@samueljames',
    initials: 'SJ',
    category: 'Science',
    reputation: 6980,
    accuracy: 80.8,
    resolved: 73,
    forecasts: 91,
    change: -1,
  },
  {
    id: 10,
    name: 'Olivia Brown',
    username: '@oliviabrown',
    initials: 'OB',
    category: 'Entertainment',
    reputation: 6720,
    accuracy: 79.6,
    resolved: 68,
    forecasts: 84,
    change: 2,
  },
]

const categories = [
  'All creators',
  'Technology',
  'Crypto',
  'Sports',
  'Politics',
  'Business',
  'Science',
  'Entertainment',
]

const formatNumber = (value: number) =>
  new Intl.NumberFormat('en-US').format(value)

function getRankStyle(rank: number) {
  if (rank === 1) {
    return 'bg-[#FFF7DF] text-[#B88728]'
  }

  if (rank === 2) {
    return 'bg-[#F0F2F5] text-[#687386]'
  }

  if (rank === 3) {
    return 'bg-[#F9EEE5] text-[#A96B3D]'
  }

  return 'bg-[#F5F6F7] text-[#667085]'
}

function CreatorAvatar({
  creator,
  size = 'normal',
}: {
  creator: Creator
  size?: 'normal' | 'large'
}) {
  const colors = [
    'bg-[#E8EEF8] text-[#294A78]',
    'bg-[#E9F4EF] text-[#267455]',
    'bg-[#F4EBF8] text-[#80549A]',
    'bg-[#F9EFE5] text-[#A66A36]',
    'bg-[#E9EFF1] text-[#426675]',
  ]

  const color = colors[(creator.id - 1) % colors.length]

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-full font-bold ${
        size === 'large'
          ? 'h-[68px] w-[68px] text-xl'
          : 'h-10 w-10 text-sm'
      } ${color}`}
    >
      {creator.initials}
    </div>
  )
}

function LeaderboardPage() {
  const [activeCategory, setActiveCategory] = useState('All creators')
  const [searchQuery, setSearchQuery] = useState('')
  const [period, setPeriod] = useState('All time')
  const [showPeriodMenu, setShowPeriodMenu] = useState(false)

  const filteredCreators = useMemo(() => {
    return creators
      .filter((creator) => {
        const matchesCategory =
          activeCategory === 'All creators' ||
          creator.category === activeCategory

        const query = searchQuery.toLowerCase().trim()

        const matchesSearch =
          !query ||
          creator.name.toLowerCase().includes(query) ||
          creator.username.toLowerCase().includes(query)

        return matchesCategory && matchesSearch
      })
      .sort((a, b) => b.reputation - a.reputation)
  }, [activeCategory, searchQuery])

  const topCreators = filteredCreators.slice(0, 3)
  const remainingCreators = filteredCreators.slice(3)

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white pb-20">
        {/* Hero */}
        <section className="border-b border-[#E9EAEC] bg-[#FAFAFA]">
          <div className="mx-auto max-w-[1240px] px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mx-auto max-w-3xl text-center"
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E4E8EF] bg-white px-3.5 py-2 text-xs font-semibold text-[#052449] shadow-sm">
                <Trophy size={14} />
                Creator rankings
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-[#020D25] sm:text-5xl">
                The people who see
                <br className="hidden sm:block" /> the future differently.
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#737B87] sm:text-base">
                Discover the creators building a track record of accurate
                forecasts, consistent insight, and trusted perspectives.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <div className="flex items-center gap-2 rounded-full border border-[#E7E9ED] bg-white px-4 py-2.5 text-xs font-medium text-[#596273]">
                  <Users size={15} className="text-[#052449]" />
                  Creator community
                </div>

                <div className="flex items-center gap-2 rounded-full border border-[#E7E9ED] bg-white px-4 py-2.5 text-xs font-medium text-[#596273]">
                  <ShieldCheck size={15} className="text-[#052449]" />
                  Reputation-based rankings
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          {/* Top creators */}
          <section className="py-12 sm:py-16">
            <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#052449]">
                  <Sparkles size={14} />
                  Leading creators
                </div>

                <h2 className="text-2xl font-extrabold tracking-tight text-[#020D25] sm:text-3xl">
                  Top performers
                </h2>

                <p className="mt-2 text-sm text-[#858C97]">
                  The highest-ranked creators by reputation score.
                </p>
              </div>

              <div className="flex items-center gap-2 self-start rounded-lg border border-[#E8EAED] bg-white px-3 py-2 text-xs font-semibold text-[#606978] sm:self-auto">
                <Trophy size={14} className="text-[#B88728]" />
                Top 3 creators
              </div>
            </div>

            {topCreators.length > 0 ? (
              <div className="grid gap-4 md:grid-cols-3">
                {topCreators.map((creator, index) => {
                  const rank = index + 1

                  return (
                    <motion.div
                      key={creator.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08, duration: 0.4 }}
                      className={`relative overflow-hidden rounded-2xl border bg-white p-6 ${
                        rank === 1
                          ? 'border-[#D8C18B] shadow-[0_8px_35px_rgba(2,13,37,0.07)]'
                          : 'border-[#E8EAED]'
                      }`}
                    >
                      {rank === 1 && (
                        <div className="absolute right-0 top-0 rounded-bl-xl bg-[#FFF7DF] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#A77B27]">
                          <span className="flex items-center gap-1.5">
                            <Crown size={12} />
                            Top creator
                          </span>
                        </div>
                      )}

                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold ${getRankStyle(
                            rank,
                          )}`}
                        >
                          #{rank}
                        </div>

                        {rank === 1 ? (
                          <Crown size={20} className="text-[#C49A43]" />
                        ) : (
                          <Medal
                            size={20}
                            className={
                              rank === 2
                                ? 'text-[#9AA4B2]'
                                : 'text-[#B77B50]'
                            }
                          />
                        )}
                      </div>

                      <div className="mt-7 flex items-center gap-4">
                        <CreatorAvatar creator={creator} size="large" />

                        <div className="min-w-0">
                          <h3 className="truncate text-base font-bold text-[#172235]">
                            {creator.name}
                          </h3>
                          <p className="mt-1 truncate text-xs text-[#9299A4]">
                            {creator.username}
                          </p>
                          <span className="mt-2 inline-flex rounded-md bg-[#F3F5F8] px-2 py-1 text-[10px] font-semibold text-[#526078]">
                            {creator.category}
                          </span>
                        </div>
                      </div>

                      <div className="mt-7 border-t border-[#EEF0F2] pt-5">
                        <div className="flex items-end justify-between">
                          <div>
                            <p className="text-[11px] font-medium text-[#9299A4]">
                              Reputation score
                            </p>
                            <p className="mt-1 text-3xl font-extrabold tracking-tight text-[#052449]">
                              {formatNumber(creator.reputation)}
                            </p>
                          </div>

                          <div className="flex items-center gap-1 rounded-md bg-[#EAF6F0] px-2 py-1 text-[11px] font-bold text-[#16835C]">
                            <ArrowUpRight size={13} />
                            Top {rank}
                          </div>
                        </div>

                        <div className="mt-5 grid grid-cols-2 gap-3">
                          <div className="rounded-xl bg-[#F8F9FA] p-3">
                            <p className="text-[10px] text-[#9299A4]">
                              Accuracy
                            </p>
                            <p className="mt-1 text-lg font-bold text-[#172235]">
                              {creator.accuracy}%
                            </p>
                          </div>

                          <div className="rounded-xl bg-[#F8F9FA] p-3">
                            <p className="text-[10px] text-[#9299A4]">
                              Resolved
                            </p>
                            <p className="mt-1 text-lg font-bold text-[#172235]">
                              {creator.resolved}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#DDE1E7] py-12 text-center text-sm text-[#9299A4]">
                No creators found in this category.
              </div>
            )}
          </section>

          {/* Full rankings */}
          <section className="pb-16">
            <div className="mb-7">
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#052449]">
                <Award size={14} />
                Creator rankings
              </div>

              <h2 className="text-2xl font-extrabold tracking-tight text-[#020D25] sm:text-3xl">
                Leaderboard
              </h2>

              <p className="mt-2 text-sm text-[#858C97]">
                Explore creators and see who's building a strong forecasting
                track record.
              </p>
            </div>

            {/* Filters */}
            <div className="mb-5 flex flex-col gap-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative w-full lg:max-w-[320px]">
                  <Search
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9AA1AB]"
                  />

                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search creators..."
                    className="h-11 w-full rounded-xl border border-[#E7E9ED] bg-white pl-10 pr-4 text-sm text-[#172235] outline-none transition placeholder:text-[#A0A6AF] focus:border-[#052449]"
                  />
                </div>

                <div className="relative self-start">
                  <button
                    type="button"
                    onClick={() => setShowPeriodMenu((current) => !current)}
                    className="flex h-11 items-center gap-3 rounded-xl border border-[#E7E9ED] bg-white px-4 text-sm font-semibold text-[#536071] transition hover:border-[#052449]"
                  >
                    {period}
                    <ChevronDown size={15} />
                  </button>

                  {showPeriodMenu && (
                    <div className="absolute right-0 top-12 z-20 min-w-[150px] overflow-hidden rounded-xl border border-[#E7E9ED] bg-white p-1.5 shadow-xl">
                      {['All time', 'This month', 'This week'].map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            setPeriod(item)
                            setShowPeriodMenu(false)
                          }}
                          className={`block w-full rounded-lg px-3 py-2.5 text-left text-xs font-semibold transition ${
                            period === item
                              ? 'bg-[#F0F3F8] text-[#052449]'
                              : 'text-[#687386] hover:bg-[#F7F8FA]'
                          }`}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex gap-2 overflow-x-auto pb-1">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                      activeCategory === category
                        ? 'bg-[#052449] text-white'
                        : 'border border-[#E8EAED] bg-white text-[#737D8C] hover:border-[#AAB7C8] hover:text-[#052449]'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop table */}
            <div className="hidden overflow-hidden rounded-2xl border border-[#E8EAED] bg-white md:block">
              <div className="grid grid-cols-[70px_minmax(200px,1.7fr)_1fr_1fr_1fr_90px] items-center gap-4 border-b border-[#EAECF0] bg-[#FAFBFC] px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-[#9299A4]">
                <span>Rank</span>
                <span>Creator</span>
                <span>Reputation</span>
                <span>Accuracy</span>
                <span>Resolved</span>
                <span>Change</span>
              </div>

              {remainingCreators.length > 0 ? (
                remainingCreators.map((creator, index) => {
                  const rank = index + 4

                  return (
                    <motion.div
                      key={creator.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="grid grid-cols-[70px_minmax(200px,1.7fr)_1fr_1fr_1fr_90px] items-center gap-4 border-b border-[#F0F1F3] px-6 py-5 transition last:border-b-0 hover:bg-[#FAFBFC]"
                    >
                      <div>
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold ${getRankStyle(
                            rank,
                          )}`}
                        >
                          {rank}
                        </span>
                      </div>

                      <div className="flex min-w-0 items-center gap-3">
                        <CreatorAvatar creator={creator} />

                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#172235]">
                            {creator.name}
                          </p>
                          <p className="mt-1 text-xs text-[#9299A4]">
                            {creator.username}
                          </p>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-bold text-[#052449]">
                          {formatNumber(creator.reputation)}
                        </p>
                        <p className="mt-1 text-[10px] text-[#9299A4]">
                          Reputation points
                        </p>
                      </div>

                      <p className="text-sm font-semibold text-[#263449]">
                        {creator.accuracy}%
                      </p>

                      <p className="text-sm font-semibold text-[#263449]">
                        {creator.resolved}
                      </p>

                      <div
                        className={`flex items-center gap-1 text-xs font-bold ${
                          creator.change > 0
                            ? 'text-[#16835C]'
                            : creator.change < 0
                              ? 'text-[#D14C4C]'
                              : 'text-[#9299A4]'
                        }`}
                      >
                        {creator.change > 0 ? (
                          <ArrowUpRight size={14} />
                        ) : creator.change < 0 ? (
                          <ArrowDown size={14} />
                        ) : null}
                        {creator.change > 0
                          ? `+${creator.change}`
                          : creator.change}
                      </div>
                    </motion.div>
                  )
                })
              ) : (
                <div className="px-6 py-12 text-center text-sm text-[#9299A4]">
                  No more creators to display.
                </div>
              )}
            </div>

            {/* Mobile list */}
            <div className="space-y-3 md:hidden">
              {filteredCreators.length > 0 ? (
                filteredCreators.map((creator, index) => {
                  const rank = index + 1

                  return (
                    <div
                      key={creator.id}
                      className="rounded-2xl border border-[#E8EAED] bg-white p-4"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${getRankStyle(
                            rank,
                          )}`}
                        >
                          {rank}
                        </span>

                        <CreatorAvatar creator={creator} />

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold text-[#172235]">
                            {creator.name}
                          </p>
                          <p className="mt-1 text-xs text-[#9299A4]">
                            {creator.username}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-sm font-extrabold text-[#052449]">
                            {formatNumber(creator.reputation)}
                          </p>
                          <p className="mt-1 text-[10px] text-[#9299A4]">
                            Reputation
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#EEF0F2] pt-4">
                        <div>
                          <p className="text-[10px] text-[#9299A4]">
                            Accuracy
                          </p>
                          <p className="mt-1 text-sm font-bold text-[#263449]">
                            {creator.accuracy}%
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] text-[#9299A4]">
                            Resolved
                          </p>
                          <p className="mt-1 text-sm font-bold text-[#263449]">
                            {creator.resolved}
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] text-[#9299A4]">
                            Forecasts
                          </p>
                          <p className="mt-1 text-sm font-bold text-[#263449]">
                            {creator.forecasts}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                })
              ) : (
                <div className="rounded-2xl border border-dashed border-[#DDE1E7] py-12 text-center text-sm text-[#9299A4]">
                  No creators match your search.
                </div>
              )}
            </div>

            <p className="mt-5 text-center text-[11px] text-[#A0A6AF]">
              Rankings shown use illustrative sample data. Reputation scores
              will be connected to the PredictAM reputation system.
            </p>
          </section>

          {/* Bottom CTA */}
          <section className="mb-16 overflow-hidden rounded-2xl bg-[#020D25] px-6 py-10 sm:px-10 sm:py-12">
            <div className="flex flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#A9BDD5]">
                  <Sparkles size={14} />
                  Your track record starts here
                </div>

                <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Ready to build your reputation?
                </h2>

                <p className="mt-3 text-sm leading-6 text-[#B7C3D3]">
                  Create thoughtful forecasts, share your perspective, and
                  build a track record people can follow.
                </p>
              </div>

              <Link
                to="/explore"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-[#052449] transition hover:bg-[#EAF0F7]"
              >
                Explore forecasts
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  )
}

export default LeaderboardPage