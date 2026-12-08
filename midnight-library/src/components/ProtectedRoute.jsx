import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { isAllowedUser } from '../lib/email'

// Only authenticated, email-verified @ac.bd users may see the children.
export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <div className="page-shell py-24 text-center text-slate-400" role="status">Loading your workspace...</div>
  }
  return isAllowedUser(user) ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />
}
