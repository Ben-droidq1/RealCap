import { Link } from 'react-router-dom'
import { useSnapshot } from '../lib/useSnapshot.jsx'
import { sortSectors } from '../lib/derive.js'
import { formatDateTime, num } from '../lib/format.js'
import ArtBackground from '../components/ArtBackground.jsx'
import LandingPreview from '../components/LandingPreview.jsx'
import StateCard from '../components/StateCard.jsx'
import { LandingSkeleton } from '../components/Skeletons.jsx'

export default function Landing() {
  const { status, data: snapshot, retry } = useSnapshot()
  const sectors = sortSectors(snapshot?.sectors ?? [])
  const totalTokens = sectors.reduce((sum, sector) => sum + (sector.token_count ?? 0), 0)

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
    <div className="page landing">
      <ArtBackground variant="landing" />

      <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-copy">
          <p className="eyebrow">Solana sector liquidity tracker</p>
          <h1 id="landing-title">
            Market cap is paper.
            <span className="hero-accent">Liquidity is real.</span>
          </h1>
          <p className="lede landing-lede">
            For every Solana sector, see how much of its headline market cap is actually backed by
            pool liquidity — and what that means for a $10k exit.
          </p>

          <div className="hero-ctas">
            <Link className="btn btn-primary btn-lg" to="/dashboard">
              Explore sectors <span aria-hidden="true">→</span>
            </Link>
            <Link className="btn btn-ghost btn-lg" to="/method">
              How we measure
            </Link>
          </div>

          <p className="meta landing-meta">
            Snapshot {formatDateTime(snapshot?.generated_at)} · {sectors.length} sectors ·{' '}
            {num(totalTokens)} tokens tracked
          </p>
        </div>

        <LandingPreview sectors={sectors} />
      </section>
    </div>
  )
}
