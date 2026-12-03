import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Landing from './pages/Landing.jsx'
import Dashboard from './pages/Dashboard.jsx'
import SectorDetail from './pages/SectorDetail.jsx'
import TokenPage from './pages/TokenPage.jsx'
import Method from './pages/Method.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/sector/:id" element={<SectorDetail />} />
        <Route path="/token" element={<TokenPage />} />
        <Route path="/method" element={<Method />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
