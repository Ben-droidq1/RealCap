/** Formatting helpers shared by every screen. */

/** One decimal, but drop a trailing `.0` so `$4.3B` and `$900M` both read cleanly. */
function compact(value) {
  const rounded = Math.round(value * 10) / 10
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1)
}

/** Compact USD: $4.3B, $620M, $12k, $0. */
export function usd(value) {
  if (!Number.isFinite(value)) return '—'
  const n = Math.abs(value)
  if (n >= 1e9) return `$${compact(value / 1e9)}B`
  if (n >= 1e6) return `$${compact(value / 1e6)}M`
  if (n >= 1e3) return `$${compact(value / 1e3)}k`
  return `$${Math.round(value)}`
}

/** A fraction (`0.209`) rendered as a percentage (`20.9%`). */
export function pct(fraction, digits = 1) {
  if (!Number.isFinite(fraction)) return '—'
  return `${(fraction * 100).toFixed(digits)}%`
}

/** Signed percentage-point change, for week-over-week labels. */
export function pts(delta) {
  if (!Number.isFinite(delta)) return '—'
  const sign = delta >= 0 ? '+' : ''
  return `${sign}${delta.toFixed(1)} pts`
}

/** Slippage as a fraction; very small values read better as "<0.1%". */
export function formatSlippage(fraction) {
  if (fraction === null || fraction === undefined) return 'No pool'
  if (!Number.isFinite(fraction)) return '—'
  if (fraction <= 0) return '0.0%'
  if (fraction < 0.001) return '<0.1%'
  return `${(fraction * 100).toFixed(1)}%`
}

export function formatDateTime(iso) {
  if (!iso) return '—'
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

export function shortAddress(address) {
  if (!address || address.length < 12) return address || '—'
  return `${address.slice(0, 5)}…${address.slice(-4)}`
}

export function num(value) {
  if (!Number.isFinite(value)) return '—'
  return new Intl.NumberFormat('en-US').format(value)
}
