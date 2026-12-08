export type IntegrationMode = 'live' | 'mock'

export interface AppConfig {
  appName: string
  siteUrl: string
  enableMockFallback: boolean
  paymentMode: IntegrationMode
  shippingMode: IntegrationMode
  useFirebaseEmulators: boolean
  whatsappNumber: string
  storePhone: string
  supportEmail: string
  instagramHandle: string
  functionsBaseUrl: string
  googleBooksApiKey: string
  firebase: {
    apiKey: string
    authDomain: string
    projectId: string
    storageBucket: string
    messagingSenderId: string
    appId: string
  }
  imagekit: {
    publicKey: string
    urlEndpoint: string
    authEndpoint: string
  }
  razorpayKeyId: string
}

const env = import.meta.env

export const appConfig: AppConfig = {
  appName: env.VITE_APP_NAME || 'Madhyavarti Book Sellers',
  siteUrl: env.VITE_SITE_URL || 'http://localhost:5173',
  enableMockFallback: env.VITE_ENABLE_MOCK_FALLBACK !== 'false',
  paymentMode: env.VITE_PAYMENT_MODE === 'live' ? 'live' : 'mock',
  shippingMode: env.VITE_SHIPPING_MODE === 'live' ? 'live' : 'mock',
  useFirebaseEmulators: env.VITE_USE_FIREBASE_EMULATORS === 'true',
  whatsappNumber: env.VITE_WHATSAPP_NUMBER || '917397860548',
  storePhone: env.VITE_STORE_PHONE || '7397-860548',
  supportEmail: env.VITE_SUPPORT_EMAIL || '',
  instagramHandle: env.VITE_INSTAGRAM_HANDLE || '@madhyavarti_book_sellers_vaduj',
  functionsBaseUrl: env.VITE_FUNCTIONS_BASE_URL || '',
  googleBooksApiKey: env.VITE_GOOGLE_BOOKS_API_KEY || '',
  firebase: {
    apiKey: env.VITE_FIREBASE_API_KEY || '',
    authDomain: env.VITE_FIREBASE_AUTH_DOMAIN || '',
    projectId: env.VITE_FIREBASE_PROJECT_ID || '',
    storageBucket: env.VITE_FIREBASE_STORAGE_BUCKET || '',
    messagingSenderId: env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
    appId: env.VITE_FIREBASE_APP_ID || '',
  },
  imagekit: {
    publicKey: env.VITE_IMAGEKIT_PUBLIC_KEY || '',
    urlEndpoint: env.VITE_IMAGEKIT_URL_ENDPOINT || '',
    authEndpoint: env.VITE_IMAGEKIT_AUTH_ENDPOINT || '',
  },
  razorpayKeyId: env.VITE_RAZORPAY_KEY_ID || '',
}

/** True when all required public Firebase config keys are present. */
export function isFirebaseConfigured(): boolean {
  const { apiKey, authDomain, projectId, appId } = appConfig.firebase
  return Boolean(apiKey && authDomain && projectId && appId)
}

/** True when ImageKit public endpoint and key are configured. */
export function isImageKitConfigured(): boolean {
  return Boolean(appConfig.imagekit.publicKey && appConfig.imagekit.urlEndpoint)
}
