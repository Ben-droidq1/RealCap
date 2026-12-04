import ArtBackground from './ArtBackground.jsx'

export function LandingSkeleton() {
  return (
    <div className="landing" aria-busy="true" aria-label="Loading landing page">
      <div className="landing-art" aria-hidden="true" />

      <section className="landing-hero">
        <div className="landing-hero-inner">
          <div className="hero-copy">
            <span className="sk sk-eyebrow" />
            <span className="sk sk-hero-title" />
            <span className="sk sk-hero-title sk-hero-title-2" />
            <span className="sk sk-lede" />
            <span className="sk sk-lede sk-short" />
            <span className="sk sk-meta" />
            <div className="hero-cta-sk">
              <span className="sk sk-cta" />
              <span className="sk sk-cta" />
            </div>
          </div>
        </div>
      </section>

      <div className="landing-body">
        <div className="hero-stats">
          {[0, 1, 2, 3].map((key) => (
            <div className="hero-stat" key={key}>
              <span className="sk sk-label" />
              <span className="sk sk-value" />
              <span className="sk sk-foot" />
            </div>
          ))}
        </div>

        <div className="landing-gap">
          <span className="sk sk-eyebrow" />
          <span className="sk sk-lede" />
        </div>

        <div className="card landing-preview">
          <span className="sk sk-h2" />
          <span className="sk sk-sub" />
          {[0, 1, 2, 3, 4, 5].map((key) => (
            <div className="sk-preview-row" key={key}>
              <span className="sk sk-name" />
              <span className="sk sk-bar" />
              <span className="sk sk-num" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function DashboardSkeleton() {
  return (
    <div className="page page-art" aria-busy="true" aria-label="Loading dashboard">
      <ArtBackground />
      <div className="page-head">
        <span className="sk sk-eyebrow" />
        <span className="sk sk-title" />
        <span className="sk sk-lede" />
        <span className="sk sk-meta" />
      </div>

      <div className="stat-grid">
        {[0, 1, 2].map((key) => (
          <div className="card stat-card" key={key}>
            <span className="sk sk-label" />
            <span className="sk sk-value" />
            <span className="sk sk-foot" />
          </div>
        ))}
      </div>

      <div className="dash-grid">
        <div className="card chart-card">
          <div className="chart-head">
            <div>
              <span className="sk sk-h2" />
              <span className="sk sk-sub" />
            </div>
          </div>
          <div className="chart-rows">
            {[0, 1, 2, 3, 4, 5].map((key) => (
              <div className="sk-row" key={key}>
                <span className="sk sk-name" />
                <span className="sk sk-bar" />
                <span className="sk sk-num" />
              </div>
            ))}
          </div>
        </div>

        <div className="rail">
          {[0, 1, 2].map((key) => (
            <div className="card" key={key}>
              <span className="sk sk-h2" />
              <span className="sk sk-line" />
              <span className="sk sk-line sk-short" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function DetailSkeleton() {
  return (
    <div className="page" aria-busy="true" aria-label="Loading">
      <span className="sk sk-back" />
      <div className="page-head">
        <span className="sk sk-eyebrow" />
        <span className="sk sk-title" />
        <span className="sk sk-lede" />
      </div>
      <div className="detail-grid">
        {[0, 1, 2, 3].map((key) => (
          <div className="card metric" key={key}>
            <span className="sk sk-label" />
            <span className="sk sk-value" />
          </div>
        ))}
      </div>
    </div>
  )
}
