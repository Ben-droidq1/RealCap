import { Link, useParams } from 'react-router-dom'
import { useSnapshot } from '../lib/useSnapshot.jsx'
import { pct, usd } from '../lib/format.js'
import StateCard from '../components/StateCard.jsx'
import { DetailSkeleton } from '../components/Skeletons.jsx'

/**
 * Step 2 ships the dashboard. This route already resolves the sector and shows
 * its four key numbers; the token table, trend chart and no-pool list land in
 * step 3.
 */
export default function SectorDetail() {
  const { id } = useParams()
  const { status, data: snapshot, retry } = useSnapshot()

  if (status === 'loading') return <DetailSkeleton />

  if (status === 'error') {
    return (
      <StateCard
        title="We couldn't load this sector"
        tone="error"
        action={
          <button type="button" className="btn btn-primary" onClick={retry}>
            Try again
          </button>
        }
      >
        <p>The snapshot did not load, so the sector cannot be shown.</p>
      </StateCard>
    )
  }

  const sector = snapshot?.sectors.find((item) => item.id === id)

  if (!sector) {
    return (
      <StateCard
        title="Sector not found"
        action={
          <Link className="btn btn-primary" to="/dashboard">
            Back to dashboard
          </Link>
        }
      >
        <p>No sector with the id “{id}” exists in this snapshot.</p>
      </StateCard>
    )
  }

  const notBacked = (sector.paper_cap ?? 0) - (sector.real_liquidity ?? 0)

  return (
    <div className="page">
      <Link className="back-link" to="/dashboard">
        <span aria-hidden="true">←</span> Back to dashboard
      </Link>

      <header className="page-head">
        <p className="eyebrow">Sector detail</p>
        <h1>{sector.name}</h1>
        <p className="lede">
          {pct(sector.backing_ratio)} of {usd(sector.paper_cap)} in paper market cap is backed by
          Solana pool liquidity.
        </p>
        <p className="meta">
          {sector.token_count} tokens tracked · sample of {sector.tokens?.length ?? 0} listed
        </p>
      </header>

      <div className="detail-grid">
        <div className="card metric">
          <span className="stat-label">Paper market cap</span>
          <strong className="stat-value">{usd(sector.paper_cap)}</strong>
        </div>
        <div className="card metric">
          <span className="stat-label">Real liquidity</span>
          <strong className="stat-value">{usd(sector.real_liquidity)}</strong>
        </div>
        <div className="card metric">
          <span className="stat-label">Backing ratio</span>
          <strong className="stat-value accent">{pct(sector.backing_ratio)}</strong>
        </div>
        <div className="card metric">
          <span className="stat-label">Top-3 share</span>
          <strong className="stat-value">{pct(sector.top3_share)}</strong>
        </div>
      </div>

      <section className="card next-card">
        <span className="card-tag">Next step</span>
        <h2>Full sector detail is coming</h2>
        <p>
          The token table, the four-week backing trend and the separate “No liquidity found” list
          are built in step 3. The dashboard is the screen to review now.
        </p>
        <p className="card-foot">
          {usd(notBacked)} of this sector&apos;s market cap is not backed by liquidity.
        </p>
        <Link className="btn btn-primary" to="/dashboard">
          Back to dashboard
        </Link>
      </section>
    </div>
  )
}
