import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function RoleRoute({ children, allowedRoles }) {
  const { user } = useAuth()

  if (!allowedRoles.includes(user?.rol)) {
    return <Navigate to="/clientes" replace />
  }

  return children
}
