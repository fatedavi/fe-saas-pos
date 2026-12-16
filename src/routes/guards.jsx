import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/features/auth/context/AuthContext'
import { ROLE_HOME } from '@/config/roles'
import { paths } from '@/routes/paths'

export function RequireAuth() {
  const { isAuthenticated, user, logout } = useAuth()
  const location = useLocation()

  if (!isAuthenticated || !user) {
    const redirect = encodeURIComponent(`${location.pathname}${location.search}`)
    return <Navigate to={`${paths.login}?redirect=${redirect}`} replace />
  }

  if (!ROLE_HOME[user.role]) {
    logout()
    return <Navigate to={paths.login} replace />
  }

  return <Outlet />
}

export function RequireRole({ allow }) {
  const { isAuthenticated, user, logout } = useAuth()

  if (!isAuthenticated || !user) {
    return <Navigate to={paths.login} replace />
  }

  if (!ROLE_HOME[user.role]) {
    logout()
    return <Navigate to={paths.login} replace />
  }

  if (!allow.includes(user.role)) {
    return <Navigate to={ROLE_HOME[user.role] || paths.forbidden} replace />
  }

  return <Outlet />
}

export function GuestOnly() {
  const { isAuthenticated, user, logout } = useAuth()

  if (isAuthenticated && user) {
    const home = ROLE_HOME[user.role]
    if (!home) {
      logout()
      return <Outlet />
    }
    return <Navigate to={home} replace />
  }

  return <Outlet />
}
