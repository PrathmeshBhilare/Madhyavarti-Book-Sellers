import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  where,
  type DocumentData,
  type QueryConstraint,
  type QueryDocumentSnapshot,
} from 'firebase/firestore'
import { appConfig } from '@/config/env'
import { getFirebaseServices } from '@/config/firebase'
import {
  DEMO_AUTHORS,
  DEMO_BANNERS,
  DEMO_BOOKS,
  DEMO_CATEGORIES,
  DEMO_PUBLISHERS,
  DEMO_STORE_SETTINGS,
} from '@/data/seedData'
import { defaultBookSearchProvider, type SearchQueryInput, type SearchResultPage } from '@/lib/search'
import type { Author, Banner, Book, Category, Publisher, StoreSettings } from '@/types/domain'

export interface PaginatedBooksParams {
  categorySlug?: string
  authorSlug?: string
  publisherSlug?: string
  productType?: SearchQueryInput['productType']
  condition?: SearchQueryInput['condition']
  flag?: 'bestseller' | 'new_arrival' | 'featured' | 'discounted' | 'second_hand'
  sortBy?: SearchQueryInput['sortBy']
  language?: string
  inStockOnly?: boolean
  minPrice?: number
  maxPrice?: number
  search?: string
  pageSize?: number
  page?: number
  cursor?: QueryDocumentSnapshot<DocumentData> | null
}

export interface PaginatedBooksResponse extends SearchResultPage {
  nextCursor: QueryDocumentSnapshot<DocumentData> | null
  sourceMode: 'firestore' | 'demo'
}

