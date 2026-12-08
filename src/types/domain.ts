export type UserRole = 'customer' | 'staff' | 'admin'

export type ProductType = 'book' | 'stationery'

export type BookCondition = 'new' | 'like_new' | 'very_good' | 'good' | 'acceptable'

export interface StationeryAttributes {
  brand?: string
  color?: string
  size?: string
  packQuantity?: string
}

export interface Address {
  id: string
  label: string
  fullName: string
  phone: string
  line1: string
  line2?: string
  city: string
  state: string
  pincode: string
  isDefault: boolean
}

export interface UserProfile {
  uid: string
  email: string
  displayName: string
  phone?: string
  role: UserRole
  emailVerified: boolean
  addresses: Address[]
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  imageUrl?: string
  parentId?: string | null
  displayOrder: number
  isActive: boolean
  bookCount?: number
  createdAt: string
  updatedAt: string
}

export interface Author {
  id: string
  name: string
  slug: string
  bio: string
  imageUrl?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface Publisher {
  id: string
  name: string
  slug: string
  description: string
  logoUrl?: string
  website?: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export type CoverSource = 'manual' | 'imagekit' | 'google_books' | 'open_library' | 'placeholder'

export interface Book {
  id: string
  productType: ProductType
  condition: BookCondition
  isSecondHand: boolean
  stationeryAttributes?: StationeryAttributes
  isbn10?: string
  isbn13: string
  title: string
  slug: string
  subtitle?: string
  authorId: string
  authorName: string
  authorSlug: string
  publisherId: string
  publisherName: string
  publisherSlug: string
  edition?: string
  language: string
  publicationDate?: string
  description: string
  coverUrl: string
  coverVerified: boolean
  coverSource: CoverSource
  additionalImages: string[]
  mrp: number
  sellingPrice: number
  discountPercentage: number
  categoryId: string
  categoryName: string
  categorySlug: string
  subcategoryId?: string
  subcategoryName?: string
  stockQuantity: number
  reservedQuantity: number
  availableQuantity: number
  physicalStockQuantity?: number
  onlineStockQuantity?: number
  lowStockThreshold: number
  sku: string
  weightGrams?: number
  pageCount?: number
  isFeatured: boolean
  isBestseller: boolean
  isNewArrival: boolean
  isActive: boolean
  ratingAverage: number
  ratingCount: number
  salesCount: number
  seoTitle?: string
  seoDescription?: string
  searchTokens: string[]
  createdAt: string
  updatedAt: string
}

export type CatalogProduct = Book

export interface CartItem {
  bookId: string
  productType?: ProductType
  condition?: BookCondition
  slug: string
  title: string
  authorName: string
  coverUrl: string
  sku: string
  mrp: number
  sellingPrice: number
  quantity: number
  maxAvailable: number
}

export interface CartDocument {
  userId: string
  items: CartItem[]
  couponCode?: string
  updatedAt: string
}

export interface WishlistDocument {
  userId: string
  bookIds: string[]
  updatedAt: string
}

export type OrderStatus =
  | 'pending'
  | 'payment_pending'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'shipped'
  | 'out_for_delivery'
  | 'delivered'
  | 'cancelled'
  | 'refund_pending'
  | 'refunded'

export type PaymentMethod = 'razorpay' | 'cod'
export type PaymentStatus = 'pending' | 'authorized' | 'paid' | 'failed' | 'refund_pending' | 'refunded'

export interface OrderItem {
  bookId: string
  productType?: ProductType
  title: string
  slug: string
  sku: string
  isbn13: string
  coverUrl: string
  quantity: number
  unitMrp: number
  unitPrice: number
  lineTotal: number
}

export interface OrderStatusHistoryEntry {
  status: OrderStatus
  note?: string
  updatedBy: string
  timestamp: string
}

export interface Order {
  id: string
  orderNumber: string
  userId: string
  customerName: string
  customerEmail: string
  customerPhone: string
  shippingAddress: Address
  billingAddress: Address
  deliveryMethod: 'standard' | 'express' | 'store_pickup'
  items: OrderItem[]
  subtotal: number
  discountAmount: number
  couponCode?: string
  shippingFee: number
  totalAmount: number
  paymentMethod: PaymentMethod
  paymentStatus: PaymentStatus
  orderStatus: OrderStatus
  statusHistory: OrderStatusHistoryEntry[]
  razorpayOrderId?: string
  razorpayPaymentId?: string
  shipmentId?: string
  trackingNumber?: string
  courierName?: string
  internalNotes?: string
  idempotencyKey: string
  createdAt: string
  updatedAt: string
}

export interface PaymentRecord {
  id: string
  orderId: string
  orderNumber: string
  userId: string
  method: PaymentMethod
  gateway: 'razorpay' | 'cod' | 'mock'
  amount: number
  currency: 'INR'
  status: PaymentStatus
  razorpayOrderId?: string
  razorpayPaymentId?: string
  signatureVerified: boolean
  failureReason?: string
  createdAt: string
  updatedAt: string
}

export interface Coupon {
  id: string
  code: string
  type: 'percentage' | 'fixed'
  value: number
  minOrderValue: number
  maxDiscount?: number
  startDate: string
  expiryDate: string
  usageLimit: number
  usedCount: number
  perCustomerLimit: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface BookReview {
  id: string
  bookId: string
  userId: string
  userName: string
  rating: number
  title: string
  comment: string
  verifiedPurchase: boolean
  isApproved: boolean
  createdAt: string
  updatedAt: string
}

export interface Enquiry {
  id: string
  type: 'contact' | 'book_request' | 'bulk_order' | 'wholesale' | 'privacy_request'
  name: string
  email?: string
  phone?: string
  subject: string
  message: string
  bookTitle?: string
  isbn?: string
  quantity?: number
  requestAction?: 'access' | 'correction' | 'erasure' | 'withdraw_consent' | 'grievance'
  consentGiven: boolean
  consentTimestamp: string
  privacyPolicyVersion: string
  status: 'new' | 'in_progress' | 'resolved'
  adminNotes?: string
  createdAt: string
  updatedAt: string
}

export interface InventoryTransaction {
  id: string
  bookId: string
  bookTitle: string
  sku: string
  type: 'purchase_restock' | 'manual_adjustment' | 'order_deduction' | 'order_cancellation_restock' | 'bulk_import'
  quantityDelta: number
  previousStock: number
  newStock: number
  channel: 'online' | 'physical_store'
  referenceId?: string
  note?: string
  performedBy: string
  createdAt: string
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  ctaLabel: string
  ctaHref: string
  imageUrl: string
  placement: 'hero' | 'promo_strip'
  displayOrder: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface ImportJob {
  id: string
  fileName: string
  fileType: 'xlsx' | 'xls' | 'csv'
  mode: 'catalogue_import' | 'price_update' | 'stock_update'
  status: 'processing' | 'completed' | 'partial' | 'failed'
  totalRows: number
  validRows: number
  invalidRows: number
  duplicateRows: number
  importedCount: number
  failedCount: number
  lastProcessedRow: number
  performedBy: string
  createdAt: string
  updatedAt: string
}

export interface StoreSettings {
  storeName: string
  tagline: string
  supportEmail: string
  supportPhone: string
  whatsappNumber: string
  instagramHandle: string
  storeAddress: string
  storeHours: string
  freeShippingThreshold: number
  standardShippingFee: number
  expressShippingFee: number
  codEnabled: boolean
  codFee: number
  announcementText: string
  updatedAt: string
}

export interface NotificationLog {
  id: string
  userId?: string
  orderId?: string
  channel: 'email' | 'whatsapp'
  event:
    | 'order_confirmed'
    | 'payment_confirmed'
    | 'order_status_changed'
    | 'shipping_updated'
    | 'order_cancelled'
    | 'refund_processed'
  recipient: string
  status: 'queued' | 'sent' | 'failed' | 'skipped_no_provider'
  providerResponse?: string
  createdAt: string
}
