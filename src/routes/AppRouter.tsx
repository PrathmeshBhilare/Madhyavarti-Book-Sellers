import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from '@/components/common/ProtectedRoute'
import { RouteFallback } from '@/components/common/RouteFallback'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { CustomerLayout } from '@/components/layout/CustomerLayout'

const HomePage = lazy(() =>
  import('@/pages/customer/HomePage').then((m) => ({ default: m.HomePage })),
)
const ContactPage = lazy(() =>
  import('@/pages/customer/ContactPage').then((m) => ({ default: m.ContactPage })),
)
const WholesalePage = lazy(() =>
  import('@/pages/customer/WholesalePage').then((m) => ({ default: m.WholesalePage })),
)
const PrivacyPolicyPage = lazy(() =>
  import('@/pages/legal/PrivacyPolicyPage').then((m) => ({
    default: m.PrivacyPolicyPage,
  })),
)
const TermsConditionsPage = lazy(() =>
  import('@/pages/legal/TermsConditionsPage').then((m) => ({
    default: m.TermsConditionsPage,
  })),
)
const CookiePolicyPage = lazy(() =>
  import('@/pages/legal/CookiePolicyPage').then((m) => ({
    default: m.CookiePolicyPage,
  })),
)
const CustomerRouteStub = lazy(() =>
  import('@/pages/customer/CustomerRouteStubs').then((m) => ({
    default: m.CustomerRouteStub,
  })),
)
const AdminLoginPage = lazy(() =>
  import('@/pages/admin/AdminLoginPage').then((m) => ({
    default: m.AdminLoginPage,
  })),
)
const AdminRouteStub = lazy(() =>
  import('@/pages/admin/AdminRouteStubs').then((m) => ({
    default: m.AdminRouteStub,
  })),
)

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          {/* Customer Storefront Routes */}
          <Route element={<CustomerLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/categories"
              element={
                <CustomerRouteStub
                  title="Browse Categories"
                  description="Explore school books, college textbooks, competitive examination guides, stationery, Marathi books, second-hand books, and wholesale supply."
                />
              }
            />
            <Route
              path="/books"
              element={
                <CustomerRouteStub
                  title="Books & Stationery Catalogue"
                  description="Browse educational books, competitive examination volumes, Marathi literature, pre-owned editions, and stationery."
                />
              }
            />
            <Route
              path="/books/:slug"
              element={
                <CustomerRouteStub
                  title="Product Details"
                  description="Edition specifications, ISBN details, stock availability, and pricing from Madhyavarti Book Sellers."
                />
              }
            />
            <Route
              path="/stationery"
              element={
                <CustomerRouteStub
                  title="Stationery Collection"
                  description="Notebooks, registers, pens, pencils, art supplies, and academic stationery."
                />
              }
            />
            <Route
              path="/second-hand"
              element={
                <CustomerRouteStub
                  title="Second-hand Books"
                  description="Inspected pre-owned textbooks and competitive exam editions graded Like New, Very Good, Good, or Acceptable."
                />
              }
            />
            <Route path="/wholesale" element={<WholesalePage />} />
            <Route
              path="/category/:slug"
              element={
                <CustomerRouteStub
                  title="Category Collection"
                  description="Curated books and educational materials in this department."
                />
              }
            />
            <Route
              path="/author/:slug"
              element={
                <CustomerRouteStub
                  title="Author Catalogue"
                  description="Available editions by this author."
                />
              }
            />
            <Route
              path="/publisher/:slug"
              element={
                <CustomerRouteStub
                  title="Publisher Imprint"
                  description="Available editions from this publisher."
                />
              }
            />
            <Route
              path="/search"
              element={
                <CustomerRouteStub
                  title="Search Catalogue"
                  description="Search across book titles, authors, publishers, ISBNs, and stationery SKUs."
                />
              }
            />
            <Route
              path="/new-arrivals"
              element={
                <CustomerRouteStub
                  title="New Arrivals"
                  description="Recently added editions, competitive guides, and stationery."
                />
              }
            />
            <Route
              path="/bestsellers"
              element={
                <CustomerRouteStub
                  title="Popular Books"
                  description="Frequently requested textbooks, competitive exam editions, and Marathi works."
                />
              }
            />
            <Route
              path="/offers"
              element={
                <CustomerRouteStub
                  title="Value Editions & Offers"
                  description="Discounted editions and inspected second-hand books."
                />
              }
            />
            <Route
              path="/cart"
              element={
                <CustomerRouteStub
                  title="Shopping Cart"
                  description="Review selected books and stationery before proceeding to checkout."
                />
              }
            />
            <Route
              path="/checkout"
              element={
                <CustomerRouteStub
                  title="Checkout"
                  description="Complete your delivery details and payment securely."
                />
              }
            />
            <Route
              path="/login"
              element={
                <CustomerRouteStub
                  title="Customer Sign In"
                  description="Sign in to view your saved wishlist, addresses, and orders."
                />
              }
            />
            <Route
              path="/register"
              element={
                <CustomerRouteStub
                  title="Create Customer Account"
                  description="Register an account for faster checkout and order tracking."
                />
              }
            />

            {/* Protected Customer Account Routes */}
            <Route element={<ProtectedRoute allowedRoles={['customer', 'staff', 'admin']} />}>
              <Route
                path="/account"
                element={
                  <CustomerRouteStub
                    title="My Account"
                    description="Manage your profile and saved delivery addresses."
                  />
                }
              />
              <Route
                path="/account/orders"
                element={
                  <CustomerRouteStub
                    title="Order History"
                    description="View past orders, status updates, and tracking details."
                  />
                }
              />
              <Route
                path="/account/orders/:id"
                element={
                  <CustomerRouteStub
                    title="Order Details"
                    description="View order summary, payment status, and cancellation requests."
                  />
                }
              />
              <Route
                path="/account/wishlist"
                element={
                  <CustomerRouteStub
                    title="Saved Wishlist"
                    description="Books and stationery you have saved for later."
                  />
                }
              />
            </Route>

            {/* Informational & Policy Routes */}
            <Route
              path="/about"
              element={
                <CustomerRouteStub
                  title="About Madhyavarti Book Sellers"
                  description="An established independent bookstore in Vaduj, Satara serving students, aspirants, and readers."
                />
              }
            />
            <Route path="/contact" element={<ContactPage />} />
            <Route
              path="/faq"
              element={
                <CustomerRouteStub
                  title="Frequently Asked Questions"
                  description="Information on orders, book enquiries, second-hand conditions, and wholesale supply."
                />
              }
            />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsConditionsPage />} />
            <Route path="/cookie-policy" element={<CookiePolicyPage />} />
            <Route
              path="/shipping-policy"
              element={
                <CustomerRouteStub
                  title="Shipping Policy"
                  description="Order dispatch, packaging, and courier delivery information."
                />
              }
            />
            <Route
              path="/return-policy"
              element={
                <CustomerRouteStub
                  title="Return & Refund Policy"
                  description="Eligibility for returns, exchanges, and refunds."
                />
              }
            />
          </Route>

          {/* Admin Authentication */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Protected Admin & Staff Routes */}
          <Route
            element={
              <ProtectedRoute allowedRoles={['admin', 'staff']} redirectTo="/admin/login" />
            }
          >
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
              <Route
                path="/admin/dashboard"
                element={
                  <AdminRouteStub
                    title="Executive Dashboard"
                    phase="Phase 4"
                    description="Orders, sales, revenue, low-stock alerts, and sales overview."
                  />
                }
              />
              <Route
                path="/admin/books"
                element={
                  <AdminRouteStub
                    title="Products & Books"
                    phase="Phase 4"
                    description="Manage new books, second-hand condition grades, and stationery items."
                  />
                }
              />
              <Route
                path="/admin/books/add"
                element={
                  <AdminRouteStub
                    title="Add Product"
                    phase="Phase 4"
                    description="Create book or stationery item with ImageKit upload and ISBN lookup."
                  />
                }
              />
              <Route
                path="/admin/books/:id/edit"
                element={
                  <AdminRouteStub
                    title="Edit Product"
                    phase="Phase 4"
                    description="Edit metadata, pricing, attributes, condition, and stock."
                  />
                }
              />
              <Route
                path="/admin/categories"
                element={
                  <AdminRouteStub
                    title="Categories"
                    phase="Phase 4"
                    description="Manage parent/subcategories, display order, and active status."
                  />
                }
              />
              <Route
                path="/admin/authors"
                element={
                  <AdminRouteStub
                    title="Authors"
                    phase="Phase 4"
                    description="Manage author biographies and bibliography links."
                  />
                }
              />
              <Route
                path="/admin/publishers"
                element={
                  <AdminRouteStub
                    title="Publishers"
                    phase="Phase 4"
                    description="Manage publishing houses and imprints."
                  />
                }
              />
              <Route
                path="/admin/inventory"
                element={
                  <AdminRouteStub
                    title="Inventory Control"
                    phase="Phase 4"
                    description="Stock adjustments, low-stock alerts, and inventory transaction history."
                  />
                }
              />
              <Route
                path="/admin/bulk-import"
                element={
                  <AdminRouteStub
                    title="Bulk Excel & CSV Import"
                    phase="Phase 5"
                    description="Template download, column mapping, ISBN/SKU duplicate checks, chunked Firestore import, and Google Books/Open Library cover matching."
                  />
                }
              />
              <Route
                path="/admin/orders"
                element={
                  <AdminRouteStub
                    title="Order Management"
                    phase="Phase 4"
                    description="Order status transitions, payment verification, cancellations, refunds, and shipping."
                  />
                }
              />
              <Route
                path="/admin/customers"
                element={
                  <AdminRouteStub
                    title="Customers"
                    phase="Phase 4"
                    description="Registered customers and order summaries."
                  />
                }
              />
              <Route
                path="/admin/payments"
                element={
                  <AdminRouteStub
                    title="Payments Ledger"
                    phase="Phase 6"
                    description="Razorpay signature verification logs, COD settlements, and refunds."
                  />
                }
              />
              <Route
                path="/admin/coupons"
                element={
                  <AdminRouteStub
                    title="Coupons & Offers"
                    phase="Phase 4"
                    description="Discount rules and coupon validity management."
                  />
                }
              />
              <Route
                path="/admin/banners"
                element={
                  <AdminRouteStub
                    title="Homepage Banners"
                    phase="Phase 4"
                    description="Manage editorial hero and promotional banners."
                  />
                }
              />
              <Route
                path="/admin/reviews"
                element={
                  <AdminRouteStub
                    title="Review Moderation"
                    phase="Phase 4"
                    description="Moderate genuine customer reviews."
                  />
                }
              />
              <Route
                path="/admin/enquiries"
                element={
                  <AdminRouteStub
                    title="Customer & Wholesale Enquiries"
                    phase="Phase 4"
                    description="Track wholesale enquiries, book requests, and contact messages."
                  />
                }
              />
              <Route
                path="/admin/reports"
                element={
                  <AdminRouteStub
                    title="Sales & Inventory Reports"
                    phase="Phase 7"
                    description="Exportable sales and stock valuation reports."
                  />
                }
              />
              <Route
                path="/admin/settings"
                element={
                  <AdminRouteStub
                    title="Store Settings"
                    phase="Phase 4"
                    description="Store profile, shipping options, COD toggle, and integrations."
                  />
                }
              />
              <Route
                path="/admin/staff"
                element={
                  <AdminRouteStub
                    title="Staff & Role Management"
                    phase="Phase 4"
                    description="Manage admin and staff permissions."
                  />
                }
              />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
