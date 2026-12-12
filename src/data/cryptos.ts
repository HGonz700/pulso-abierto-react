import type { Crypto } from '../types/crypto'

export const initialCryptos: Crypto[] = [
  { 
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'btc', 
    price: 0,
  },
  { 
    id: 'ethereum',
    name: 'Ethereum', 
    symbol: 'eth',
    price: 0,
  },
  {
    id: 'solana',
    name: 'Solana',
    symbol: 'sol',
    price: 0,
  },
]