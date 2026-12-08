import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/useAuth'
import type { UserRole } from '@/types/domain'
import { RouteFallback } from '@/components/common/RouteFallback'

interface ProtectedRouteProps {
  allowedRoles?: UserRole[]
  redirectTo?: string
}

/** Enforces authentication and optional role-based authorization on routes. */
export function ProtectedRoute({
  allowedRoles,
  redirectTo = '/login',
}: ProtectedRouteProps) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <RouteFallback />
  }

  if (!user) {
    return <Navigate to={redirectTo} state={{ from: location.pathname }} replace />
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
