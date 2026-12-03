import { pct, pts, usd } from './format.js'

/** Sectors sorted by share backed by liquidity, descending. */
export function sortSectors(sectors = []) {
  return [...sectors].sort((a, b) => (b.backing_ratio ?? 0) - (a.backing_ratio ?? 0))
}

/**
 * The three dashboard stat cards. All three are derived from the sector list,
 * so swapping the snapshot changes them automatically.
 */
export function getStats(sectors = []) {
  if (!sectors.length) return { most: null, least: null, gap: null }

  const sorted = sortSectors(sectors)
  const gap = sectors.reduce((largest, sector) => {
    const gapUsd = (sector.paper_cap ?? 0) - (sector.real_liquidity ?? 0)
    const largestUsd = (largest.paper_cap ?? 0) - (largest.real_liquidity ?? 0)
    return gapUsd > largestUsd ? sector : largest
  }, sectors[0])

  return { most: sorted[0], least: sorted[sorted.length - 1], gap }
}

/** Top sampled tokens by market cap, for the side panel. */
export function getTopTokens(sector, limit = 5) {
  return [...(sector?.tokens ?? [])]
    .sort((a, b) => (b.market_cap ?? 0) - (a.market_cap ?? 0))
    .slice(0, limit)
}

/**
 * Exit test: the share of sampled tokens that could absorb a $10k sell with
 * under 5% slippage. Tokens with no pool always fail.
 */
export function getExitTest(sector) {
  const tokens = sector?.tokens ?? []
  const noPool = tokens.filter((t) => t.no_pool_data || !(t.liquidity > 0)).length
  const pass = tokens.filter(
    (t) =>
      !t.no_pool_data &&
      t.liquidity > 0 &&
      t.slippage_10k !== null &&
      t.slippage_10k !== undefined &&
      t.slippage_10k <= 0.05,
  ).length

  return {
    rate: tokens.length > 0 ? pass / tokens.length : 0,
    pass,
    total: tokens.length,
    noPool,
  }
}

/** Plain-language verdict for a token's exit profile. */
export function tokenVerdict(token) {
  if (!token || token.no_pool_data || !(token.liquidity > 0)) {
    return {
      label: 'No liquidity found',
      tone: 'none',
      detail: 'No Solana pool was found for this token in the sample, so a $10k exit cannot be estimated.',
    }
  }

  const slippage = token.slippage_10k ?? 1
  if (slippage < 0.01) {
    return {
      label: 'Deep',
      tone: 'deep',
      detail: 'A $10k sell would move the price by less than 1%. The pool can absorb it.',
    }
  }
  if (slippage <= 0.05) {
    return {
      label: 'Thin',
      tone: 'thin',
      detail: 'A $10k sell would move the price by 1% to 5%. Size matters here.',
    }
  }
  return {
    label: 'Very thin',
    tone: 'vthin',
    detail: 'A $10k sell would move the price by more than 5%. The pool is shallow.',
  }
}

/**
 * The weekly note is template-driven from the data, never from an LLM.
 * It returns both rich parts (for highlighting) and plain text (for copying).
 */
export function getWeeklyNote(snapshot, sectors = []) {
  const { most, least, gap } = getStats(sectors)
  if (!most || !least) return null

  const mover = [...sectors].sort(
    (a, b) => (b.wow_change_pp ?? 0) - (a.wow_change_pp ?? 0),
  )[0]
  const hasMover = Boolean(
    mover && mover.wow_change_pp > 0 && mover.id !== most.id && mover.id !== least.id,
  )

  const perSector = snapshot?.universe?.tokens_per_sector ?? 40
  const measured = `Measured on up to ${perSector} Solana tokens per sector; circulating market cap, Solana pools only.`

  const parts = [
    { text: 'This week, ' },
    { text: most.name, kind: 'name' },
    { text: ' is the most liquidity-backed Solana sector at ' },
    { text: pct(most.backing_ratio), kind: 'num' },
    { text: ', while ' },
    { text: least.name, kind: 'name' },
    { text: ' is the thinnest at ' },
    { text: pct(least.backing_ratio), kind: 'num' },
    { text: '. ' },
  ]

  if (gap) {
    parts.push(
      { text: gap.name, kind: 'name' },
      { text: ' has the largest gap: about ' },
      { text: usd((gap.paper_cap ?? 0) - (gap.real_liquidity ?? 0)), kind: 'num' },
      { text: ' of market cap sits outside real pool depth. ' },
    )
  }

  if (hasMover) {
    parts.push(
      { text: mover.name, kind: 'name' },
      { text: ' improved the most week over week (' },
      { text: pts(mover.wow_change_pp), kind: 'num' },
      { text: ')' },
      {
        text: mover.low_confidence ? ', though its sample is small. ' : '. ',
      },
    )
  }

  parts.push({ text: measured })

  const text = parts.map((part) => part.text).join('')

  return {
    parts,
    text,
    copyText: `RealCap — ${text}`,
    most,
    least,
    gap,
    mover: hasMover ? mover : null,
    measured,
  }
}
