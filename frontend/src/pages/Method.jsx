import { Link } from 'react-router-dom'
import { useSnapshot } from '../lib/useSnapshot.jsx'
import { formatDateTime } from '../lib/format.js'
import { DetailSkeleton } from '../components/Skeletons.jsx'

export default function Method() {
  const { status, data: snapshot } = useSnapshot()
  const perSector = snapshot?.universe?.tokens_per_sector ?? 40
  const exclusions = snapshot?.universe?.exclusions ?? []

  if (status === 'loading') return <DetailSkeleton />

  return (
    <div className="page">
      <Link className="back-link" to="/dashboard">
        <span aria-hidden="true">←</span> Back to dashboard
      </Link>

      <header className="page-head">
        <p className="eyebrow">Method</p>
        <h1>How this is measured</h1>
        <p className="lede">
          For each Solana sector, how much of its headline market cap is actually backed by real
          pool liquidity? Market cap is a paper claim; a pool is what you can actually trade
          against.
        </p>
        <p className="meta">
          Snapshot {formatDateTime(snapshot?.generated_at)} ·{' '}
          <Link to="/">Back to the landing page</Link>
        </p>
      </header>

      <section className="card method-card" aria-label="Method definitions">
        <div className="method-grid">
          <div className="method-col">
            <div className="method-block">
              <h2>The question</h2>
              <p>
                For each Solana sector, how much of its headline market cap is actually backed by
                real pool liquidity? Market cap is a paper claim; a pool is what you can actually
                trade against.
              </p>
            </div>

            <div className="method-block">
              <h2>Sellable in one go</h2>
              <p>
                The USD that could be sold before a 2% price move, estimated with the
                constant-product impact approximation. It is an estimate, not an execution
                guarantee.
              </p>
            </div>

            <div className="method-block">
              <h2>Confidence</h2>
              <p>
                Sectors with fewer than 10 tracked tokens are flagged low confidence. Small samples
                can swing the sector total in either direction.
              </p>
            </div>
          </div>

          <div className="method-col">
            <div className="method-block">
              <h2>Backed by liquidity</h2>
              <p>
                We add up each token&apos;s share of reserves in its top Solana pools, then divide
                by the sector&apos;s circulating market cap. Only the token&apos;s side of a pool is
                counted, so a shared pool is never counted twice.
              </p>
            </div>

            <div className="method-block">
              <h2>The universe</h2>
              <p>
                Top {perSector} Solana tokens per CoinGecko category by circulating market cap, with
                each token assigned to one primary sector.
              </p>
              {exclusions.length > 0 && (
                <p className="method-note">Excluded from the universe: {exclusions.join(', ')}.</p>
              )}
            </div>

            <div className="method-block">
              <h2>Caveats</h2>
              <ul>
                <li>
                  Pools are counted on Solana only; a token may have deeper liquidity on other
                  chains that is not reflected here.
                </li>
                <li>
                  Sector membership uses CoinGecko categories plus a manual primary-sector map, so
                  new listings can lag.
                </li>
                <li>
                  Liquidity is a point-in-time snapshot and moves quickly, especially in memecoins.
                </li>
                <li>
                  Sellable sizes assume constant-product pools and a single route; real execution
                  varies with routing and volatility.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <p className="card-foot method-foot">
          Data: CoinGecko coins, categories and on-chain Solana pools. Snapshot{' '}
          {formatDateTime(snapshot?.generated_at)} · Not investment advice.
        </p>
      </section>
    </div>
  )
}
