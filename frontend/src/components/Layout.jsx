import { Outlet } from 'react-router-dom'
import { useSnapshot } from '../lib/useSnapshot.jsx'
import AppHeader from './AppHeader.jsx'
import SiteFooter from './SiteFooter.jsx'

export default function Layout() {
  const { data } = useSnapshot()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <AppHeader isPlaceholder={Boolean(data?.is_placeholder)} />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter snapshot={data} />
    </>
  )
}
