import { QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'sonner'
import { ErrorBoundary } from '@/components/common/ErrorBoundary'
import { AuthProvider } from '@/context/AuthContext'
import { CartProvider } from '@/context/CartContext'
import { ConsentProvider } from '@/context/ConsentContext'
import { WishlistProvider } from '@/context/WishlistContext'
import { queryClient } from '@/lib/queryClient'
import { AppRouter } from '@/routes/AppRouter'

export function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <ConsentProvider>
          <AuthProvider>
            <WishlistProvider>
              <CartProvider>
                <AppRouter />
                <Toaster position="top-right" richColors closeButton />
              </CartProvider>
            </WishlistProvider>
          </AuthProvider>
        </ConsentProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  )
}

export default App
