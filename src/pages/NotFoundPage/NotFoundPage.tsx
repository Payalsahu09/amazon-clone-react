import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="container section">
      <div className="emptyState">
        <div className="emptyTitle">Page not found</div>
        <div className="emptySubtitle">
          <Link to="/" className="link">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  )
}


