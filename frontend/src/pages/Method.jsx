import { Link } from 'react-router-dom'

export default function Method() {
  return (
    <div className="page">
      <Link className="back-link" to="/dashboard">
        <span aria-hidden="true">←</span> Back to dashboard
      </Link>

      <header className="page-head">
        <p className="eyebrow">Method</p>
        <h1>How this is measured</h1>
        <p className="lede">
          Plain-language definitions for paper cap, real liquidity, backing ratio and the exit
          test.
        </p>
      </header>

      <section className="card next-card">
        <span className="card-tag">Next step</span>
        <h2>The full method page lands in step 4</h2>
        <p>
          The dashboard&apos;s “How we measure” link, share features, landing page and polish are
          the final build pass. This route is a placeholder so the navigation never dead-ends.
        </p>
        <Link className="btn btn-primary" to="/dashboard">
          Back to dashboard
        </Link>
      </section>
    </div>
  )
}
