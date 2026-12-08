import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import { toast } from 'sonner'
import { getFirebaseServices } from '@/config/firebase'
import { useAuth } from '@/context/useAuth'
import { WishlistContext, type WishlistContextValue } from '@/context/useWishlist'

const WISHLIST_STORAGE_KEY = 'madhyavarti_wishlist_v1'

function readLocalWishlist(): string[] {
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()
  const { db, configured } = getFirebaseServices()
  const [bookIds, setBookIds] = useState<string[]>(() => readLocalWishlist())

  useEffect(() => {
    if (!configured || !db || !user?.uid) return
    let active = true
    const ref = doc(db, 'wishlists', user.uid)
    getDoc(ref)
      .then((snap) => {
        if (!active || !snap.exists()) return
        const remoteIds = (snap.data()?.bookIds as string[]) || []
        setBookIds((prev) => Array.from(new Set([...prev, ...remoteIds])))
      })
      .catch(() => {
        // Retain local wishlist if Firestore read fails
      })
    return () => {
      active = false
    }
  }, [configured, db, user?.uid])

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(bookIds))
    } catch {
      // Ignore storage quota errors
    }
  }, [bookIds])

  const isWishlisted = useCallback((bookId: string) => bookIds.includes(bookId), [bookIds])

  const toggleWishlist = useCallback(
    async (bookId: string, title?: string) => {
      const exists = bookIds.includes(bookId)
      const next = exists ? bookIds.filter((id) => id !== bookId) : [...bookIds, bookId]
      setBookIds(next)

      if (exists) {
        toast.info(title ? `Removed "${title}" from wishlist` : 'Removed from wishlist')
      } else {
        toast.success(title ? `Saved "${title}" to wishlist` : 'Saved to wishlist')
      }

      if (configured && db && user?.uid) {
        try {
          await setDoc(
            doc(db, 'wishlists', user.uid),
            {
              userId: user.uid,
              bookIds: next,
              updatedAt: new Date().toISOString(),
            },
            { merge: true },
          )
        } catch {
          // Keep optimistic local wishlist state
        }
      }
    },
    [bookIds, configured, db, user],
  )

  const value = useMemo<WishlistContextValue>(
    () => ({
      bookIds,
      count: bookIds.length,
      isWishlisted,
      toggleWishlist,
    }),
    [bookIds, isWishlisted, toggleWishlist],
  )

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}
