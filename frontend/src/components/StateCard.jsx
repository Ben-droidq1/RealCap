/**
 * Shared full-page state for empty, error and not-found screens.
 * The action is a real button (retry) or a link supplied by the caller.
 */
export default function StateCard({ title, children, action, tone = 'neutral' }) {
  return (
    <div className="page">
      <section className={`state-card state-${tone}`} role={tone === 'error' ? 'alert' : 'status'}>
        <h1>{title}</h1>
        <div className="state-copy">{children}</div>
        {action}
      </section>
    </div>
  )
}
