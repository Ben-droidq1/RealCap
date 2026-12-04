import { Link } from 'react-router-dom'
import { useSnapshot } from '../lib/useSnapshot.jsx'
import { getStats, sortSectors } from '../lib/derive.js'
import { formatDateTime, num, pct, usd } from '../lib/format.js'
import LandingPreview from '../components/LandingPreview.jsx'
import StateCard from '../components/StateCard.jsx'
import { LandingSkeleton } from '../components/Skeletons.jsx'

export default function Landing() {
  const { status, data: snapshot, retry } = useSnapshot()
  const sectors = sortSectors(snapshot?.sectors ?? [])
  const stats = getStats(sectors)
  const totalTokens = sectors.reduce((sum, sector) => sum + (sector.token_count ?? 0), 0)
  const totalPaper = sectors.reduce((sum, sector) => sum + (sector.paper_cap ?? 0), 0)
  const totalReal = sectors.reduce((sum, sector) => sum + (sector.real_liquidity ?? 0), 0)
  const overall = totalPaper > 0 ? totalReal / totalPaper : 0
  const lowConfidence = sectors.filter((sector) => sector.low_confidence).length
  const thinness =
    stats.most && stats.least && stats.least.backing_ratio > 0
      ? stats.most.backing_ratio / stats.least.backing_ratio
      : null

  if (status === 'loading') return <LandingSkeleton />

  if (status === 'error') {
    return (
      <StateCard
        title="We couldn't load the snapshot"
        tone="error"
        action={
          <button type="button" className="btn btn-primary" onClick={retry}>
            Try again
          </button>
        }
      >
        <p>The data file did not load. Check that the snapshot exists and try again.</p>
      </StateCard>
    )
  }

  if (!sectors.length) {
    return (
      <StateCard
        title="No sector data yet"
        action={
          <button type="button" className="btn btn-primary" onClick={retry}>
            Reload
          </button>
        }
      >
        <p>The snapshot loaded, but it contains no sectors. The pipeline may still be running.</p>
      </StateCard>
    )
  }

  return (
    <div className="landing">
      <div className="landing-art" aria-hidden="true" />

      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">CoinGecko × Solana · Data story</p>
            <h1 id="landing-title" className="pixel-title">
              Paper <span className="hero-accent">vs. Real</span>
            </h1>
            <p className="lede landing-lede">
              For every Solana sector, how much of its headline market cap is actually backed by
              real pool liquidity?
            </p>
            <p className="meta landing-meta">
              {sectors.length} sectors · {num(totalTokens)} tokens · Snapshot{' '}
              {formatDateTime(snapshot?.generated_at)}
            </p>

            <div className="hero-ctas">
              <Link className="btn btn-primary btn-lg" to="/dashboard">
                See the gap <span aria-hidden="true">↓</span>
              </Link>
              <Link className="btn btn-ghost btn-lg" to="/method">
                How we measure
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="landing-body">
        <section className="hero-stats" aria-label="Headline stats">
          <div className="hero-stat">
            <span className="stat-label">Market cap tracked</span>
            <strong>{usd(totalPaper)}</strong>
            <small>across {sectors.length} sectors</small>
          </div>
          <div className="hero-stat">
            <span className="stat-label">Backed by liquidity</span>
            <strong>{usd(totalReal)}</strong>
            <small>Solana pools only</small>
          </div>
          <div className="hero-stat">
            <span className="stat-label">Overall backed</span>
            <strong className="accent">{pct(overall)}</strong>
            <small>share of cap in pools</small>
          </div>
          <div className="hero-stat">
            <span className="stat-label">Tokens tracked</span>
            <strong>{num(totalTokens)}</strong>
            <small>
              {lowConfidence > 0 ? `${lowConfidence} low confidence` : 'full sample'}
            </small>
          </div>
        </section>

        <section className="landing-gap" aria-label="The gap">
          <p className="eyebrow">The gap</p>
          <p>
            {stats.most.name} is the most backed sector at{' '}
            <strong>{pct(stats.most.backing_ratio)}</strong>. {stats.least.name} is the least at{' '}
            <strong>{pct(stats.least.backing_ratio)}</strong>
            {thinness ? ` — ${thinness.toFixed(1)}× thinner.` : '.'}
          </p>
        </section>

        <div className="landing-chart">
          <LandingPreview sectors={sectors} />
        </div>
      </div>
    </div>
  )
}
