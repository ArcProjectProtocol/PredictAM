
import { useEffect, useMemo, useState } from 'react'
import type { ElementType } from 'react'
import {
  Link,
  Navigate,
  useNavigate,
  useParams,
} from 'react-router-dom'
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
  ChevronDown,
  LayoutGrid,
  Sparkles,
  Globe2,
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
  ChartNoAxesCombined,
  Layers3,
  CircleHelp,
  Coins,
  TrendingUp,
} from 'lucide-react'

import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

import {
  forecasts,
  forecastCategories,
} from '../data/forecasts'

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
  categories: string[]
  activeCategory: string
  selectedCrypto: string | null
  selectedTopic: string | null
  savedOnly: boolean
  savedCount: number
  sortMode: SortMode
  onCategoryChange: (category: string) => void
  onCryptoChange: (assetId: string) => void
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
  categories,
  activeCategory,
  selectedCrypto,
  selectedTopic,
  savedOnly,
  savedCount,
  sortMode,
  onCategoryChange,
  onCryptoChange,
  onTopicChange,
  onSavedChange,
  onSortChange,
  onClose,
}: SidebarProps) {
  const cryptoExpanded =
    activeCategory === 'Crypto & Finance' && !savedOnly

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

      <button
        type="button"
        onClick={() => onCategoryChange('All')}
        className={`mb-6 flex w-full items-center gap-3 rounded-xl px-3.5 py-3.5 text-left transition ${
          activeCategory === 'All' && !savedOnly
            ? 'border border-[var(--border)] bg-[var(--social-bg)] text-[var(--text-h)] shadow-sm'
            : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
        }`}
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-bg)] text-[var(--accent)]">
          <LayoutGrid size={17} />
        </div>

        <span className="flex-1 text-sm font-bold">All markets</span>

        <span className="rounded-md bg-[var(--code-bg)] px-2 py-1 text-[10px] font-bold text-[var(--text)]">
          All
        </span>
      </button>

      <div className="mb-2 flex items-center justify-between px-3">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] opacity-50">
          Categories
        </p>
      </div>

      <div className="space-y-1">
        {categories
          .filter((category) => category !== 'All')
          .map((category) => {
            const Icon = categoryIcons[category] || LayoutGrid
            const active =
              activeCategory === category && !savedOnly

            return (
              <div key={category}>
                <button
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left transition ${
                    active
                      ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                      : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                  }`}
                >
                  <Icon
                    size={17}
                    className="shrink-0 transition-transform group-hover:scale-110"
                  />

                  <span className="flex-1 text-xs font-semibold">
                    {category}
                  </span>

                  {category === 'Crypto & Finance' && (
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${
                        cryptoExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  )}

                  {active && category !== 'Crypto & Finance' && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {category === 'Crypto & Finance' &&
                    cryptoExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="ml-5 mt-1 space-y-1 border-l border-[var(--border)] py-1 pl-3">
                          {CRYPTO_ASSETS.map((asset) => {
                            const selected =
                              selectedCrypto === asset.id

                            return (
                              <button
                                key={asset.id}
                                type="button"
                                onClick={() =>
                                  onCryptoChange(asset.id)
                                }
                                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-left transition ${
                                  selected
                                    ? 'bg-[var(--social-bg)] text-[var(--text-h)]'
                                    : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                                }`}
                              >
                                <span
                                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm font-bold"
                                  style={{
                                    color: asset.color,
                                    backgroundColor: `${asset.color}14`,
                                  }}
                                >
                                  {asset.icon}
                                </span>

                                <span className="min-w-0 flex-1">
                                  <span className="block text-[11px] font-semibold">
                                    {asset.name}
                                  </span>
                                  <span className="block text-[9px] text-[var(--text)] opacity-60">
                                    {asset.symbol}
                                  </span>
                                </span>

                                {selected && (
                                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                                )}
                              </button>
                            )
                          })}
                        </div>
                      </motion.div>
                    )}
                </AnimatePresence>
              </div>
            )
          })}
      </div>

      {/* CATEGORY-SPECIFIC TOPICS */}
      {activeCategory !== 'All' && categoryTopics.length > 0 && (
        <>
          <div className="my-5 border-t border-[var(--border)]" />

          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] opacity-50">
            Explore topics
          </p>

          <div className="space-y-1">
            {categoryTopics.map((topic) => {
              const selected = selectedTopic === topic.label

              return (
                <button
                  key={topic.label}
                  type="button"
                  onClick={() => onTopicChange(topic.label)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left transition ${
                    selected
                      ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                      : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      selected
                        ? 'bg-[var(--accent)]'
                        : 'bg-[var(--text)] opacity-40'
                    }`}
                  />
                  <span className="flex-1 text-[11px] font-medium">
                    {topic.label}
                  </span>
                  {selected && <span className="text-[10px]">✓</span>}
                </button>
              )
            })}
          </div>
        </>
      )}

      <div className="my-6 border-t border-[var(--border)]" />

      <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--text)] opacity-50">
        Your markets
      </p>

      <button
        type="button"
        onClick={onSavedChange}
        className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 transition ${
          savedOnly
            ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
            : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
        }`}
      >
        <Bookmark size={17} fill={savedOnly ? 'currentColor' : 'none'} />

        <span className="flex-1 text-left text-xs font-semibold">
          Saved markets
        </span>

        <span className="rounded-md bg-[var(--code-bg)] px-2 py-1 text-[10px] font-bold">
          {savedCount}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onSortChange('trending')}
        className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 transition ${
          sortMode === 'trending'
            ? 'text-[var(--accent)]'
            : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
        }`}
      >
        <Flame size={17} />
        <span className="text-xs font-semibold">Trending markets</span>
      </button>

      <button
        type="button"
        onClick={() => onSortChange('latest')}
        className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 transition ${
          sortMode === 'latest'
            ? 'text-[var(--accent)]'
            : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
        }`}
      >
        <Sparkles size={17} />
        <span className="text-xs font-semibold">Recently added</span>
      </button>

      <div className="mt-auto pt-8">
        <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-4">
          <div className="mb-3 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-bg)] text-[var(--accent)]">
              <ChartNoAxesCombined size={17} />
            </div>

            <div>
              <p className="text-xs font-bold text-[var(--text-h)]">
                PredictAM
              </p>
              <p className="text-[9px] text-[var(--text)]">
                Forecasting ecosystem
              </p>
            </div>
          </div>

          <p className="text-[11px] leading-5 text-[var(--text)]">
            Create the question. Make your forecast. Build your reputation.
          </p>

          <div className="mt-3 flex items-center gap-1.5 text-[10px] font-semibold text-[var(--accent)]">
            <Activity size={12} />
            Explore the possibilities
          </div>
        </div>
      </div>
    </div>
  )
}

function ExplorePage() {
  const navigate = useNavigate()
  const { categorySlug } = useParams()

  const [search, setSearch] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [selectedCrypto, setSelectedCrypto] = useState<string | null>(null)
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null)
  const [sortMode, setSortMode] = useState<SortMode>('trending')
  const [showFilters, setShowFilters] = useState(false)
  const [savedOnly, setSavedOnly] = useState(false)
  const [savedMarkets, setSavedMarkets] = useState<number[]>([])
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  const activeCategory = categorySlug
    ? SLUG_CATEGORIES[categorySlug] || 'All'
    : 'All'

  const validCategorySlug =
    !categorySlug || Boolean(SLUG_CATEGORIES[categorySlug])

  const categories = useMemo(() => {
    return preferredCategories.filter(
      (category) =>
        category === 'All' || forecastCategories.includes(category),
    )
  }, [])

  // Keep local filters synchronized when the URL changes.
  // Opening /explore/crypto now shows all crypto forecasts.
  useEffect(() => {
    setSelectedTopic(null)
    setSavedOnly(false)
    setSearch('')
    setSearchOpen(false)

    // Do not automatically select Bitcoin when entering Crypto & Finance.
    // Preserve an asset selection while staying in the crypto category.
    if (categorySlug !== 'crypto') {
      setSelectedCrypto(null)
    }

    setMobileSidebarOpen(false)
  }, [categorySlug])

  const activeAsset = CRYPTO_ASSETS.find(
    (asset) => asset.id === selectedCrypto,
  )

  const activeTopic = CATEGORY_TOPICS[activeCategory]?.find(
    (topic) => topic.label === selectedTopic,
  )

  const filteredForecasts = useMemo(() => {
    const searchTerm = search.toLowerCase().trim()

    let results = forecasts.filter((forecast) => {
      const question = forecast.question.toLowerCase()
      const category = forecast.category.toLowerCase()
      const creator = forecast.creator.toLowerCase()

      const matchesCategory =
        activeCategory === 'All' ||
        forecast.category === activeCategory

      const matchesCrypto =
        activeCategory !== 'Crypto & Finance' ||
        !selectedCrypto ||
        CRYPTO_ASSETS.find((asset) => asset.id === selectedCrypto)
          ?.keywords.some((keyword) => question.includes(keyword))

      const matchesTopic =
        !activeTopic ||
        activeTopic.keywords.some(
          (keyword) =>
            question.includes(keyword.toLowerCase()) ||
            category.includes(keyword.toLowerCase()),
        )

      const matchesSearch =
        question.includes(searchTerm) ||
        category.includes(searchTerm) ||
        creator.includes(searchTerm)

      const matchesSaved =
        !savedOnly || savedMarkets.includes(forecast.id)

      return (
        matchesCategory &&
        matchesCrypto &&
        matchesTopic &&
        matchesSearch &&
        matchesSaved
      )
    })

    if (sortMode === 'trending') {
      results = [...results].sort(
        (a, b) => b.participants - a.participants,
      )
    } else {
      results = [...results].reverse()
    }

    return results
  }, [
    activeCategory,
    selectedCrypto,
    activeTopic,
    search,
    sortMode,
    savedOnly,
    savedMarkets,
  ])

  const toggleSaved = (id: number) => {
    setSavedMarkets((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    )
  }

  const changeCategory = (category: string) => {
    setSavedOnly(false)
    setSelectedTopic(null)
    setSearch('')
    setSelectedCrypto(null)
    setMobileSidebarOpen(false)

    if (category === 'All') {
      navigate('/explore')
      return
    }

    const slug = CATEGORY_SLUGS[category]

    if (slug) {
      navigate(`/explore/${slug}`)
    }
  }

  const changeCrypto = (assetId: string) => {
    setSelectedCrypto(assetId)
    setSelectedTopic(null)
    setSavedOnly(false)
    setMobileSidebarOpen(false)

    if (categorySlug !== 'crypto') {
      navigate('/explore/crypto')
    }
  }

  const changeTopic = (topic: string) => {
    setSelectedTopic((current) =>
      current === topic ? null : topic,
    )
    setSavedOnly(false)
    setMobileSidebarOpen(false)
  }

  // Clearing filters inside Crypto & Finance restores ALL crypto forecasts.
  const clearFilters = () => {
    setSearch('')
    setSelectedTopic(null)
    setSelectedCrypto(null)
    setSortMode('trending')
    setSavedOnly(false)
  }

  const sidebarProps: SidebarProps = {
    categories,
    activeCategory,
    selectedCrypto,
    selectedTopic,
    savedOnly,
    savedCount: savedMarkets.length,
    sortMode,
    onCategoryChange: changeCategory,
    onCryptoChange: changeCrypto,
    onTopicChange: changeTopic,
    onSavedChange: () => {
      setSavedOnly((value) => !value)
      setMobileSidebarOpen(false)
    },
    onSortChange: (mode) => {
      setSortMode(mode)
      setMobileSidebarOpen(false)
    },
  }

  const pageTitle = savedOnly
    ? 'Saved markets'
    : activeCategory === 'All'
      ? 'Explore markets'
      : activeCategory === 'Crypto & Finance' && activeAsset
        ? `${activeAsset.name} markets`
        : activeCategory

  if (!validCategorySlug) {
    return <Navigate to="/explore" replace />
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-[var(--bg)]">
      <Navbar />

      <div className="mx-auto max-w-[1900px] px-3 pb-12 pt-5 sm:px-5 lg:px-7 xl:px-8">
        <div className="flex items-start gap-6 xl:gap-8">
          {/* DESKTOP SIDEBAR */}
          <aside className="sticky top-24 hidden h-[calc(100vh-112px)] w-[220px] shrink-0 overflow-y-auto border-r border-[var(--border)] pr-5 scrollbar-none lg:block xl:w-[235px]">
            <SidebarContent {...sidebarProps} />
          </aside>

          {/* MAIN CONTENT */}
          <div className="min-w-0 flex-1">
            {/* TOP HEADER */}
            <section className="mb-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <button
                    type="button"
                    aria-label="Open market navigation"
                    onClick={() => setMobileSidebarOpen(true)}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--code-bg)] text-[var(--text-h)] transition hover:border-[var(--accent)] lg:hidden"
                  >
                    <Menu size={19} />
                  </button>

                  <div className="min-w-0">
                    <div className="mb-1 flex items-center gap-2">
                      <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--accent)]">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
                        Discover
                      </span>
                    </div>

                    <h1 className="truncate text-xl font-bold tracking-tight text-[var(--text-h)] sm:text-2xl lg:text-3xl">
                      {pageTitle}
                    </h1>

                    <p className="mt-1 hidden text-xs text-[var(--text)] sm:block">
                      Discover possibilities and explore what happens next.
                    </p>
                  </div>
                </div>

                {/* HEADER ACTIONS */}
                <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    aria-label="Search markets"
                    onClick={() => setSearchOpen((value) => !value)}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                      searchOpen
                        ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--accent)]'
                        : 'border-transparent text-[var(--text)] hover:border-[var(--border)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                    }`}
                  >
                    {searchOpen ? <X size={18} /> : <Search size={18} />}
                  </button>

                  <div className="relative">
                    <button
                      type="button"
                      aria-label="Market filters"
                      onClick={() => setShowFilters((value) => !value)}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                        showFilters
                          ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--accent)]'
                          : 'border-transparent text-[var(--text)] hover:border-[var(--border)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                      }`}
                    >
                      <SlidersHorizontal size={18} />
                    </button>

                    <AnimatePresence>
                      {showFilters && (
                        <>
                          <button
                            type="button"
                            aria-label="Close filters"
                            onClick={() => setShowFilters(false)}
                            className="fixed inset-0 z-30 cursor-default"
                          />

                          <motion.div
                            initial={{ opacity: 0, y: 8, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.97 }}
                            className="absolute right-0 top-12 z-40 w-56 rounded-2xl border border-[var(--border)] bg-[var(--card-bg)] p-2 shadow-2xl"
                          >
                            <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text)] opacity-60">
                              Sort markets
                            </p>

                            {[
                              {
                                value: 'trending',
                                label: 'Trending',
                                icon: Flame,
                              },
                              {
                                value: 'latest',
                                label: 'Recently added',
                                icon: Sparkles,
                              },
                            ].map((option) => {
                              const Icon = option.icon

                              return (
                                <button
                                  key={option.value}
                                  type="button"
                                  onClick={() => {
                                    setSortMode(option.value as SortMode)
                                    setShowFilters(false)
                                  }}
                                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-xs transition ${
                                    sortMode === option.value
                                      ? 'bg-[var(--accent-bg)] font-semibold text-[var(--accent)]'
                                      : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                                  }`}
                                >
                                  <Icon size={15} />
                                  <span className="flex-1">
                                    {option.label}
                                  </span>
                                  {sortMode === option.value && <span>✓</span>}
                                </button>
                              )
                            })}
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </div>

                  <button
                    type="button"
                    aria-label="Show saved markets"
                    onClick={() => setSavedOnly((value) => !value)}
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                      savedOnly
                        ? 'border-[var(--accent)] bg-[var(--accent-bg)] text-[var(--accent)]'
                        : 'border-transparent text-[var(--text)] hover:border-[var(--border)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                    }`}
                  >
                    <Bookmark
                      size={18}
                      fill={savedOnly ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>
              </div>

              {/* SEARCH */}
              <AnimatePresence>
                {searchOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -5 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -5 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-5 flex h-12 items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--code-bg)] px-4 transition focus-within:border-[var(--accent)]">
                      <Search
                        size={17}
                        className="shrink-0 text-[var(--text)]"
                      />

                      <input
                        autoFocus
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search markets, topics or creators..."
                        className="w-full bg-transparent text-sm text-[var(--text-h)] outline-none placeholder:text-[var(--text)]"
                      />

                      {search && (
                        <button
                          type="button"
                          onClick={() => setSearch('')}
                          className="text-[var(--text)] transition hover:text-[var(--text-h)]"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

            {/* CATEGORY NAVIGATION */}
            <section className="mb-6">
              <div className="flex items-center gap-2 overflow-x-auto border-b border-[var(--border)] pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {categories.map((category) => {
                  const active =
                    activeCategory === category && !savedOnly

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => changeCategory(category)}
                      className={`shrink-0 cursor-pointer rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                        active
                          ? 'bg-[var(--social-bg)] text-[var(--text-h)]'
                          : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                      }`}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>

              {/* CRYPTO ASSET SELECTOR */}
              <AnimatePresence>
                {activeCategory === 'Crypto & Finance' && !savedOnly && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -5 }}
                    animate={{ opacity: 1, height: 'auto', y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -5 }}
                    className="overflow-hidden"
                  >
                    <div className="flex items-center gap-2 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                      {CRYPTO_ASSETS.map((asset) => {
                        const selected = selectedCrypto === asset.id

                        return (
                          <button
                            key={asset.id}
                            type="button"
                            onClick={() => changeCrypto(asset.id)}
                            className={`flex shrink-0 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 transition ${
                              selected
                                ? 'border-[var(--accent)] bg-[var(--accent-bg)]'
                                : 'border-[var(--border)] bg-[var(--code-bg)] hover:border-[var(--accent-border)]'
                            }`}
                          >
                            <span
                              className="flex h-7 w-7 items-center justify-center rounded-lg text-sm font-bold"
                              style={{
                                color: asset.color,
                                backgroundColor: `${asset.color}14`,
                              }}
                            >
                              {asset.icon}
                            </span>

                            <span className="text-left">
                              <span
                                className={`block text-xs font-bold ${
                                  selected
                                    ? 'text-[var(--accent)]'
                                    : 'text-[var(--text-h)]'
                                }`}
                              >
                                {asset.symbol}
                              </span>
                              <span className="block text-[9px] text-[var(--text)]">
                                {asset.name}
                              </span>
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </section>

            {/* MARKET OVERVIEW */}
            <section className="mb-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-3.5 sm:p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-[var(--text)] sm:text-xs">
                    Total markets
                  </span>
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-bg)] text-[var(--accent)]">
                    <Layers3 size={15} />
                  </div>
                </div>

                <p className="text-xl font-bold tabular-nums text-[var(--text-h)] sm:text-2xl">
                  {filteredForecasts.length.toLocaleString()}
                </p>

                <p className="mt-1 text-[9px] text-[var(--text)] sm:text-[10px]">
                  {activeAsset
                    ? `${activeAsset.name} forecasts`
                    : 'Available in this view'}
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-3.5 sm:p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-[var(--text)] sm:text-xs">
                    Participants
                  </span>
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--social-bg)] text-[var(--text)]">
                    <Users size={15} />
                  </div>
                </div>

                <p className="text-xl font-bold tabular-nums text-[var(--text-h)] sm:text-2xl">
                  {filteredForecasts
                    .reduce(
                      (total, forecast) => total + forecast.participants,
                      0,
                    )
                    .toLocaleString()}
                </p>

                <p className="mt-1 text-[9px] text-[var(--text)] sm:text-[10px]">
                  Across listed markets
                </p>
              </div>

              <div className="col-span-2 rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] p-3.5 sm:col-span-1 sm:p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-[var(--text)] sm:text-xs">
                    Your saved markets
                  </span>
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--social-bg)] text-[var(--text)]">
                    <Bookmark size={15} />
                  </div>
                </div>

                <p className="text-xl font-bold tabular-nums text-[var(--text-h)] sm:text-2xl">
                  {savedMarkets.length}
                </p>

                <p className="mt-1 text-[9px] text-[var(--text)] sm:text-[10px]">
                  Bookmarked for later
                </p>
              </div>
            </section>

            {/* MARKET GRID HEADER */}
            <section className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-bg)] text-[var(--accent)]">
                  {sortMode === 'trending' ? (
                    <Flame size={16} />
                  ) : (
                    <Sparkles size={16} />
                  )}
                </div>

                <div className="min-w-0">
                  <h2 className="truncate text-base font-bold text-[var(--text-h)] sm:text-lg">
                    {search
                      ? 'Search results'
                      : savedOnly
                        ? 'Your bookmarks'
                        : selectedTopic
                          ? selectedTopic
                          : activeAsset
                            ? `${activeAsset.name} forecasts`
                            : activeCategory === 'All'
                              ? 'Popular markets'
                              : activeCategory}
                  </h2>
                  <p className="text-[10px] text-[var(--text)]">
                    Explore forecasts from the community
                  </p>
                </div>

                <span className="rounded-lg bg-[var(--social-bg)] px-2.5 py-1 text-[10px] font-bold text-[var(--text)]">
                  {filteredForecasts.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSortMode((current) =>
                    current === 'trending' ? 'latest' : 'trending',
                  )
                }
                className="flex shrink-0 cursor-pointer items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--code-bg)] px-3 py-2 text-[10px] font-semibold text-[var(--text)] transition hover:text-[var(--text-h)] sm:text-xs"
              >
                {sortMode === 'trending' ? (
                  <>
                    <Flame size={14} />
                    Trending
                  </>
                ) : (
                  <>
                    <Sparkles size={14} />
                    Latest
                  </>
                )}
                <ChevronDown size={13} />
              </button>
            </section>

            {/* MARKETS GRID */}
            {filteredForecasts.length > 0 ? (
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3 2xl:gap-4">
                {filteredForecasts.map((forecast, index) => {
                  const isSaved = savedMarkets.includes(forecast.id)
                  const yesPercentage = Math.max(
                    0,
                    Math.min(100, forecast.yesPercentage),
                  )
                  const noPercentage = 100 - yesPercentage

                  return (
                    <motion.article
                      key={forecast.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: Math.min(index * 0.025, 0.2),
                      }}
                      className="group relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--code-bg)] transition duration-300 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:shadow-[0_14px_45px_rgba(0,0,0,0.18)]"
                    >
                      {/* CARD HEADER */}
                      <div className="flex items-start gap-3 p-4 pb-3">
                        <Link
                          to={`/explore/forecast/${forecast.id}`}
                          className="flex min-w-0 flex-1 items-start gap-3"
                        >
                          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--social-bg)]">
                            <img
                              src={forecast.image}
                              alt=""
                              loading="lazy"
                              className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                            />
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                              <span className="max-w-full truncate text-[10px] font-bold uppercase tracking-wide text-[var(--accent)]">
                                {forecast.category}
                              </span>

                              {index === 0 && sortMode === 'trending' && (
                                <span className="flex shrink-0 items-center gap-1 rounded-md bg-[var(--accent-bg)] px-1.5 py-0.5 text-[8px] font-bold tracking-wide text-[var(--accent)]">
                                  <Flame size={10} />
                                  TRENDING
                                </span>
                              )}
                            </div>

                            <h3 className="line-clamp-2 text-sm font-bold leading-[1.45] text-[var(--text-h)] transition group-hover:text-[var(--accent)]">
                              {forecast.question}
                            </h3>
                          </div>
                        </Link>

                        <button
                          type="button"
                          aria-label={
                            isSaved ? 'Remove bookmark' : 'Save market'
                          }
                          onClick={() => toggleSaved(forecast.id)}
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${
                            isSaved
                              ? 'bg-[var(--accent-bg)] text-[var(--accent)]'
                              : 'text-[var(--text)] hover:bg-[var(--social-bg)] hover:text-[var(--text-h)]'
                          }`}
                        >
                          <Bookmark
                            size={17}
                            fill={isSaved ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>

                      {/* SENTIMENT */}
                      <div className="px-4 pb-4">
                        <div className="mb-2.5 flex items-center justify-between">
                          <span className="text-[10px] font-medium text-[var(--text)]">
                            Community sentiment
                          </span>

                          <span className="text-xs font-bold tabular-nums text-[var(--text-h)]">
                            {yesPercentage}%{' '}
                            <span style={{ color: YES_COLOR }}>YES</span>
                          </span>
                        </div>

                        <div className="flex h-2 overflow-hidden rounded-full bg-[var(--social-bg)]">
                          <div
                            className="h-full rounded-full transition-all duration-700"
                            style={{
                              width: `${yesPercentage}%`,
                              backgroundColor: YES_COLOR,
                            }}
                          />
                          <div
                            className="h-full transition-all duration-700"
                            style={{
                              width: `${noPercentage}%`,
                              backgroundColor: NO_COLOR,
                            }}
                          />
                        </div>

                        {/* OUTCOME ROWS */}
                        <div className="mt-4 grid grid-cols-2 gap-2">
                          <Link
                            to={`/explore/forecast/${forecast.id}`}
                            className="flex min-w-0 items-center justify-between gap-2 rounded-xl border px-3 py-3 transition hover:brightness-110"
                            style={{
                              backgroundColor: 'rgba(0,214,160,0.07)',
                              borderColor: 'rgba(0,214,160,0.2)',
                            }}
                          >
                            <span
                              className="text-xs font-bold"
                              style={{ color: YES_COLOR }}
                            >
                              Yes
                            </span>

                            <span
                              className="text-sm font-bold tabular-nums"
                              style={{ color: YES_COLOR }}
                            >
                              {yesPercentage}%
                            </span>
                          </Link>

                          <Link
                            to={`/explore/forecast/${forecast.id}`}
                            className="flex min-w-0 items-center justify-between gap-2 rounded-xl border px-3 py-3 transition hover:brightness-110"
                            style={{
                              backgroundColor: 'rgba(239,68,68,0.07)',
                              borderColor: 'rgba(239,68,68,0.2)',
                            }}
                          >
                            <span
                              className="text-xs font-bold"
                              style={{ color: NO_COLOR }}
                            >
                              No
                            </span>

                            <span
                              className="text-sm font-bold tabular-nums"
                              style={{ color: NO_COLOR }}
                            >
                              {noPercentage}%
                            </span>
                          </Link>
                        </div>
                      </div>

                      {/* CARD FOOTER */}
                      <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--border)] px-4 py-3">
                        <div className="flex min-w-0 items-center gap-3 text-[10px] text-[var(--text)]">
                          <span className="flex shrink-0 items-center gap-1.5">
                            <Users size={13} />
                            {forecast.participants.toLocaleString()}
                          </span>

                          <span className="flex min-w-0 items-center gap-1.5">
                            <Clock3 size={13} className="shrink-0" />
                            <span className="truncate">
                              {forecast.deadline}
                            </span>
                          </span>
                        </div>

                        <Link
                          to={`/explore/forecast/${forecast.id}`}
                          aria-label="Open market"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[var(--text)] transition hover:bg-[var(--accent-bg)] hover:text-[var(--accent)]"
                        >
                          <ArrowUpRight size={16} />
                        </Link>
                      </div>
                    </motion.article>
                  )
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[var(--border)] px-5 py-16 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--social-bg)] text-[var(--text)]">
                  {activeAsset ? (
                    <Coins size={25} />
                  ) : (
                    <Search size={25} />
                  )}
                </div>

                <h3 className="text-lg font-bold text-[var(--text-h)]">
                  {activeAsset
                    ? `No ${activeAsset.name} forecasts yet`
                    : selectedTopic
                      ? `No ${selectedTopic} forecasts yet`
                      : 'No markets found'}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[var(--text)]">
                  {activeAsset
                    ? `There are currently no ${activeAsset.name} forecasts available. When a matching forecast is added, it will appear here.`
                    : selectedTopic
                      ? `There are currently no forecasts matching ${selectedTopic}. Try another topic or clear your filters.`
                      : "We couldn't find any markets matching your search or filters. Try a different category or clear your filters."}
                </p>

                {activeAsset && (
                  <p className="mt-3 text-xs text-[var(--text)] opacity-60">
                    <TrendingUp className="mr-1 inline" size={13} />
                    {activeAsset.symbol} asset selected
                  </p>
                )}

                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[var(--accent-bg)] px-4 py-2.5 text-xs font-bold text-[var(--accent)] transition hover:brightness-110"
                >
                  Clear filters
                  <ArrowRight size={14} />
                </button>
              </div>
            )}

            {/* FOOTNOTE */}
            <div className="mt-8 flex flex-col items-center justify-center gap-2 border-t border-[var(--border)] pt-5 text-center">
              <div className="flex items-center gap-2 text-[var(--text)]">
                <CircleHelp size={13} />
                <span className="text-[10px] font-semibold">
                  About these markets
                </span>
              </div>

              <p className="max-w-xl text-[10px] leading-5 text-[var(--text)] opacity-70">
                Market percentages and participant counts are illustrative demo
                data. They do not represent live trading prices or verified
                market volume.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE SIDEBAR DRAWER */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSidebarOpen(false)}
              className="fixed inset-0 z-[70] cursor-default bg-black/70 backdrop-blur-sm lg:hidden"
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{
                type: 'spring',
                stiffness: 320,
                damping: 32,
              }}
              className="fixed bottom-0 left-0 top-0 z-[80] flex w-[min(310px,85vw)] flex-col overflow-y-auto border-r border-[var(--border)] bg-[var(--bg)] p-5 shadow-2xl lg:hidden"
            >
              <SidebarContent
                {...sidebarProps}
                onClose={() => setMobileSidebarOpen(false)}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  )
}

export default ExplorePage
