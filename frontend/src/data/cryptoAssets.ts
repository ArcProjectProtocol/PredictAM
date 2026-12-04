export const cryptoAssets = [
  { id: 'btc', name: 'Bitcoin', symbol: 'BTC', pair: 'BTCUSDT' },
  { id: 'eth', name: 'Ethereum', symbol: 'ETH', pair: 'ETHUSDT' },
  { id: 'sol', name: 'Solana', symbol: 'SOL', pair: 'SOLUSDT' },
  { id: 'xrp', name: 'XRP', symbol: 'XRP', pair: 'XRPUSDT' },
  { id: 'bnb', name: 'BNB', symbol: 'BNB', pair: 'BNBUSDT' },
] as const

export type CryptoAsset = (typeof cryptoAssets)[number]
