import { Link } from 'react-router-dom'
import { pct, usd } from '../lib/format.js'
import LowConfidence from './LowConfidence.jsx'

export default function BackingChart({ sectors }) {
  const totalPaper = sectors.reduce((sum, sector) => sum + (sector.paper_cap ?? 0), 0)
  const totalReal = sectors.reduce((sum, sector) => sum + (sector.real_liquidity ?? 0), 0)

  return (
    <section className="card chart-card" aria-labelledby="chart-title">
      <div className="chart-head">
        <div>
          <h2 id="chart-title">Backing by sector</h2>
          <p className="card-sub">
            Each row is 100% of that sector&apos;s market cap. The filled part is backed by
            liquidity.
          </p>
        </div>
        <div className="legend">
          <span className="legend-item">
            <span className="legend-swatch legend-fill" aria-hidden="true" />
            Backed by liquidity
          </span>
          <span className="legend-item">
            <span className="legend-swatch legend-track" aria-hidden="true" />
            Not backed
          </span>
        </div>
      </div>

      <div className="chart-rows">
        {sectors.map((sector) => {
          const ratio = sector.backing_ratio ?? 0
          const wow = sector.wow_change_pp ?? 0
          const up = wow >= 0
          const label = [
            `${sector.name}: ${pct(ratio)} backed by liquidity, ${pct(1 - ratio)} not backed.`,
            `Paper cap ${usd(sector.paper_cap)}.`,
            `Week over week ${up ? 'up' : 'down'} ${Math.abs(wow).toFixed(1)} points.`,
            sector.low_confidence ? 'Low confidence.' : '',
            'View sector detail.',
          ]
            .filter(Boolean)
            .join(' ')

          return (
            <Link key={sector.id} className="sector-row" to={`/sector/${sector.id}`} aria-label={label}>
              <span className="sector-id">
                <span className="sector-name">
                  {sector.name}
                  {sector.low_confidence && <LowConfidence />}
                </span>
                <span className="sector-cap">{usd(sector.paper_cap)} paper cap</span>
              </span>

              <span className="sector-bar" aria-hidden="true">
                <span
                  className="sector-fill"
                  style={{ width: `${Math.max(ratio * 100, 0.6)}%` }}
                />
              </span>

              <span className="sector-num">
                <span className="sector-pct">{pct(ratio)}</span>
                <span className={up ? 'wow wow-up' : 'wow wow-down'}>
                  <span aria-hidden="true">{up ? '▲' : '▼'}</span>{' '}
                  {up ? '+' : ''}
                  {wow.toFixed(1)} pts
                </span>
              </span>
            </Link>
          )
        })}
      </div>

      <div className="chart-total">
        <span>
          <strong>{usd(totalPaper)}</strong> paper cap tracked
        </span>
        <span>
          <strong>{usd(totalReal)}</strong> backed by liquidity
        </span>
        <span>
          <strong>{pct(totalPaper > 0 ? totalReal / totalPaper : 0)}</strong> overall
        </span>
      </div>
    </section>
  )
}
