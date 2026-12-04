
export type ForecastTimeframe =
  | '5m'
  | '15m'
  | '1h'
  | '4h'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'

export type ForecastMarketType =
  | 'targets'
  | 'pre-market'
  | 'institutions'
  | 'industry'
  | 'protocol-metrics'

export interface Forecast {
  id: number
  question: string
  category: string
  image: string
  yesPercentage: number
  noPercentage: number
  participants: number
  deadline: string
  creator: string
  timeframe?: ForecastTimeframe
  marketTypes?: ForecastMarketType[]
}

export const forecasts: Forecast[] = [
  // AI & TECHNOLOGY
  {
    id: 1,
    question: 'Will AI agents become mainstream in everyday business by 2027?',
    category: 'AI & Technology',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 68,
    noPercentage: 32,
    participants: 1240,
    deadline: 'Dec 31, 2027',
    creator: 'Tech Observer',
  },
  {
    id: 2,
    question: 'Will AI-powered personal assistants become common by 2028?',
    category: 'AI & Technology',
    image:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 74,
    noPercentage: 26,
    participants: 986,
    deadline: 'Dec 31, 2028',
    creator: 'Future Minds',
  },

  // SPORTS
  {
    id: 3,
    question: 'Will Nigeria qualify for the next FIFA World Cup?',
    category: 'Sports',
    image:
      'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 54,
    noPercentage: 46,
    participants: 856,
    deadline: 'Nov 30, 2027',
    creator: 'Sports Central',
  },
  {
    id: 4,
    question:
      'Will a Premier League club outside the traditional top six win the title by 2028?',
    category: 'Sports',
    image:
      'https://images.unsplash.com/photo-1508098682722-e99c643e7f0b?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 29,
    noPercentage: 71,
    participants: 1132,
    deadline: 'May 31, 2028',
    creator: 'Football Focus',
  },

  // CRYPTO & FINANCE
  {
    id: 5,
    question: 'Will Bitcoin reach a new all-time high before 2028?',
    category: 'Crypto & Finance',
    image:
      'https://images.unsplash.com/photo-1518546305927-5a555bb7020d?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 72,
    noPercentage: 28,
    participants: 2105,
    deadline: 'Dec 31, 2027',
    creator: 'Market Signals',
    timeframe: 'yearly',
    marketTypes: ['targets'],
  },
  {
    id: 6,
    question: 'Will Ethereum surpass its previous all-time high before 2028?',
    category: 'Crypto & Finance',
    image:
      'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 61,
    noPercentage: 39,
    participants: 1678,
    deadline: 'Dec 31, 2027',
    creator: 'Crypto Insights',
    timeframe: 'yearly',
    marketTypes: ['targets'],
  },

  // SCIENCE
  {
    id: 7,
    question: 'Will commercial space tourism become more accessible by 2030?',
    category: 'Science',
    image:
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 41,
    noPercentage: 59,
    participants: 624,
    deadline: 'Dec 31, 2030',
    creator: 'Future Research',
  },
  {
    id: 8,
    question:
      'Will humans establish a permanent lunar research base before 2035?',
    category: 'Science',
    image:
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 57,
    noPercentage: 43,
    participants: 742,
    deadline: 'Dec 31, 2034',
    creator: 'Space Watch',
  },

  // TECHNOLOGY
  {
    id: 9,
    question: 'Will electric vehicles dominate new car sales by 2030?',
    category: 'Technology',
    image:
      'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 63,
    noPercentage: 37,
    participants: 978,
    deadline: 'Dec 31, 2030',
    creator: 'Tomorrow Lab',
  },

  // BUSINESS
  {
    id: 10,
    question: 'Will an African startup reach a $10 billion valuation by 2030?',
    category: 'Business',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 46,
    noPercentage: 54,
    participants: 892,
    deadline: 'Dec 31, 2030',
    creator: 'Startup Radar',
  },
  {
    id: 11,
    question:
      'Will remote work become the dominant model for global tech companies by 2030?',
    category: 'Business',
    image:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 52,
    noPercentage: 48,
    participants: 1054,
    deadline: 'Dec 31, 2030',
    creator: 'Workplace Trends',
  },

  // POLITICS & WORLD
  {
    id: 12,
    question:
      'Will more than half of global electricity come from low-carbon sources by 2030?',
    category: 'Politics & World',
    image:
      'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 64,
    noPercentage: 36,
    participants: 683,
    deadline: 'Dec 31, 2030',
    creator: 'Global Outlook',
  },

  // ENVIRONMENT
  {
    id: 13,
    question:
      'Will renewable energy become the leading global electricity source by 2030?',
    category: 'Environment',
    image:
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 76,
    noPercentage: 24,
    participants: 1432,
    deadline: 'Dec 31, 2030',
    creator: 'Climate Watch',
  },

  // ENTERTAINMENT
  {
    id: 14,
    question: 'Will AI-generated films receive major international awards by 2028?',
    category: 'Entertainment',
    image:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 38,
    noPercentage: 62,
    participants: 567,
    deadline: 'Dec 31, 2028',
    creator: 'Screen Future',
  },
  {
    id: 15,
    question:
      'Will streaming platforms overtake traditional cinema in global film revenue by 2030?',
    category: 'Entertainment',
    image:
      'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&w=900&q=85',
    yesPercentage: 59,
    noPercentage: 41,
    participants: 921,
    deadline: 'Dec 31, 2030',
    creator: 'Cinema Trends',
  },
]

export const forecastCategories = [
  'All',
  'AI & Technology',
  'Sports',
  'Crypto & Finance',
  'Science',
  'Technology',
  'Business',
  'Politics & World',
  'Environment',
  'Entertainment',
]
