import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function RequireAuth({ children }) {
  const { loggedIn } = useAuth()
  return loggedIn ? children : <Navigate to="/admin/login" replace />
}
