import { getExitTest } from '../lib/derive.js'

export default function ExitTestCard({ sector }) {
  const { rate, pass, total, noPool } = getExitTest(sector)

  return (
    <section className="card exit" aria-labelledby="exit-title">
      <div className="card-head">
        <h2 id="exit-title">Exit test</h2>
        <span className="card-tag">{sector.name}</span>
      </div>

      <p className="big-stat">
        {Math.round(rate * 100)}
        <span className="big-stat-unit">%</span>
      </p>
      <p className="card-copy">
        of sampled tokens could sell <strong>$10k</strong> with under 5% slippage.
      </p>
      <p className="card-foot">
        {pass} of {total} sampled tokens pass{noPool > 0 ? ` · ${noPool} with no pool` : ''}.
      </p>
    </section>
  )
}
