
import { useEffect, useMemo, useState } from 'react'
import type { ElementType } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'motion/react'
import {
  Search,
  SlidersHorizontal,
  Bookmark,
  Clock3,
  Users,
  X,
  ArrowUpRight,
  Flame,
  LayoutGrid,
  Sparkles,
  Bitcoin,
  Trophy,
  BriefcaseBusiness,
  FlaskConical,
  Leaf,
  Film,
  Cpu,
  Menu,
  Activity,
  ArrowRight,
  Layers3,
  CircleHelp,
  Coins,
  TrendingUp,
  Globe2,
} from 'lucide-react'

import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

import { forecasts } from '../data/forecasts'

type SortMode = 'trending' | 'latest'

type CryptoAsset = {
  id: string
  name: string
  symbol: string
  icon: string
  color: string
  keywords: string[]
}

type CategoryTopic = {
  label: string
  keywords: string[]
}

const CRYPTO_ASSETS: CryptoAsset[] = [
  {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    icon: '₿',
    color: '#F7931A',
    keywords: ['bitcoin', 'btc'],
  },
  {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    icon: 'Ξ',
    color: '#8B9EFF',
    keywords: ['ethereum', 'ether', 'eth'],
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    icon: '◎',
    color: '#A78BFA',
    keywords: ['solana', 'sol'],
  },
  {
    id: 'xrp',
    name: 'XRP',
    symbol: 'XRP',
    icon: '✕',
    color: '#94A3B8',
    keywords: ['xrp', 'ripple'],
  },
  {
    id: 'bnb',
    name: 'BNB',
    symbol: 'BNB',
    icon: '◆',
    color: '#F0B90B',
    keywords: ['bnb', 'binance coin'],
  },
]

const CATEGORY_SLUGS: Record<string, string> = {
  'AI & Technology': 'ai-technology',
  'Crypto & Finance': 'crypto',
  Sports: 'sports',
  'Politics & World': 'politics',
  Business: 'business',
  Science: 'science',
  Technology: 'technology',
  Environment: 'environment',
  Entertainment: 'entertainment',
}

const SLUG_CATEGORIES: Record<string, string> = Object.fromEntries(
  Object.entries(CATEGORY_SLUGS).map(([category, slug]) => [
    slug,
    category,
  ]),
)

const CATEGORY_TOPICS: Record<string, CategoryTopic[]> = {
  'AI & Technology': [
    {
      label: 'Artificial Intelligence',
      keywords: ['artificial intelligence', 'ai', 'ai agents'],
    },
    {
      label: 'AI Agents',
      keywords: ['ai agent', 'ai agents', 'agents'],
    },
    {
      label: 'Machine Learning',
      keywords: ['machine learning', 'ml'],
    },
    {
      label: 'Robotics',
      keywords: ['robot', 'robotics'],
    },
    {
      label: 'Innovation',
      keywords: ['innovation', 'technology'],
    },
  ],
  'Crypto & Finance': [
    {
      label: 'Bitcoin',
      keywords: ['bitcoin', 'btc'],
    },
    {
      label: 'Ethereum',
      keywords: ['ethereum', 'ether', 'eth'],
    },
    {
      label: 'DeFi',
      keywords: ['defi', 'decentralized finance'],
    },
    {
      label: 'Stablecoins',
      keywords: ['stablecoin', 'stablecoins', 'usdc', 'usdt'],
    },
    {
      label: 'Blockchain',
      keywords: ['blockchain', 'web3'],
    },
  ],
  Sports: [
    {
      label: 'Football',
      keywords: ['football', 'soccer', 'premier league', 'champions league'],
    },
    {
      label: 'Basketball',
      keywords: ['basketball', 'nba'],
    },
    {
      label: 'Tennis',
      keywords: ['tennis', 'wimbledon', 'atp', 'wta'],
    },
    {
      label: 'Combat Sports',
      keywords: ['boxing', 'ufc', 'mma'],
    },
    {
      label: 'Other Sports',
      keywords: ['sports', 'golf', 'cricket', 'formula 1', 'f1'],
    },
  ],
  'Politics & World': [
    {
      label: 'Elections',
      keywords: ['election', 'president', 'presidential'],
    },
    {
      label: 'World Affairs',
      keywords: ['world', 'global', 'international'],
    },
    {
      label: 'Government',
      keywords: ['government', 'congress', 'parliament'],
    },
    {
      label: 'Policy',
      keywords: ['policy', 'law', 'regulation'],
    },
  ],
  Business: [
    {
      label: 'Companies',
      keywords: ['company', 'companies', 'corporate'],
    },
    {
      label: 'Startups',
      keywords: ['startup', 'startups'],
    },
    {
      label: 'Economy',
      keywords: ['economy', 'economic', 'inflation', 'gdp'],
    },
    {
      label: 'Markets',
      keywords: ['market', 'stock', 'stocks', 'shares'],
    },
  ],
  Science: [
    {
      label: 'Space',
      keywords: ['space', 'nasa', 'moon', 'mars', 'planet'],
    },
    {
      label: 'Research',
      keywords: ['research', 'scientific', 'discovery'],
    },
    {
      label: 'Biology',
      keywords: ['biology', 'biological', 'genetics'],
    },
    {
      label: 'Health Research',
      keywords: ['health', 'medical', 'medicine'],
    },
  ],
  Technology: [
    {
      label: 'Software',
      keywords: ['software', 'app', 'application'],
    },
    {
      label: 'Robotics',
      keywords: ['robot', 'robotics'],
    },
    {
      label: 'Digital Trends',
      keywords: ['digital', 'internet', 'online'],
    },
    {
      label: 'Consumer Tech',
      keywords: ['device', 'smartphone', 'computer'],
    },
  ],
  Environment: [
    {
      label: 'Climate',
      keywords: ['climate', 'global warming'],
    },
    {
      label: 'Energy',
      keywords: ['energy', 'renewable', 'solar', 'wind'],
    },
    {
      label: 'Nature',
      keywords: ['nature', 'wildlife', 'forest'],
    },
    {
      label: 'Sustainability',
      keywords: ['sustainability', 'sustainable', 'emissions'],
    },
  ],
  Entertainment: [
    {
      label: 'Movies & TV',
      keywords: ['movie', 'film', 'tv', 'series', 'box office'],
    },
    {
      label: 'Music',
      keywords: ['music', 'album', 'artist', 'song'],
    },
    {
      label: 'Gaming',
      keywords: ['gaming', 'game', 'video game'],
    },
    {
      label: 'Culture',
      keywords: ['culture', 'celebrity', 'entertainment'],
    },
  ],
}

