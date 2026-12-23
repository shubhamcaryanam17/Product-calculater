import { Navigate, useLocation } from 'react-router-dom'
import { useAppData } from '../hooks/useAppData'

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAppData()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }

  return children
}
