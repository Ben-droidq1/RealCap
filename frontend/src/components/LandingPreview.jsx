import { Link } from 'react-router-dom'
import { pct, usd } from '../lib/format.js'

/**
 * Compact version of the dashboard hero chart for the landing page.
 * Rows are not links: the card has one clear call to action below.
 */
export default function LandingPreview({ sectors }) {
  const totalPaper = sectors.reduce((sum, sector) => sum + (sector.paper_cap ?? 0), 0)
  const totalReal = sectors.reduce((sum, sector) => sum + (sector.real_liquidity ?? 0), 0)

  return (
    <section className="card landing-preview" aria-labelledby="preview-title">
      <div className="card-head">
        <h2 id="preview-title">Backing by sector</h2>
        <span className="card-tag">Snapshot</span>
      </div>
      <p className="card-sub">Filled part = share of market cap backed by pool liquidity.</p>

      <div className="preview-rows">
        {sectors.map((sector) => {
          const ratio = sector.backing_ratio ?? 0
          return (
            <div className="preview-row" key={sector.id}>
              <span className="preview-name">{sector.name}</span>
              <span className="preview-track" aria-hidden="true">
                <span
                  className="preview-fill"
                  style={{ width: `${Math.max(ratio * 100, 0.8)}%` }}
                />
              </span>
              <span className="preview-pct">{pct(ratio)}</span>
            </div>
          )
        })}
      </div>

      <div className="preview-foot">
        <span>
          <strong>{usd(totalPaper)}</strong> tracked ·{' '}
          <strong>{pct(totalPaper > 0 ? totalReal / totalPaper : 0)}</strong> backed
        </span>
        <Link className="card-link" to="/dashboard">
          Open the full dashboard <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  )
}
