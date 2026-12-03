import { Link, NavLink } from 'react-router-dom'
import SamplePill from './SamplePill.jsx'

function LogoMark() {
  const dots = []
  for (let y = 0; y < 3; y += 1) {
    for (let x = 0; x < 3; x += 1) {
      dots.push(<circle key={`${x}-${y}`} cx={4 + x * 8} cy={4 + y * 8} r={2.1} />)
    }
  }
  return (
    <svg className="logo-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {dots}
    </svg>
  )
}

export default function AppHeader({ isPlaceholder }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link className="brand" to="/" aria-label="RealCap home">
          <LogoMark />
          <span className="brand-text">
            <span className="brand-name">RealCap</span>
            <span className="brand-sub">Solana sector liquidity</span>
          </span>
        </Link>

        <nav className="nav" aria-label="Primary">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
          >
            Home
          </NavLink>
          <NavLink
            to="/dashboard"
            className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/method"
            className={({ isActive }) => (isActive ? 'nav-link is-active' : 'nav-link')}
          >
            Method
          </NavLink>
        </nav>

        <SamplePill show={isPlaceholder} />
      </div>
    </header>
  )
}
