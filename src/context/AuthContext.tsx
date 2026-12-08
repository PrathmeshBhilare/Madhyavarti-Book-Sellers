import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { getFirebaseServices } from '@/config/firebase'
import { AuthContext, type AuthContextValue } from '@/context/useAuth'
import type { UserProfile, UserRole } from '@/types/domain'

const LOCAL_SESSION_KEY = 'deccan_folio_mock_session_v1'

function readStoredMockSession(): UserProfile | null {
  try {
    const stored = localStorage.getItem(LOCAL_SESSION_KEY)
    return stored ? (JSON.parse(stored) as UserProfile) : null
  } catch {
    localStorage.removeItem(LOCAL_SESSION_KEY)
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { auth, db, configured } = getFirebaseServices()
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null)
  const [user, setUser] = useState<UserProfile | null>(() =>
    !configured || !auth ? readStoredMockSession() : null,
  )
  const [loading, setLoading] = useState<boolean>(() => Boolean(configured && auth))

  const loadFirestoreProfile = useCallback(
    async (fbUser: User): Promise<UserProfile> => {
      const now = new Date().toISOString()
      if (!db) {
        return {
          uid: fbUser.uid,
          email: fbUser.email || '',
          displayName: fbUser.displayName || 'Reader',
          role: 'customer',
          emailVerified: fbUser.emailVerified,
          addresses: [],
          createdAt: now,
          updatedAt: now,
        }
      }

      const ref = doc(db, 'users', fbUser.uid)
      const snap = await getDoc(ref)
      if (snap.exists()) {
        const data = snap.data() as UserProfile
        return { ...data, emailVerified: fbUser.emailVerified }
      }

      const freshProfile: UserProfile = {
        uid: fbUser.uid,
        email: fbUser.email || '',
        displayName: fbUser.displayName || 'Reader',
        role: 'customer',
        emailVerified: fbUser.emailVerified,
        addresses: [],
        createdAt: now,
        updatedAt: now,
      }
      await setDoc(ref, freshProfile)
      return freshProfile
    },
    [db],
  )

  useEffect(() => {
    if (!configured || !auth) {
      return
    }

    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser)
      if (!fbUser) {
        setUser(null)
        setLoading(false)
        return
      }
      try {
        const profile = await loadFirestoreProfile(fbUser)
        setUser(profile)
      } catch (err) {
        console.error('Failed to load user profile:', err)
        setUser(null)
      } finally {
        setLoading(false)
      }
    })

    return () => unsubscribe()
  }, [auth, configured, loadFirestoreProfile])

  const signIn = useCallback(
    async (email: string, password: string) => {
      if (!configured || !auth) {
        throw new Error(
          'Firebase Authentication is not configured yet. Populate .env.local with your Firebase project credentials to sign in.',
        )
      }
      const cred = await signInWithEmailAndPassword(auth, email, password)
      const profile = await loadFirestoreProfile(cred.user)
      setUser(profile)
    },
    [auth, configured, loadFirestoreProfile],
  )

  const register = useCallback(
    async ({
      name,
      email,
      password,
      phone,
    }: {
      name: string
      email: string
      password: string
      phone?: string
    }) => {
      if (!configured || !auth || !db) {
        throw new Error(
          'Firebase Authentication is not configured yet. Populate .env.local with your Firebase project credentials to create an account.',
        )
      }
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(cred.user, { displayName: name })
      const now = new Date().toISOString()
      const profile: UserProfile = {
        uid: cred.user.uid,
        email,
        displayName: name,
        phone: phone || '',
        role: 'customer',
        emailVerified: cred.user.emailVerified,
        addresses: [],
        createdAt: now,
        updatedAt: now,
      }
      await setDoc(doc(db, 'users', cred.user.uid), profile)
      await sendEmailVerification(cred.user)
      setUser(profile)
    },
    [auth, configured, db],
  )

  const logout = useCallback(async () => {
    if (configured && auth) {
      await signOut(auth)
    }
    localStorage.removeItem(LOCAL_SESSION_KEY)
    setUser(null)
    setFirebaseUser(null)
  }, [auth, configured])

  const requestPasswordReset = useCallback(
    async (email: string) => {
      if (!configured || !auth) {
        throw new Error('Firebase Authentication is not configured.')
      }
      await sendPasswordResetEmail(auth, email)
    },
    [auth, configured],
  )

  const resendVerification = useCallback(async () => {
    if (!configured || !auth || !auth.currentUser) {
      throw new Error('No authenticated Firebase user session.')
    }
    await sendEmailVerification(auth.currentUser)
  }, [auth, configured])

  const refreshProfile = useCallback(async () => {
    if (configured && auth?.currentUser) {
      await auth.currentUser.reload()
      const profile = await loadFirestoreProfile(auth.currentUser)
      setUser(profile)
    }
  }, [auth, configured, loadFirestoreProfile])

  const hasRole = useCallback(
    (roles: UserRole[]) => {
      if (!user) return false
      return roles.includes(user.role)
    },
    [user],
  )

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      firebaseUser,
      loading,
      isFirebaseLive: configured,
      signIn,
      register,
      logout,
      requestPasswordReset,
      resendVerification,
      refreshProfile,
      hasRole,
    }),
    [
      user,
      firebaseUser,
      loading,
      configured,
      signIn,
      register,
      logout,
      requestPasswordReset,
      resendVerification,
      refreshProfile,
      hasRole,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