export const catalogueService = {
  async listBooks(params: PaginatedBooksParams = {}): Promise<PaginatedBooksResponse> {
    const { db, configured } = getFirebaseServices()
    const pageSize = params.pageSize ?? 12
    const page = params.page ?? 1

    if (!configured || !db) {
      if (!appConfig.enableMockFallback) {
        return {
          items: [],
          total: 0,
          page,
          pageSize,
          hasMore: false,
          nextCursor: null,
          sourceMode: 'firestore',
        }
      }

      let pool = DEMO_BOOKS.filter((b) => b.isActive)
      if (params.flag === 'bestseller') pool = pool.filter((b) => b.isBestseller)
      if (params.flag === 'new_arrival') pool = pool.filter((b) => b.isNewArrival)
      if (params.flag === 'featured') pool = pool.filter((b) => b.isFeatured)
      if (params.flag === 'discounted') pool = pool.filter((b) => b.discountPercentage > 0)
      if (params.flag === 'second_hand') pool = pool.filter((b) => b.isSecondHand)

      const result = await defaultBookSearchProvider.searchBooks(
        {
          query: params.search || '',
          categorySlug: params.categorySlug,
          authorSlug: params.authorSlug,
          publisherSlug: params.publisherSlug,
          productType: params.productType,
          condition: params.condition,
          language: params.language,
          minPrice: params.minPrice,
          maxPrice: params.maxPrice,
          inStockOnly: params.inStockOnly,
          sortBy: params.sortBy,
          page,
          pageSize,
        },
        pool,
      )

      return {
        ...result,
        nextCursor: null,
        sourceMode: 'demo',
      }
    }

    const constraints: QueryConstraint[] = [where('isActive', '==', true)]

    if (params.categorySlug) {
      constraints.push(where('categorySlug', '==', params.categorySlug))
    }
    if (params.authorSlug) {
      constraints.push(where('authorSlug', '==', params.authorSlug))
    }
    if (params.publisherSlug) {
      constraints.push(where('publisherSlug', '==', params.publisherSlug))
    }
    if (params.productType && params.productType !== 'all') {
      constraints.push(where('productType', '==', params.productType))
    }
    if (params.flag === 'bestseller') {
      constraints.push(where('isBestseller', '==', true))
    }
    if (params.flag === 'new_arrival') {
      constraints.push(where('isNewArrival', '==', true))
    }
    if (params.flag === 'featured') {
      constraints.push(where('isFeatured', '==', true))
    }
    if (params.flag === 'second_hand') {
      constraints.push(where('isSecondHand', '==', true))
    }

    if (params.sortBy === 'price_asc') {
      constraints.push(orderBy('sellingPrice', 'asc'))
    } else if (params.sortBy === 'price_desc') {
      constraints.push(orderBy('sellingPrice', 'desc'))
    } else if (params.sortBy === 'popularity') {
      constraints.push(orderBy('salesCount', 'desc'))
    } else if (params.sortBy === 'discount') {
      constraints.push(orderBy('discountPercentage', 'desc'))
    } else {
      constraints.push(orderBy('createdAt', 'desc'))
    }

    if (params.cursor) {
      constraints.push(startAfter(params.cursor))
    }

    constraints.push(limit(pageSize + 1))

    const snap = await getDocs(query(collection(db, 'books'), ...constraints))
    const hasMore = snap.docs.length > pageSize
    const pageDocs = hasMore ? snap.docs.slice(0, pageSize) : snap.docs
    const items = pageDocs.map((d) => ({ id: d.id, ...(d.data() as Omit<Book, 'id'>) }))

    return {
      items,
      total: items.length,
      page,
      pageSize,
      hasMore,
      nextCursor: pageDocs.length > 0 ? pageDocs[pageDocs.length - 1] : null,
      sourceMode: 'firestore',
    }
  },

  async getBookBySlug(slug: string): Promise<Book | null> {
    const { db, configured } = getFirebaseServices()
    if (!configured || !db) {
      return DEMO_BOOKS.find((b) => b.slug === slug && b.isActive) ?? null
    }
    const snap = await getDocs(
      query(collection(db, 'books'), where('slug', '==', slug), where('isActive', '==', true), limit(1)),
    )
    if (snap.empty) return null
    const first = snap.docs[0]
    return { id: first.id, ...(first.data() as Omit<Book, 'id'>) }
  },

  async listCategories(): Promise<Category[]> {
    const { db, configured } = getFirebaseServices()
    if (!configured || !db) {
      return appConfig.enableMockFallback ? DEMO_CATEGORIES.filter((c) => c.isActive) : []
    }
    const snap = await getDocs(
      query(collection(db, 'categories'), where('isActive', '==', true), orderBy('displayOrder', 'asc')),
    )
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Category, 'id'>) }))
  },

  async listPublishers(): Promise<Publisher[]> {
    const { db, configured } = getFirebaseServices()
    if (!configured || !db) {
      return appConfig.enableMockFallback ? DEMO_PUBLISHERS.filter((p) => p.isActive) : []
    }
    const snap = await getDocs(query(collection(db, 'publishers'), where('isActive', '==', true)))
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Publisher, 'id'>) }))
  },

  async listAuthors(): Promise<Author[]> {
    const { db, configured } = getFirebaseServices()
    if (!configured || !db) {
      return appConfig.enableMockFallback ? DEMO_AUTHORS.filter((a) => a.isActive) : []
    }
    const snap = await getDocs(query(collection(db, 'authors'), where('isActive', '==', true)))
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Author, 'id'>) }))
  },

  async listBanners(): Promise<Banner[]> {
    const { db, configured } = getFirebaseServices()
    if (!configured || !db) {
      return appConfig.enableMockFallback ? DEMO_BANNERS.filter((b) => b.isActive) : []
    }
    const snap = await getDocs(
      query(collection(db, 'banners'), where('isActive', '==', true), orderBy('displayOrder', 'asc')),
    )
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Banner, 'id'>) }))
  },

  async getStoreSettings(): Promise<StoreSettings> {
    const { db, configured } = getFirebaseServices()
    if (!configured || !db) {
      return DEMO_STORE_SETTINGS
    }
    const snap = await getDocs(query(collection(db, 'settings'), limit(1)))
    if (snap.empty) return DEMO_STORE_SETTINGS
    return snap.docs[0].data() as StoreSettings
  },
}