type SidebarProps = {
  activeCategory: string
  selectedTopic: string | null
  savedOnly: boolean
  savedCount: number
  sortMode: SortMode
  onTopicChange: (topic: string) => void
  onSavedChange: () => void
  onSortChange: (mode: SortMode) => void
  onClose?: () => void
}

const YES_COLOR = '#00D6A0'
const NO_COLOR = '#EF4444'

const categoryIcons: Record<string, ElementType> = {
  All: LayoutGrid,
  'AI & Technology': Cpu,
  'Crypto & Finance': Bitcoin,
  Sports: Trophy,
  'Politics & World': Globe2,
  Business: BriefcaseBusiness,
  Science: FlaskConical,
  Technology: Cpu,
  Environment: Leaf,
  Entertainment: Film,
}

const preferredCategories = [
  'All',
  'AI & Technology',
  'Crypto & Finance',
  'Sports',
  'Politics & World',
  'Business',
  'Science',
  'Technology',
  'Environment',
  'Entertainment',
]

function SidebarContent({
  activeCategory,
  selectedTopic,
  savedOnly,
  savedCount,
  sortMode,
  onTopicChange,
  onSavedChange,
  onSortChange,
  onClose,
}: SidebarProps) {
  const categoryTopics = CATEGORY_TOPICS[activeCategory] || []

  return (
    <div className="flex h-full flex-col">
      <div className="mb-6 flex items-center justify-between px-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--text)] opacity-50">
            Discover
          </p>
          <h2 className="mt-1 text-sm font-bold text-[var(--text-h)]">
            Markets
          </h2>
        </div>

        {onClose && (
          <button
            type="button"
            aria-label="Close navigation"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[var(--text)] transition hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]"
          >
            <X size={19} />
          </button>
        )}
      </div>

      <div className="mb-2 mt-7 flex items-center justify-between px-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] opacity-50">
          Your space
        </p>
      </div>

      <button
        type="button"
        onClick={onSavedChange}
        className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left transition ${
          savedOnly
            ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
            : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
        }`}
      >
        <Bookmark size={17} />
        <span className="flex-1 text-xs font-semibold">Saved markets</span>
        <span className="rounded-md bg-[var(--code-bg)] px-2 py-1 text-[10px] font-bold text-[var(--text)]">
          {savedCount}
        </span>
      </button>

      <div className="mb-2 mt-7 px-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] opacity-50">
          Sort markets
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 px-1">
        <button
          type="button"
          onClick={() => onSortChange('trending')}
          className={`flex items-center justify-center gap-2 rounded-xl px-2 py-2.5 text-[11px] font-semibold transition ${
            sortMode === 'trending'
              ? 'bg-[var(--social-bg)] text-[var(--text-h)] ring-1 ring-[var(--border)]'
              : 'text-[var(--text)] hover:bg-[var(--social-bg)]'
          }`}
        >
          <Flame size={14} />
          Trending
        </button>

        <button
          type="button"
          onClick={() => onSortChange('latest')}
          className={`flex items-center justify-center gap-2 rounded-xl px-2 py-2.5 text-[11px] font-semibold transition ${
            sortMode === 'latest'
              ? 'bg-[var(--social-bg)] text-[var(--text-h)] ring-1 ring-[var(--border)]'
              : 'text-[var(--text)] hover:bg-[var(--social-bg)]'
          }`}
        >
          <Clock3 size={14} />
          Latest
        </button>
      </div>

      {categoryTopics.length > 0 && !savedOnly && (
        <div className="mt-7">
          <div className="mb-3 flex items-center justify-between px-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] opacity-50">
              Popular topics
            </p>
          </div>

          <div className="flex flex-wrap gap-2 px-2">
            {categoryTopics.map((topic) => (
              <button
                key={topic.label}
                type="button"
                onClick={() => onTopicChange(topic.label)}
                className={`rounded-lg border px-2.5 py-2 text-[10px] font-semibold transition ${
                  selectedTopic === topic.label
                    ? 'border-[var(--accent)]/40 bg-[var(--accent-bg)] text-[var(--accent)]'
                    : 'border-[var(--border)] text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                }`}
              >
                {topic.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-auto pt-8">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-4">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-bg)] text-[var(--accent)]">
            <Sparkles size={18} />
          </div>

          <h3 className="text-xs font-bold text-[var(--text-h)]">
            Your insight matters
          </h3>

          <p className="mt-1.5 text-[10px] leading-relaxed text-[var(--text)]">
            Explore questions, make forecasts, and build a track record
            through evidence-backed insights.
          </p>

          <Link
            to="/create"
            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-3 py-2.5 text-[10px] font-bold text-[#06120D] transition hover:brightness-110"
          >
            Create a forecast
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  )
}

