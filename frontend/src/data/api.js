import snapshot from './snapshot.js'

/**
 * The only module that knows where the data comes from.
 *
 * Today it reads the dummy object in snapshot.js. Tomorrow, change the import
 * above to `import snapshot from './snapshot.json'` and everything else keeps
 * working. Components never import snapshot.js directly.
 */

/** Set to 0 to remove the simulated network delay in tests. */
export const LATENCY_MS = 450

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function getSnapshot() {
  await wait(LATENCY_MS)
  return snapshot
}

export async function getSector(id) {
  await wait(LATENCY_MS)
  return snapshot.sectors.find((sector) => sector.id === id) ?? null
}

/** Slippage approximation: a $10k sell against depth `liquidity`. */
function slippage10k(liquidity) {
  if (!(liquidity > 0)) return null
  return 10000 / (liquidity / 2 + 10000)
}

function buildLookupToken({ address, symbol, name, sector, marketCap, liquidity }) {
  const slip = slippage10k(liquidity)
  return {
    address,
    symbol,
    name,
    sector,
    market_cap: marketCap,
    liquidity,
    backing_ratio: marketCap > 0 ? liquidity / marketCap : 0,
    top_pool: `${symbol} / SOL (MockDEX)`,
    no_pool_data: false,
    slippage_10k: slip,
    exit_value_10k: Math.round(10000 * (1 - slip)),
  }
}

/** Three mock addresses that resolve to deep, thin and very-thin profiles. */
export const SAMPLE_ADDRESSES = {
  deep: 'MockDeepToken111111111111111111111111111111',
  thin: 'MockThinToken111111111111111111111111111111',
  veryThin: 'MockVeryThinToken11111111111111111111111111',
}

const LOOKUP = {
  [SAMPLE_ADDRESSES.deep.toLowerCase()]: buildLookupToken({
    address: SAMPLE_ADDRESSES.deep,
    symbol: 'TKA',
    name: 'Mock Deep Token',
    sector: { id: 'defi', name: 'DeFi' },
    marketCap: 48_000_000,
    liquidity: 9_600_000,
  }),
  [SAMPLE_ADDRESSES.thin.toLowerCase()]: buildLookupToken({
    address: SAMPLE_ADDRESSES.thin,
    symbol: 'TKB',
    name: 'Mock Thin Token',
    sector: { id: 'gaming', name: 'Gaming' },
    marketCap: 6_200_000,
    liquidity: 420_000,
  }),
  [SAMPLE_ADDRESSES.veryThin.toLowerCase()]: buildLookupToken({
    address: SAMPLE_ADDRESSES.veryThin,
    symbol: 'TKC',
    name: 'Mock Very Thin Token',
    sector: { id: 'memes', name: 'Memes' },
    marketCap: 1_400_000,
    liquidity: 38_000,
  }),
}

/**
 * Resolve a mint address. An unknown address returns null — the UI shows the
 * "No liquidity found" state, not an error.
 */
export async function lookupToken(address) {
  await wait(LATENCY_MS)
  if (!address) return null
  return LOOKUP[address.trim().toLowerCase()] ?? null
}
