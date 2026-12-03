import { Link } from 'react-router-dom'
import { getTopTokens } from '../lib/derive.js'
import { pct, usd } from '../lib/format.js'

export default function InsideSector({ sector, sectors, onChange }) {
  const tokens = getTopTokens(sector, 5)

  return (
    <section className="card inside" aria-labelledby="inside-title">
      <div className="card-head">
        <h2 id="inside-title" className="inline-title">
          Inside{' '}
          <span className="select-wrap">
            <select
              value={sector.id}
              onChange={(event) => onChange(event.target.value)}
              aria-label="Choose a sector to preview"
            >
              {sectors.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
            <span className="select-chevron" aria-hidden="true">
              ▾
            </span>
          </span>
        </h2>
        <span className="card-tag">{sector.token_count} tokens</span>
      </div>

      <ul className="mini-list">
        {tokens.map((token) => {
          const noPool = token.no_pool_data || !(token.liquidity > 0)
          return (
            <li key={token.symbol} className="mini-item">
              <div className="mini-top">
                <span className="mini-sym">{token.symbol}</span>
                <span className={noPool ? 'mini-pct mini-pct-none' : 'mini-pct'}>
                  {noPool ? 'No pool' : pct(token.backing_ratio)}
                </span>
              </div>
              <div className="mini-track" aria-hidden="true">
                <span
                  className={noPool ? 'mini-fill mini-fill-none' : 'mini-fill'}
                  style={{ width: `${noPool ? 0 : Math.max((token.backing_ratio ?? 0) * 100, 0.6)}%` }}
                />
              </div>
              <div className="mini-foot">
                <span>{usd(token.market_cap)} cap</span>
                <span>{noPool ? 'No liquidity found' : `${usd(token.liquidity)} liquidity`}</span>
              </div>
            </li>
          )
        })}
      </ul>

      <Link className="card-link" to={`/sector/${sector.id}`}>
        Open {sector.name} detail <span aria-hidden="true">→</span>
      </Link>
    </section>
  )
}
