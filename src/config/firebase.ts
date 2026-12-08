import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app'
import { connectAuthEmulator, getAuth, type Auth } from 'firebase/auth'
import { connectFirestoreEmulator, getFirestore, type Firestore } from 'firebase/firestore'
import { appConfig, isFirebaseConfigured } from '@/config/env'

let firebaseApp: FirebaseApp | null = null
let firebaseAuth: Auth | null = null
let firestoreDb: Firestore | null = null
let emulatorsConnected = false

/**
 * Lazily initializes Firebase services when credentials are configured.
 * Returns null clients in local mock mode so the storefront & admin UI
 * remain testable without requiring an active Firebase project or Blaze plan.
 */
export function getFirebaseServices(): {
  app: FirebaseApp | null
  auth: Auth | null
  db: Firestore | null
  configured: boolean
} {
  if (!isFirebaseConfigured()) {
    return { app: null, auth: null, db: null, configured: false }
  }

  if (!firebaseApp) {
    firebaseApp = getApps().length > 0 ? getApp() : initializeApp(appConfig.firebase)
    firebaseAuth = getAuth(firebaseApp)
    firestoreDb = getFirestore(firebaseApp)

    if (appConfig.useFirebaseEmulators && !emulatorsConnected) {
      connectAuthEmulator(firebaseAuth, 'http://127.0.0.1:9099', { disableWarnings: true })
      connectFirestoreEmulator(firestoreDb, '127.0.0.1', 8080)
      emulatorsConnected = true
    }
  }

  return {
    app: firebaseApp,
    auth: firebaseAuth,
    db: firestoreDb,
    configured: true,
  }
}
