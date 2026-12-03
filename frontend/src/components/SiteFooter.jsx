import { formatDateTime } from '../lib/format.js'

export default function SiteFooter({ snapshot }) {
  const universe = snapshot?.universe
  const exclusions = universe?.exclusions?.length ? universe.exclusions.join(', ') : ''

  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <p>
          <strong>Universe.</strong> Up to {universe?.tokens_per_sector ?? 40} Solana tokens per
          sector{exclusions ? `, excluding ${exclusions}` : ''}. Circulating market cap, Solana
          pools only.
        </p>
        {snapshot?.is_placeholder && (
          <p className="footer-sample">
            <strong>Sample data.</strong> Every figure is a placeholder until the live pipeline
            writes the real snapshot.
          </p>
        )}
        <p className="footer-meta">
          Snapshot {formatDateTime(snapshot?.generated_at)} · Not investment advice.
        </p>
      </div>
    </footer>
  )
}
