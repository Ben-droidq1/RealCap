import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSnapshot } from '../lib/useSnapshot.jsx'
import { getStats, getWeeklyNote, sortSectors } from '../lib/derive.js'
import { formatDateTime, num, pct, usd } from '../lib/format.js'
import { downloadShareCard } from '../lib/shareCard.js'
import StatCard from '../components/StatCard.jsx'
import BackingChart from '../components/BackingChart.jsx'
import InsideSector from '../components/InsideSector.jsx'
import ExitTestCard from '../components/ExitTestCard.jsx'
import WeeklyNote from '../components/WeeklyNote.jsx'
import TokenCheck from '../components/TokenCheck.jsx'
import ArtBackground from '../components/ArtBackground.jsx'
import StateCard from '../components/StateCard.jsx'
import { DashboardSkeleton } from '../components/Skeletons.jsx'

export default function Dashboard() {
  const { status, data: snapshot, retry } = useSnapshot()
  const [selectedId, setSelectedId] = useState(null)
  const [downloading, setDownloading] = useState(false)
  const [shareError, setShareError] = useState(false)

  const sectors = sortSectors(snapshot?.sectors ?? [])
  const stats = getStats(sectors)
  const note = getWeeklyNote(snapshot, sectors)
  const selected = sectors.find((sector) => sector.id === selectedId) ?? sectors[0] ?? null
  const totalTokens = sectors.reduce((sum, sector) => sum + (sector.token_count ?? 0), 0)

  async function handleDownload() {
    if (downloading) return
    setDownloading(true)
    setShareError(false)
    try {
      await downloadShareCard({ sectors, snapshot })
    } catch (error) {
      console.error('Share card export failed', error)
      setShareError(true)
    } finally {
      setDownloading(false)
    }
  }

  if (status === 'loading') return <DashboardSkeleton />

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

  if (!sectors.length || !selected || !stats.most || !stats.least || !stats.gap) {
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
    <div className="page page-art">
      <ArtBackground />
      <header className="page-head">
        <p className="eyebrow">Solana sector liquidity tracker</p>
        <h1>Backing by sector</h1>
        <p className="lede">
          How much of each sector&apos;s market cap is actually backed by Solana pool liquidity.
        </p>
        <p className="meta">
          Snapshot {formatDateTime(snapshot?.generated_at)} · {sectors.length} sectors ·{' '}
          {num(totalTokens)} tokens tracked ·{' '}
          <Link to="/method">How we measure</Link>
        </p>
      </header>

      <section className="stat-grid" aria-label="Headline stats">
        <StatCard
          label="Most backed"
          value={pct(stats.most.backing_ratio)}
          foot={`${stats.most.name} · ${usd(stats.most.paper_cap)} paper cap`}
          to={`/sector/${stats.most.id}`}
        />
        <StatCard
          label="Least backed"
          value={pct(stats.least.backing_ratio)}
          foot={`${stats.least.name} · ${usd(stats.least.paper_cap)} paper cap`}
          to={`/sector/${stats.least.id}`}
        />
        <StatCard
          label="Biggest gap"
          value={usd((stats.gap.paper_cap ?? 0) - (stats.gap.real_liquidity ?? 0))}
          foot={`${stats.gap.name} · paper cap outside pool depth`}
          to={`/sector/${stats.gap.id}`}
        />
      </section>

      <div className="dash-grid">
        <BackingChart sectors={sectors} />

        <aside className="rail" aria-label="Sector detail rail">
          <InsideSector sector={selected} sectors={sectors} onChange={setSelectedId} />
          <ExitTestCard sector={selected} />
          <WeeklyNote
            note={note}
            onDownload={handleDownload}
            downloading={downloading}
            shareError={shareError}
          />
          <TokenCheck />
        </aside>
      </div>
    </div>
  )
}
