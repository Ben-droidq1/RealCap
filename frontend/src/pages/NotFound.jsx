import { Link } from 'react-router-dom'
import StateCard from '../components/StateCard.jsx'

export default function NotFound() {
  return (
    <StateCard
      title="Page not found"
      action={
        <Link className="btn btn-primary" to="/dashboard">
          Go to dashboard
        </Link>
      }
    >
      <p>That route does not exist. The dashboard is the main screen.</p>
    </StateCard>
  )
}
