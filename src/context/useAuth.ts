import { createContext, useContext } from 'react'
import type { User } from 'firebase/auth'
import type { UserProfile, UserRole } from '@/types/domain'

export interface AuthContextValue {
  user: UserProfile | null
  firebaseUser: User | null
  loading: boolean
  isFirebaseLive: boolean
  signIn: (email: string, password: string) => Promise<void>
  register: (payload: { name: string; email: string; password: string; phone?: string }) => Promise<void>
  logout: () => Promise<void>
  requestPasswordReset: (email: string) => Promise<void>
  resendVerification: () => Promise<void>
  refreshProfile: () => Promise<void>
  hasRole: (roles: UserRole[]) => boolean
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return ctx
}
