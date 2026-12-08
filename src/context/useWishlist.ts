import { createContext, useContext } from 'react'

export interface WishlistContextValue {
  bookIds: string[]
  count: number
  isWishlisted: (bookId: string) => boolean
  toggleWishlist: (bookId: string, title?: string) => Promise<void>
}

export const WishlistContext = createContext<WishlistContextValue | null>(null)

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext)
  if (!ctx) {
    throw new Error('useWishlist must be used inside WishlistProvider')
  }
  return ctx
}
