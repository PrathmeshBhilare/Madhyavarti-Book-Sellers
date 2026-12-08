import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { CartContext, type CartContextValue } from '@/context/useCart'
import type { Book, CartItem } from '@/types/domain'

const CART_STORAGE_KEY = 'deccan_folio_cart_v1'

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY)
      return raw ? (JSON.parse(raw) as CartItem[]) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
    } catch {
      // Ignore quota errors in restricted browsers
    }
  }, [items])

  const addItem = useCallback((book: Book, quantity = 1) => {
    if (book.availableQuantity <= 0) return
    setItems((prev) => {
      const existing = prev.find((i) => i.bookId === book.id)
      if (existing) {
        const nextQty = Math.min(existing.quantity + quantity, book.availableQuantity)
        return prev.map((i) =>
          i.bookId === book.id
            ? { ...i, quantity: nextQty, maxAvailable: book.availableQuantity }
            : i,
        )
      }
      return [
        ...prev,
        {
          bookId: book.id,
          slug: book.slug,
          title: book.title,
          authorName: book.authorName,
          coverUrl: book.coverUrl,
          sku: book.sku,
          mrp: book.mrp,
          sellingPrice: book.sellingPrice,
          quantity: Math.min(quantity, book.availableQuantity),
          maxAvailable: book.availableQuantity,
        },
      ]
    })
  }, [])

  const removeItem = useCallback((bookId: string) => {
    setItems((prev) => prev.filter((i) => i.bookId !== bookId))
  }, [])

  const updateQuantity = useCallback((bookId: string, quantity: number) => {
    setItems((prev) =>
      prev
        .map((i) => {
          if (i.bookId !== bookId) return i
          const clamped = Math.max(0, Math.min(quantity, i.maxAvailable))
          return { ...i, quantity: clamped }
        })
        .filter((i) => i.quantity > 0),
    )
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
  }, [])

  const itemCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items])
  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.sellingPrice * i.quantity, 0),
    [items],
  )

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount,
      subtotal,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
    }),
    [items, itemCount, subtotal, addItem, removeItem, updateQuantity, clearCart],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
