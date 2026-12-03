import { Link } from 'react-router-dom'

export default function StatCard({ label, value, foot, to }) {
  const body = (
    <>
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
      <span className="stat-foot">{foot}</span>
    </>
  )

  if (to) {
    return (
      <Link className="card stat-card" to={to}>
        {body}
      </Link>
    )
  }

  return <div className="card stat-card">{body}</div>
}
