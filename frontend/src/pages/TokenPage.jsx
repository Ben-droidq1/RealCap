import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { lookupToken } from '../data/api.js'
import { tokenVerdict } from '../lib/derive.js'
import { formatSlippage, pct, shortAddress, usd } from '../lib/format.js'
import StateCard from '../components/StateCard.jsx'
import { DetailSkeleton } from '../components/Skeletons.jsx'

export default function TokenPage() {
  const [params] = useSearchParams()
  const address = params.get('address')?.trim() ?? ''
  const [attempt, setAttempt] = useState(0)
  const [state, setState] = useState({ status: address ? 'loading' : 'empty', token: null })

  useEffect(() => {
    if (!address) {
      setState({ status: 'empty', token: null })
      return undefined
    }

    let alive = true
    setState({ status: 'loading', token: null })
    lookupToken(address)
      .then((token) => {
        if (alive) setState({ status: 'ready', token })
      })
      .catch(() => {
        if (alive) setState({ status: 'error', token: null })
      })

    return () => {
      alive = false
    }
  }, [address, attempt])

  if (state.status === 'loading') return <DetailSkeleton />

  if (state.status === 'empty') {
    return (
      <StateCard
        title="No token address"
        action={
          <Link className="btn btn-primary" to="/dashboard">
            Back to dashboard
          </Link>
        }
      >
        <p>Add a mint address to the URL, or use the token check on the dashboard.</p>
      </StateCard>
    )
  }

  if (state.status === 'error') {
    return (
      <StateCard
        title="We couldn't check that token"
        tone="error"
        action={
          <button type="button" className="btn btn-primary" onClick={() => setAttempt((n) => n + 1)}>
            Try again
          </button>
        }
      >
        <p>The lookup failed. No data was changed; try the address again.</p>
      </StateCard>
    )
  }

  if (!state.token) {
    return (
      <div className="page">
        <Link className="back-link" to="/dashboard">
          <span aria-hidden="true">←</span> Back to dashboard
        </Link>

        <header className="page-head">
          <p className="eyebrow">Token check</p>
          <h1>No liquidity found</h1>
          <p className="meta">{shortAddress(address)}</p>
        </header>

        <section className="card no-pool-card" role="status">
          <span className="verdict-pill verdict-none">No liquidity found</span>
          <p>
            We didn&apos;t find a Solana pool for this mint in the sample. That is an empty result,
            not an error — the token may be too new, too small, or simply not in the dataset.
          </p>
          <p className="card-foot">
            Try one of the sample addresses on the dashboard to see deep, thin and very thin
            profiles.
          </p>
        </section>
      </div>
    )
  }

  const token = state.token
  const verdict = tokenVerdict(token)

  return (
    <div className="page">
      <Link className="back-link" to="/dashboard">
        <span aria-hidden="true">←</span> Back to dashboard
      </Link>

      <header className="page-head">
        <p className="eyebrow">Token check</p>
        <h1>
          {token.symbol} <span className="title-muted">{token.name}</span>
        </h1>
        <p className="meta">
          {shortAddress(token.address)} · {token.sector?.name ?? 'Unknown sector'}
        </p>
      </header>

      <section className={`verdict verdict-${verdict.tone}`} aria-labelledby="verdict-label">
        <span id="verdict-label" className={`verdict-pill verdict-${verdict.tone}`}>
          {verdict.label}
        </span>
        <p>{verdict.detail}</p>
      </section>

      <div className="detail-grid">
        <div className="card metric">
          <span className="stat-label">Paper market cap</span>
          <strong className="stat-value">{usd(token.market_cap)}</strong>
        </div>
        <div className="card metric">
          <span className="stat-label">Real liquidity</span>
          <strong className="stat-value">{usd(token.liquidity)}</strong>
        </div>
        <div className="card metric">
          <span className="stat-label">Backed by liquidity</span>
          <strong className="stat-value">{pct(token.backing_ratio)}</strong>
        </div>
        <div className="card metric">
          <span className="stat-label">$10k exit value</span>
          <strong className="stat-value">{usd(token.exit_value_10k)}</strong>
        </div>
        <div className="card metric">
          <span className="stat-label">Slippage on $10k</span>
          <strong className="stat-value">{formatSlippage(token.slippage_10k)}</strong>
        </div>
      </div>

      <p className="explain">
        A $10,000 sell would return about {usd(token.exit_value_10k)} after estimated slippage
        against the deepest pool in the sample. This is an estimate, not a live quote.
      </p>

      {token.sector?.id && (
        <Link className="btn btn-ghost inline-cta" to={`/sector/${token.sector.id}`}>
          View {token.sector.name} sector <span aria-hidden="true">→</span>
        </Link>
      )}
    </div>
  )
}
