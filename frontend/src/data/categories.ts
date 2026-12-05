export const categories = [
  { id: 'politics', name: 'Politics' },
  { id: 'sports', name: 'Sports' },
  { id: 'crypto', name: 'Crypto' },
  { id: 'finance', name: 'Finance' },
  { id: 'technology', name: 'Technology' },
  { id: 'economics', name: 'Economics' },
  { id: 'geopolitics', name: 'Geopolitics' },
  { id: 'culture', name: 'Culture' },
] as const

export type CategoryId = (typeof categories)[number]['id']
