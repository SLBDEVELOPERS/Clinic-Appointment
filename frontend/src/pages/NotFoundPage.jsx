import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <h2 className="text-2xl font-semibold text-slate-800 mb-2">404 - Not Found</h2>
      <p className="text-sm text-clinic-muted mb-4">
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="btn-primary">
        Go to Dashboard
      </Link>
    </div>
  )
}
