import type { Book, BookCondition, ProductType } from '@/types/domain'

export interface SearchQueryInput {
  query: string
  categorySlug?: string
  authorSlug?: string
  publisherSlug?: string
  productType?: ProductType | 'all'
  condition?: BookCondition | 'all'
  language?: string
  minPrice?: number
  maxPrice?: number
  inStockOnly?: boolean
  sortBy?: 'relevance' | 'price_asc' | 'price_desc' | 'newest' | 'popularity' | 'discount'
  page?: number
  pageSize?: number
}

export interface SearchResultPage {
  items: Book[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

export interface SearchEngineProvider {
  searchBooks(input: SearchQueryInput, sourceBooks?: Book[]): Promise<SearchResultPage>
}

/**
 * Token-based search engine for v1 (Firestore `array-contains` / client-side ranking).
 * Designed behind `SearchEngineProvider` so a dedicated search service can be swapped in
 * without changing any catalogue UI components.
 */
export const defaultBookSearchProvider: SearchEngineProvider = {
  async searchBooks(input: SearchQueryInput, sourceBooks: Book[] = []): Promise<SearchResultPage> {
    const q = input.query.trim().toLowerCase()
    const page = Math.max(1, input.page ?? 1)
    const pageSize = Math.max(1, input.pageSize ?? 12)

    let filtered = sourceBooks.filter((book) => book.isActive)

    if (q) {
      filtered = filtered.filter((book) => {
        const haystack = [
          book.title,
          book.subtitle || '',
          book.authorName,
          book.publisherName,
          book.stationeryAttributes?.brand || '',
          book.isbn13,
          book.isbn10 || '',
          book.sku,
          book.categoryName,
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(q)
      })
    }

    if (input.categorySlug) {
      filtered = filtered.filter((b) => b.categorySlug === input.categorySlug)
    }
    if (input.authorSlug) {
      filtered = filtered.filter((b) => b.authorSlug === input.authorSlug)
    }
    if (input.publisherSlug) {
      filtered = filtered.filter((b) => b.publisherSlug === input.publisherSlug)
    }
    if (input.productType && input.productType !== 'all') {
      filtered = filtered.filter((b) => (b.productType ?? 'book') === input.productType)
    }
    if (input.condition && input.condition !== 'all') {
      filtered = filtered.filter((b) => (b.condition ?? 'new') === input.condition)
    }
    if (input.language && input.language !== 'all') {
      filtered = filtered.filter((b) => b.language.toLowerCase() === input.language?.toLowerCase())
    }
    if (typeof input.minPrice === 'number') {
      filtered = filtered.filter((b) => b.sellingPrice >= input.minPrice!)
    }
    if (typeof input.maxPrice === 'number') {
      filtered = filtered.filter((b) => b.sellingPrice <= input.maxPrice!)
    }
    if (input.inStockOnly) {
      filtered = filtered.filter((b) => b.availableQuantity > 0)
    }

    const sorted = [...filtered]
    switch (input.sortBy) {
      case 'price_asc':
        sorted.sort((a, b) => a.sellingPrice - b.sellingPrice)
        break
      case 'price_desc':
        sorted.sort((a, b) => b.sellingPrice - a.sellingPrice)
        break
      case 'newest':
        sorted.sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        break
      case 'popularity':
        sorted.sort((a, b) => b.salesCount - a.salesCount)
        break
      case 'discount':
        sorted.sort((a, b) => b.discountPercentage - a.discountPercentage)
        break
      default:
        break
    }

    const start = (page - 1) * pageSize
    const items = sorted.slice(start, start + pageSize)

    return {
      items,
      total: sorted.length,
      page,
      pageSize,
      hasMore: start + pageSize < sorted.length,
    }
  },
}