type ForecastItem = (typeof forecasts)[number]

function getForecastDate(forecast: ForecastItem) {
  const timestamp = new Date(forecast.deadline).getTime()
  return Number.isNaN(timestamp) ? 0 : timestamp
}

function getForecastText(forecast: ForecastItem) {
  return `${forecast.question} ${forecast.category} ${forecast.creator}`.toLowerCase()
}

function getTimeRemaining(deadline: string) {
  const difference = new Date(deadline).getTime() - Date.now()

  if (Number.isNaN(difference)) return 'Time not set'
  if (difference <= 0) return 'Ended'

  const days = Math.floor(difference / (1000 * 60 * 60 * 24))
  const hours = Math.floor(
    (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  )

  if (days > 0) return `${days}d ${hours}h left`

  const minutes = Math.floor(
    (difference % (1000 * 60 * 60)) / (1000 * 60),
  )

  if (hours > 0) return `${hours}h ${minutes}m left`

  return `${minutes}m left`
}

function ForecastCard({
  forecast,
  saved,
  onToggleSave,
  featured = false,
}: {
  forecast: ForecastItem
  saved: boolean
  onToggleSave: (id: number) => void
  featured?: boolean
}) {
  const navigate = useNavigate()
  const yes = Math.max(0, Math.min(100, forecast.yesPercentage))
  const no = 100 - yes
  const analysisPath = `/explore/forecast/${forecast.id}`

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className={`group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] transition hover:border-[var(--accent)]/30 hover:shadow-[0_14px_45px_rgba(0,0,0,0.18)] ${
        featured ? 'lg:grid lg:grid-cols-[1.1fr_0.9fr]' : ''
      }`}
    >
      <div className={`relative ${featured ? 'min-h-[220px]' : 'h-40'}`}>
        <img
          src={forecast.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#07100C] via-[#07100C]/35 to-transparent" />

        <div className="absolute left-4 top-4 flex items-center gap-2">
          <span className="rounded-lg border border-white/10 bg-black/45 px-2.5 py-1.5 text-[10px] font-bold text-white backdrop-blur-md">
            {forecast.category}
          </span>

          {featured && (
            <span className="flex items-center gap-1 rounded-lg border border-[var(--accent)]/30 bg-[#06251B]/80 px-2.5 py-1.5 text-[10px] font-bold text-[var(--accent)] backdrop-blur-md">
              <Sparkles size={11} />
              Featured
            </span>
          )}
        </div>

        <button
          type="button"
          aria-label={saved ? 'Remove saved market' : 'Save market'}
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()
            onToggleSave(forecast.id)
          }}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-black/45 text-white backdrop-blur-md transition hover:bg-black/70"
        >
          <Bookmark
            size={16}
            fill={saved ? YES_COLOR : 'none'}
            color={saved ? YES_COLOR : 'currentColor'}
          />
        </button>

        <div className="absolute bottom-4 left-4 right-4">
          <p className="mb-2 flex items-center gap-2 text-[10px] font-medium text-white/65">
            <span className="flex items-center gap-1">
              <Users size={12} />
              {forecast.participants.toLocaleString()} forecasts
            </span>
            <span className="h-1 w-1 rounded-full bg-white/40" />
            <span className="flex items-center gap-1">
              <Clock3 size={12} />
              {getTimeRemaining(forecast.deadline)}
            </span>
          </p>

          <Link
            to={analysisPath}
            className={`block font-bold leading-snug text-white transition group-hover:text-[var(--accent)] ${
              featured ? 'text-xl sm:text-2xl' : 'text-base'
            }`}
          >
            {forecast.question}
          </Link>
        </div>
      </div>

      <div className={`p-4 ${featured ? 'flex flex-col justify-center p-5 lg:p-6' : ''}`}>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text)] opacity-55">
            Current sentiment
          </span>
          <span className="text-[10px] text-[var(--text)]">
            by {forecast.creator}
          </span>
        </div>

        <div className="mb-2 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => navigate(analysisPath, { state: { selectedSide: 'YES' } })}
            aria-label={`View analysis and select YES for ${forecast.question}`}
            className="group/yes rounded-xl border border-[#00D6A0]/20 bg-[#00D6A0]/[0.06] p-3 text-left transition hover:border-[#00D6A0]/60 hover:bg-[#00D6A0]/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D6A0]"
          >
            <span className="block text-[10px] font-bold text-[#00D6A0]">
              YES
            </span>
            <span className="mt-0.5 block text-2xl font-black tabular-nums text-[#00D6A0] transition group-hover/yes:scale-105">
              {yes}%
            </span>
            <span className="mt-1 block text-[9px] font-semibold text-[#00D6A0]/65">
              View YES analysis
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate(analysisPath, { state: { selectedSide: 'NO' } })}
            aria-label={`View analysis and select NO for ${forecast.question}`}
            className="group/no rounded-xl border border-[#EF4444]/20 bg-[#EF4444]/[0.06] p-3 text-right transition hover:border-[#EF4444]/60 hover:bg-[#EF4444]/[0.12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF4444]"
          >
            <span className="block text-[10px] font-bold text-[#EF4444]">
              NO
            </span>
            <span className="mt-0.5 block text-2xl font-black tabular-nums text-[#EF4444] transition group-hover/no:scale-105">
              {no}%
            </span>
            <span className="mt-1 block text-[9px] font-semibold text-[#EF4444]/65">
              View NO analysis
            </span>
          </button>
        </div>

        <div className="flex h-2 overflow-hidden rounded-full bg-[var(--border)]">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${yes}%`,
              backgroundColor: YES_COLOR,
            }}
          />
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${no}%`,
              backgroundColor: NO_COLOR,
            }}
          />
        </div>

        <Link
          to={analysisPath}
          className="mt-5 flex items-center justify-between rounded-xl border border-[var(--border)] px-3.5 py-3 text-xs font-bold text-[var(--text-h)] transition hover:border-[var(--accent)]/40 hover:bg-[var(--accent-bg)] hover:text-[var(--accent)]"
        >
          View analysis
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </motion.article>
  )
}

export default function ExplorePage() {
  const { categorySlug } = useParams()
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null)
  const [selectedCrypto, setSelectedCrypto] = useState<string | null>(null)
  const [savedOnly, setSavedOnly] = useState(false)
  const [savedMarkets, setSavedMarkets] = useState<number[]>([])
  const [sortMode, setSortMode] = useState<SortMode>('trending')
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const activeCategory = categorySlug
    ? SLUG_CATEGORIES[categorySlug] || 'All'
    : 'All'

  useEffect(() => {
    setSelectedTopic(null)
    setSavedOnly(false)
    setSearch('')

    if (categorySlug !== 'crypto') {
      setSelectedCrypto(null)
    }

    setMobileSidebarOpen(false)
  }, [categorySlug])

  const categories = useMemo(() => {
    const available = Array.from(
      new Set(forecasts.map((forecast) => forecast.category)),
    )

    return [
      'All',
      ...preferredCategories.filter(
        (category) =>
          category !== 'All' && available.includes(category),
      ),
      ...available.filter(
        (category) => !preferredCategories.includes(category),
      ),
    ]
  }, [])

  const categoryForecasts = useMemo(() => {
    if (activeCategory === 'All') return forecasts

    if (activeCategory === 'Crypto & Finance') {
      return forecasts.filter((forecast) =>
        ['Crypto & Finance', 'Crypto', 'Finance'].includes(
          forecast.category,
        ),
      )
    }

    return forecasts.filter(
      (forecast) => forecast.category === activeCategory,
    )
  }, [activeCategory])

  const filteredForecasts = useMemo(() => {
    let result = [...categoryForecasts]

    if (savedOnly) {
      result = result.filter((forecast) =>
        savedMarkets.includes(forecast.id),
      )
    }

    if (selectedTopic) {
      const topic = (
        CATEGORY_TOPICS[activeCategory] || []
      ).find((item) => item.label === selectedTopic)

      if (topic) {
        result = result.filter((forecast) => {
          const content = getForecastText(forecast)

          return topic.keywords.some((keyword) =>
            content.includes(keyword.toLowerCase()),
          )
        })
      }
    }

    if (selectedCrypto) {
      const asset = CRYPTO_ASSETS.find(
        (item) => item.id === selectedCrypto,
      )

      if (asset) {
        result = result.filter((forecast) => {
          const content = getForecastText(forecast)

          return asset.keywords.some((keyword) =>
            content.includes(keyword.toLowerCase()),
          )
        })
      }
    }

    if (search.trim()) {
      const query = search.toLowerCase().trim()

      result = result.filter((forecast) =>
        getForecastText(forecast).includes(query),
      )
    }

    if (sortMode === 'trending') {
      result.sort((a, b) => b.participants - a.participants)
    } else {
      result.sort(
        (a, b) => getForecastDate(b) - getForecastDate(a),
      )
    }

    return result
  }, [
    categoryForecasts,
    savedOnly,
    savedMarkets,
    selectedTopic,
    selectedCrypto,
    search,
    sortMode,
    activeCategory,
  ])

  const discoveryForecasts = useMemo(
    () =>
      [...categoryForecasts]
        .sort((a, b) => b.participants - a.participants)
        .slice(0, 4),
    [categoryForecasts],
  )

  const discoveryCategories = useMemo(() => {
    return categories
      .filter((category) => category !== 'All')
      .map((category) => ({
        name: category,
        count:
          category === 'Crypto & Finance'
            ? forecasts.filter((forecast) =>
                ['Crypto & Finance', 'Crypto', 'Finance'].includes(
                  forecast.category,
                ),
              ).length
            : forecasts.filter(
                (forecast) => forecast.category === category,
              ).length,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6)
  }, [categories])

  const showFeatured =
    !savedOnly &&
    !search.trim() &&
    !selectedTopic &&
    !selectedCrypto &&
    filteredForecasts.length > 0

  const featuredForecast = showFeatured
    ? filteredForecasts[0]
    : null

  const marketForecasts = showFeatured
    ? filteredForecasts.slice(1)
    : filteredForecasts

  const toggleSaved = (id: number) => {
    setSavedMarkets((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )
  }

  const changeCategory = (category: string) => {
    setSelectedTopic(null)
    setSelectedCrypto(null)
    setSavedOnly(false)
    setSearch('')
    setMobileSidebarOpen(false)

    if (category === 'All') {
      navigate('/explore')
      return
    }

    const slug =
      CATEGORY_SLUGS[category] ||
      category.toLowerCase().replace(/[^a-z0-9]+/g, '-')

    navigate(`/explore/${slug}`)
  }

  const changeTopic = (topic: string) => {
    setSelectedTopic((current) =>
      current === topic ? null : topic,
    )
    setSelectedCrypto(null)
    setSavedOnly(false)
  }

  const changeCrypto = (assetId: string) => {
    setSelectedCrypto((current) =>
      current === assetId ? null : assetId,
    )
    setSelectedTopic(null)
    setSavedOnly(false)
  }

  const clearFilters = () => {
    setSearch('')
    setSelectedTopic(null)
    setSelectedCrypto(null)
    setSavedOnly(false)
    setSortMode('trending')

    if (activeCategory !== 'All') {
      navigate('/explore')
    }
  }

  const sidebarProps: SidebarProps = {
    activeCategory,
    selectedTopic,
    savedOnly,
    savedCount: savedMarkets.length,
    sortMode,
    onTopicChange: changeTopic,
    onSavedChange: () => {
      setSavedOnly((current) => !current)
      setSelectedTopic(null)
      setSelectedCrypto(null)
      setMobileSidebarOpen(false)
    },
    onSortChange: setSortMode,
    onClose: () => setMobileSidebarOpen(false),
  }

  const activeCrypto = CRYPTO_ASSETS.find(
    (asset) => asset.id === selectedCrypto,
  )

  const activeFilters =
    Boolean(search.trim()) ||
    Boolean(selectedTopic) ||
    Boolean(selectedCrypto) ||
    savedOnly

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Navbar />

      <main className="mx-auto max-w-[1600px] px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              PredictAM discovery
            </div>

            <h1 className="text-3xl font-black tracking-tight text-[var(--text-h)] sm:text-4xl">
              Explore forecasts
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text)]">
              Discover questions shaping the future. Explore different
              perspectives and build your forecasting reputation.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] px-4 py-3 sm:flex">
              <Activity size={16} className="text-[var(--accent)]" />
              <div>
                <p className="text-[10px] text-[var(--text)]">
                  Available forecasts
                </p>
                <p className="text-sm font-bold text-[var(--text-h)]">
                  {forecasts.length}
                </p>
              </div>
            </div>

            <Link
              to="/create"
              className="flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 text-xs font-bold text-[#06120D] transition hover:brightness-110"
            >
              Create forecast
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className="mb-7 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-3 sm:p-4">
          <div className="flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text)] opacity-50"
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') setSearch('')
                }}
                placeholder="Search forecasts, topics, or creators..."
                className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] pl-11 pr-11 text-sm text-[var(--text-h)] outline-none transition placeholder:text-[var(--text)]/40 focus:border-[var(--accent)]/50"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--text)] transition hover:text-[var(--text-h)]"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 text-xs font-bold text-[var(--text-h)] transition hover:bg-[var(--social-bg)] xl:hidden"
            >
              <Menu size={16} />
              Browse categories
            </button>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {categories.map((category) => {
              const Icon = categoryIcons[category] || Layers3
              const selected = activeCategory === category

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => changeCategory(category)}
                  className={`flex shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2.5 text-[11px] font-semibold transition ${
                    selected
                      ? 'border-[var(--accent)]/30 bg-[var(--accent-bg)] text-[var(--accent)]'
                      : 'border-[var(--border)] text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                  }`}
                >
                  <Icon size={14} />
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[220px_minmax(0,1fr)_260px]">
          <aside className="hidden xl:block">
            <div className="sticky top-24 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-3">
              <SidebarContent {...sidebarProps} onClose={undefined} />

              {activeCategory === 'Crypto & Finance' && (
                <div className="mt-7 border-t border-[var(--border)] pt-5">
                  <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] opacity-50">
                    Crypto assets
                  </p>

                  <div className="space-y-1">
                    {CRYPTO_ASSETS.map((asset) => (
                      <button
                        key={asset.id}
                        type="button"
                        onClick={() => changeCrypto(asset.id)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                          selectedCrypto === asset.id
                            ? 'bg-[var(--accent-bg)]'
                            : 'hover:bg-[var(--social-bg)]'
                        }`}
                      >
                        <span
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-sm font-bold"
                          style={{
                            color: asset.color,
                            backgroundColor: `${asset.color}18`,
                          }}
                        >
                          {asset.icon}
                        </span>

                        <span className="flex-1 text-xs font-semibold text-[var(--text-h)]">
                          {asset.name}
                        </span>

                        <span className="text-[10px] text-[var(--text)]">
                          {asset.symbol}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>

          <AnimatePresence>
            {mobileSidebarOpen && (
              <>
                <motion.button
                  type="button"
                  aria-label="Close category menu"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setMobileSidebarOpen(false)}
                  className="fixed inset-0 z-40 bg-black/70 xl:hidden"
                />

                <motion.aside
                  initial={{ x: '-100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '-100%' }}
                  transition={{ type: 'spring', damping: 28 }}
                  className="fixed inset-y-0 left-0 z-50 w-[300px] max-w-[85vw] overflow-y-auto border-r border-[var(--border)] bg-[var(--bg)] p-4 xl:hidden"
                >
                  <SidebarContent {...sidebarProps} />

                  {activeCategory === 'Crypto & Finance' && (
                    <div className="mt-7 border-t border-[var(--border)] pt-5">
                      <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] opacity-50">
                        Crypto assets
                      </p>

                      {CRYPTO_ASSETS.map((asset) => (
                        <button
                          key={asset.id}
                          type="button"
                          onClick={() => {
                            changeCrypto(asset.id)
                            setMobileSidebarOpen(false)
                          }}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left hover:bg-[var(--social-bg)]"
                        >
                          <span
                            style={{ color: asset.color }}
                            className="text-lg font-bold"
                          >
                            {asset.icon}
                          </span>
                          <span className="text-xs font-semibold text-[var(--text-h)]">
                            {asset.name}
                          </span>
                          <span className="ml-auto text-[10px] text-[var(--text)]">
                            {asset.symbol}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </motion.aside>
              </>
            )}
          </AnimatePresence>

          <section className="min-w-0">
            <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-4">
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-bg)] text-[var(--accent)]">
                  <Layers3 size={16} />
                </div>
                <p className="text-[10px] text-[var(--text)]">
                  Available forecasts
                </p>
                <p className="mt-1 text-xl font-black text-[var(--text-h)]">
                  {filteredForecasts.length}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-4">
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#00D6A0]/10 text-[#00D6A0]">
                  <Users size={16} />
                </div>
                <p className="text-[10px] text-[var(--text)]">
                  Community forecasts
                </p>
                <p className="mt-1 text-xl font-black text-[var(--text-h)]">
                  {filteredForecasts
                    .reduce(
                      (total, forecast) =>
                        total + forecast.participants,
                      0,
                    )
                    .toLocaleString()}
                </p>
              </div>

              <div className="col-span-2 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-4 sm:col-span-1">
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg bg-[#F7931A]/10 text-[#F7931A]">
                  <TrendingUp size={16} />
                </div>
                <p className="text-[10px] text-[var(--text)]">
                  Discovery mode
                </p>
                <p className="mt-1 text-xl font-black text-[var(--text-h)]">
                  {sortMode === 'trending' ? 'Trending' : 'Latest'}
                </p>
              </div>
            </div>

            {(activeFilters || activeCategory !== 'All') && (
              <div className="mb-5 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-[10px] font-semibold text-[var(--text)]">
                  Showing:
                </span>

                {activeCategory !== 'All' && (
                  <span className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-2.5 py-1.5 text-[10px] font-semibold text-[var(--text-h)]">
                    {activeCategory}
                  </span>
                )}

                {selectedTopic && (
                  <span className="rounded-lg border border-[var(--accent)]/20 bg-[var(--accent-bg)] px-2.5 py-1.5 text-[10px] font-semibold text-[var(--accent)]">
                    {selectedTopic}
                  </span>
                )}

                {activeCrypto && (
                  <span className="rounded-lg border border-[var(--accent)]/20 bg-[var(--accent-bg)] px-2.5 py-1.5 text-[10px] font-semibold text-[var(--accent)]">
                    {activeCrypto.name}
                  </span>
                )}

                {savedOnly && (
                  <span className="rounded-lg border border-[var(--accent)]/20 bg-[var(--accent-bg)] px-2.5 py-1.5 text-[10px] font-semibold text-[var(--accent)]">
                    Saved markets
                  </span>
                )}

                {search.trim() && (
                  <span className="rounded-lg border border-[var(--border)] bg-[var(--card-bg)] px-2.5 py-1.5 text-[10px] text-[var(--text-h)]">
                    Search: {search}
                  </span>
                )}

                <button
                  type="button"
                  onClick={clearFilters}
                  className="ml-auto flex items-center gap-1 text-[10px] font-bold text-[var(--text)] transition hover:text-[var(--accent)]"
                >
                  <X size={12} />
                  Clear filters
                </button>
              </div>
            )}

            {featuredForecast && (
              <div className="mb-7">
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                      Editor's discovery
                    </p>
                    <h2 className="mt-1 text-lg font-bold text-[var(--text-h)]">
                      Featured forecast
                    </h2>
                  </div>

                  <span className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-[10px] font-semibold text-[var(--text)]">
                    <Sparkles size={12} className="text-[var(--accent)]" />
                    Explore
                  </span>
                </div>

                <ForecastCard
                  forecast={featuredForecast}
                  saved={savedMarkets.includes(featuredForecast.id)}
                  onToggleSave={toggleSaved}
                  featured
                />
              </div>
            )}

            <div className="mb-4 flex items-end justify-between gap-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] opacity-50">
                  Discover what's next
                </p>
                <h2 className="mt-1 text-lg font-bold text-[var(--text-h)]">
                  {savedOnly
                    ? 'Your saved markets'
                    : search.trim()
                      ? 'Search results'
                      : selectedTopic
                        ? selectedTopic
                        : activeCrypto
                          ? `${activeCrypto.name} forecasts`
                          : activeCategory === 'All'
                            ? 'Explore all forecasts'
                            : activeCategory}
                </h2>
              </div>

              <div className="flex items-center gap-2 text-[10px] text-[var(--text)]">
                <SlidersHorizontal size={13} />
                {sortMode === 'trending' ? 'Most active' : 'Recently added'}
              </div>
            </div>

            {marketForecasts.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {marketForecasts.map((forecast) => (
                  <ForecastCard
                    key={forecast.id}
                    forecast={forecast}
                    saved={savedMarkets.includes(forecast.id)}
                    onToggleSave={toggleSaved}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card-bg)] px-5 py-16 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--social-bg)] text-[var(--text)]">
                  <CircleHelp size={24} />
                </div>

                <h3 className="text-base font-bold text-[var(--text-h)]">
                  No forecasts found
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-[var(--text)]">
                  There are no forecasts matching these filters right now.
                  Try another search or explore a different category.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 rounded-xl bg-[var(--accent)] px-5 py-3 text-xs font-bold text-[#06120D] transition hover:brightness-110"
                >
                  Clear filters
                </button>
              </div>
            )}

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--card-bg)] p-4">
              <CircleHelp
                size={15}
                className="mt-0.5 shrink-0 text-[var(--text)]"
              />
              <p className="text-[10px] leading-relaxed text-[var(--text)]">
                Forecast participation and sentiment figures shown here
                are illustrative demo data. They are not live protocol
                activity or verified community forecasts.
              </p>
            </div>
          </section>

          <aside className="hidden space-y-5 xl:block">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-4">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--text)] opacity-50">
                    Browse
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-[var(--text-h)]">
                    Popular categories
                  </h3>
                </div>
                <Globe2 size={17} className="text-[var(--accent)]" />
              </div>

              <div className="space-y-1">
                {discoveryCategories.map((category) => {
                  const Icon =
                    categoryIcons[category.name] || Layers3

                  return (
                    <button
                      key={category.name}
                      type="button"
                      onClick={() => changeCategory(category.name)}
                      className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-left transition hover:bg-[var(--social-bg)]"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--social-bg)] text-[var(--text)]">
                        <Icon size={15} />
                      </span>

                      <span className="min-w-0 flex-1 truncate text-[11px] font-semibold text-[var(--text-h)]">
                        {category.name}
                      </span>

                      <span className="text-[10px] tabular-nums text-[var(--text)]">
                        {category.count}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-4">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[var(--text)] opacity-50">
                    Community
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-[var(--text-h)]">
                    Popular forecasts
                  </h3>
                </div>
                <Flame size={17} className="text-orange-400" />
              </div>

              <div className="space-y-4">
                {discoveryForecasts.map((forecast, index) => (
                  <Link
                    key={forecast.id}
                    to={`/explore/forecast/${forecast.id}`}
                    className="group flex gap-3"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--social-bg)] text-[10px] font-black text-[var(--text)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="line-clamp-2 block text-[11px] font-semibold leading-relaxed text-[var(--text-h)] transition group-hover:text-[var(--accent)]">
                        {forecast.question}
                      </span>

                      <span className="mt-1.5 flex items-center gap-1.5 text-[10px] text-[var(--text)]">
                        <Users size={11} />
                        {forecast.participants.toLocaleString()} forecasts
                      </span>
                    </span>

                    <ArrowUpRight
                      size={13}
                      className="mt-1 shrink-0 text-[var(--text)] opacity-40 transition group-hover:text-[var(--accent)] group-hover:opacity-100"
                    />
                  </Link>
                ))}
              </div>

              <button
                type="button"
                onClick={() => changeCategory('All')}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border)] py-2.5 text-[10px] font-bold text-[var(--text)] transition hover:border-[var(--accent)]/30 hover:text-[var(--accent)]"
              >
                Explore all forecasts
                <ArrowRight size={13} />
              </button>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-[var(--accent)]/20 bg-[var(--card-bg)] p-5">
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[var(--accent)]/10 blur-2xl" />

              <div className="relative">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-bg)] text-[var(--accent)]">
                  <Sparkles size={19} />
                </div>

                <h3 className="text-sm font-bold text-[var(--text-h)]">
                  Have a question worth exploring?
                </h3>

                <p className="mt-2 text-[10px] leading-relaxed text-[var(--text)]">
                  Create a forecast, invite perspectives, and contribute
                  to a community built around better predictions.
                </p>

                <Link
                  to="/create"
                  className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-3 py-3 text-[10px] font-bold text-[#06120D] transition hover:brightness-110"
                >
                  Create a forecast
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-4">
              <div className="flex items-center gap-2">
                <Coins size={15} className="text-[var(--accent)]" />
                <h3 className="text-xs font-bold text-[var(--text-h)]">
                  Built on Arc
                </h3>
              </div>

              <p className="mt-2 text-[10px] leading-relaxed text-[var(--text)]">
                PredictAM is building a creator-driven forecasting
                ecosystem focused on evidence, transparency, and
                reputation.
              </p>

              <a
                href="https://arc.network/"
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-[10px] font-bold text-[var(--accent)] hover:underline"
              >
                Discover Arc
                <ArrowUpRight size={12} />
              </a>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  )
}
