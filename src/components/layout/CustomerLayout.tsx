import { useState, type FormEvent } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  AtSign,
  ChevronDown,
  Grid2x2,
  Heart,
  Home,
  MapPin,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react'
import { BrandLogo } from '@/components/common/BrandLogo'
import { useAuth } from '@/context/useAuth'
import { useCart } from '@/context/useCart'
import { useWishlist } from '@/context/useWishlist'
import { DEMO_STORE_SETTINGS } from '@/data/seedData'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const CURRENT_YEAR = new Date().getFullYear()

const COMPETITIVE_SUBLINKS = [
  { to: '/category/upsc', label: 'UPSC Civil Services' },
  { to: '/category/mpsc', label: 'MPSC Rajyaseva & Combine' },
  { to: '/category/ssc', label: 'SSC CGL & CHSL' },
  { to: '/category/banking', label: 'Banking (IBPS & SBI)' },
  { to: '/category/railway-exams', label: 'Railway (RRB)' },
]

const DESKTOP_NAV_ITEMS = [
  { to: '/books', label: 'All Books' },
  { to: '/category/school-books', label: 'School Books' },
  { to: '/category/college-books', label: 'College Books' },
]

const DESKTOP_NAV_TAIL = [
  { to: '/stationery', label: 'Stationery' },
  { to: '/second-hand', label: 'Second-hand Books' },
  { to: '/category/marathi-books', label: 'Marathi Books' },
  { to: '/wholesale', label: 'Wholesale' },
  { to: '/contact', label: 'Store & Contact' },
]

const MOBILE_CATEGORY_STRIP = [
  { to: '/books', label: 'All Books' },
  { to: '/category/school-books', label: 'School' },
  { to: '/category/college-books', label: 'College' },
  { to: '/category/mpsc', label: 'MPSC' },
  { to: '/category/upsc', label: 'UPSC' },
  { to: '/stationery', label: 'Stationery' },
  { to: '/second-hand', label: 'Second-hand' },
  { to: '/category/marathi-books', label: 'मराठी पुस्तके' },
  { to: '/wholesale', label: 'Wholesale' },
]

export function CustomerLayout() {
  const { user } = useAuth()
  const { itemCount } = useCart()
  const { count: wishlistCount } = useWishlist()
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [compMenuOpen, setCompMenuOpen] = useState(false)

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = searchTerm.trim()
    navigate(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : '/books')
    setMobileMenuOpen(false)
  }

  return (
    <div className="flex min-h-screen flex-col bg-parchment text-charcoal pb-16 lg:pb-0">
      {/* LAYER A: Slim Forest Green Announcement Bar */}
      <div className="bg-forest px-4 py-2 text-center text-[11px] font-medium tracking-wide text-ivory sm:text-xs">
        <span className="hidden md:inline">{DEMO_STORE_SETTINGS.announcementText}</span>
        <span className="md:hidden">
          Madhyavarti Book Sellers · Vaduj · Tel: {DEMO_STORE_SETTINGS.supportPhone}
        </span>
      </div>

      {/* DESKTOP HEADER (3-Layer Heritage Modern Header) */}
      <header className="sticky top-0 z-40 hidden border-b border-stone bg-ivory/95 backdrop-blur-xs lg:block">
        {/* Layer B: Main Header */}
        <div className="editorial-container flex h-20 items-center justify-between gap-8">
          <Link to="/" className="shrink-0" aria-label="Madhyavarti Book Sellers Home">
            <BrandLogo variant="desktop" />
          </Link>

          <form onSubmit={handleSearch} className="max-w-xl flex-1">
            <div className="relative flex w-full items-center">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-warm-grey" />
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search books by title, author, publisher, ISBN or stationery SKU..."
                className="h-11 rounded-full border-stone-strong bg-parchment/45 pl-11 pr-24 text-sm focus-visible:bg-ivory"
                aria-label="Search books and stationery"
              />
              <Button
                type="submit"
                size="sm"
                className="absolute right-1.5 top-1/2 h-8 -translate-y-1/2 rounded-full px-4"
              >
                Search
              </Button>
            </div>
          </form>

          <div className="flex items-center gap-6">
            <Link
              to="/account/wishlist"
              className="relative inline-flex items-center gap-1.5 py-2 text-sm font-medium text-charcoal transition-colors hover:text-forest"
              aria-label={`Wishlist (${wishlistCount} saved)`}
            >
              <Heart className="h-4 w-4" />
              <span>Wishlist</span>
              {wishlistCount > 0 ? (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy px-1 text-[10px] font-semibold text-ivory">
                  {wishlistCount}
                </span>
              ) : null}
            </Link>

            <Link
              to={user ? '/account' : '/login'}
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-charcoal transition-colors hover:text-forest"
            >
              <User className="h-4 w-4" />
              <span>{user ? user.displayName.split(' ')[0] : 'Account'}</span>
            </Link>

            <Link
              to="/cart"
              className="inline-flex items-center gap-2 rounded-full bg-parchment-deep/70 px-3.5 py-1.5 text-sm font-semibold text-forest transition-colors hover:bg-parchment-deep"
              aria-label={`Shopping cart (${itemCount} items)`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Cart</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-forest px-1.5 text-[11px] font-semibold text-ivory">
                {itemCount}
              </span>
            </Link>
          </div>
        </div>

        {/* Layer C: Category Navigation + Competitive Mega-Menu Dropdown */}
        <nav className="border-t border-stone bg-parchment/75" aria-label="Primary categories">
          <div className="editorial-container flex h-12 items-center justify-between gap-4 text-xs xl:text-[13px]">
            <div className="flex items-center gap-3.5 xl:gap-6">
              {DESKTOP_NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `whitespace-nowrap py-3 font-medium transition-colors ${
                      isActive
                        ? 'text-burgundy underline decoration-brass decoration-2 underline-offset-8'
                        : 'text-charcoal hover:text-forest'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {/* Competitive Exams Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setCompMenuOpen(true)}
                onMouseLeave={() => setCompMenuOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setCompMenuOpen((v) => !v)}
                  aria-expanded={compMenuOpen}
                  className="inline-flex items-center gap-1 whitespace-nowrap py-3 font-medium text-charcoal transition-colors hover:text-forest cursor-pointer"
                >
                  <span>Competitive Exams</span>
                  <ChevronDown className="h-3.5 w-3.5 text-warm-grey" />
                </button>

                {compMenuOpen ? (
                  <div className="absolute left-0 top-full z-50 w-64 rounded-xl border border-stone bg-ivory p-3 shadow-lg">
                    <p className="mb-2 border-b border-stone pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-warm-grey">
                      Examination Collections
                    </p>
                    <ul className="space-y-1">
                      <li>
                        <Link
                          to="/category/competitive-exams"
                          onClick={() => setCompMenuOpen(false)}
                          className="block rounded-lg px-2.5 py-1.5 text-sm font-semibold text-forest hover:bg-parchment"
                        >
                          All Competitive Books
                        </Link>
                      </li>
                      {COMPETITIVE_SUBLINKS.map((sub) => (
                        <li key={sub.to}>
                          <Link
                            to={sub.to}
                            onClick={() => setCompMenuOpen(false)}
                            className="block rounded-lg px-2.5 py-1.5 text-sm text-charcoal hover:bg-parchment hover:text-forest"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              {DESKTOP_NAV_TAIL.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `whitespace-nowrap py-3 font-medium transition-colors ${
                      isActive
                        ? 'text-burgundy underline decoration-brass decoration-2 underline-offset-8'
                        : 'text-charcoal hover:text-forest'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <Link
              to="/admin/login"
              className="text-xs font-medium text-warm-grey transition-colors hover:text-forest"
            >
              Staff Login
            </Link>
          </div>
        </nav>
      </header>

      {/* MOBILE HEADER (Independently Art-Directed < lg) */}
      <header className="sticky top-0 z-40 border-b border-stone bg-ivory lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="-ml-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-charcoal hover:bg-parchment"
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <Link to="/" aria-label="Madhyavarti Book Sellers Home">
              <BrandLogo variant="mobile" />
            </Link>
          </div>

          <Link
            to="/cart"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-forest px-3.5 text-xs font-medium text-ivory"
            aria-label={`Shopping cart with ${itemCount} items`}
          >
            <ShoppingBag className="h-3.5 w-3.5 text-brass" />
            <span>Cart</span>
            <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-ivory px-1 text-[10px] font-semibold text-forest">
              {itemCount}
            </span>
          </Link>
        </div>

        {/* Dedicated Mobile Search Row */}
        <div className="border-t border-stone bg-parchment/70 px-4 py-2">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-warm-grey" />
            <Input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search title, author, ISBN, stationery..."
              className="h-10 rounded-full border-stone-strong bg-ivory pl-10 pr-16 text-sm"
              aria-label="Search store"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-full bg-forest px-3.5 py-1.5 text-xs font-medium text-ivory"
            >
              Find
            </button>
          </form>
        </div>

        {/* Horizontal Scrollable Category Strip */}
        <div className="flex items-center gap-2 overflow-x-auto border-t border-stone bg-ivory px-4 py-2 no-scrollbar">
          {MOBILE_CATEGORY_STRIP.map((cat) => (
            <NavLink
              key={cat.to}
              to={cat.to}
              className={({ isActive }) =>
                `shrink-0 rounded-full border px-3.5 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-forest bg-forest text-ivory'
                    : 'border-stone bg-parchment/60 text-charcoal hover:border-forest'
                }`
              }
            >
              {cat.label}
            </NavLink>
          ))}
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen ? (
          <div className="border-t border-stone bg-ivory px-4 py-4">
            <div className="grid grid-cols-2 gap-2 text-sm">
              <Link to="/books" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-parchment px-3 py-2.5 font-medium text-charcoal">
                All Books
              </Link>
              <Link to="/category/competitive-exams" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-parchment px-3 py-2.5 font-medium text-charcoal">
                Competitive Exams
              </Link>
              <Link to="/stationery" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-parchment px-3 py-2.5 font-medium text-charcoal">
                Stationery
              </Link>
              <Link to="/second-hand" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-parchment px-3 py-2.5 font-medium text-charcoal">
                Second-hand Books
              </Link>
              <Link to="/wholesale" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-parchment px-3 py-2.5 font-medium text-charcoal">
                Wholesale
              </Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-parchment px-3 py-2.5 font-medium text-charcoal">
                Vaduj Store
              </Link>
              <Link to="/account/orders" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-parchment px-3 py-2.5 font-medium text-charcoal">
                My Orders
              </Link>
              <Link to="/admin/login" onClick={() => setMobileMenuOpen(false)} className="rounded-lg bg-parchment px-3 py-2.5 font-medium text-warm-grey">
                Staff Login
              </Link>
            </div>
          </div>
        ) : null}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Polished Heritage Modern Footer */}
      <footer className="border-t border-stone bg-forest text-ivory">
        <div className="editorial-container grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-brass/50 bg-ivory text-forest font-serif text-lg font-bold">
                M
              </span>
              <div>
                <p className="font-serif text-xl font-semibold text-ivory">
                  Madhyavarti Book Sellers
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-brass">
                  Vaduj, Satara · Maharashtra
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/80">
              An independent bookstore in Vaduj serving students, competitive examination
              aspirants, Marathi readers, and institutions across India.
            </p>
            <div className="mt-5 space-y-2 text-xs text-ivory/85">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brass" />
                <span>{DEMO_STORE_SETTINGS.storeAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-brass" />
                <a href="tel:7397860548" className="hover:text-brass">
                  {DEMO_STORE_SETTINGS.supportPhone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <AtSign className="h-3.5 w-3.5 shrink-0 text-brass" />
                <span>{DEMO_STORE_SETTINGS.instagramHandle}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
              Catalogue
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
              <li><Link to="/books" className="hover:text-ivory">All Books</Link></li>
              <li><Link to="/category/school-books" className="hover:text-ivory">School &amp; College Books</Link></li>
              <li><Link to="/category/competitive-exams" className="hover:text-ivory">Competitive Exams (UPSC / MPSC)</Link></li>
              <li><Link to="/stationery" className="hover:text-ivory">Stationery Collection</Link></li>
              <li><Link to="/second-hand" className="hover:text-ivory">Second-hand Books</Link></li>
              <li><Link to="/category/marathi-books" className="hover:text-ivory">Marathi Books</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
              Customer &amp; Store
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
              <li><Link to="/account" className="hover:text-ivory">Customer Account</Link></li>
              <li><Link to="/account/orders" className="hover:text-ivory">Order History</Link></li>
              <li><Link to="/account/wishlist" className="hover:text-ivory">Saved Wishlist</Link></li>
              <li><Link to="/wholesale" className="hover:text-ivory">Wholesale Enquiries</Link></li>
              <li><Link to="/about" className="hover:text-ivory">About Our Bookstore</Link></li>
              <li><Link to="/contact" className="hover:text-ivory">Store Location &amp; Contact</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-brass">
              Legal
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
              <li><Link to="/privacy-policy" className="hover:text-ivory">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-ivory">Terms &amp; Conditions</Link></li>
              <li><Link to="/cookie-policy" className="hover:text-ivory">Cookie Policy</Link></li>
              <li><Link to="/contact" className="hover:text-ivory">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-ivory">FAQs</Link></li>
              <li><Link to="/shipping-policy" className="hover:text-ivory">Shipping Policy</Link></li>
              <li><Link to="/return-policy" className="hover:text-ivory">Return &amp; Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-ivory/15 py-5">
          <div className="editorial-container flex flex-col items-center justify-between gap-2 text-xs text-ivory/70 sm:flex-row">
            <span>© {CURRENT_YEAR} Madhyavarti Book Sellers, Vaduj. All rights reserved.</span>
            <span>Instagram: {DEMO_STORE_SETTINGS.instagramHandle}</span>
          </div>
        </div>
      </footer>

      {/* MOBILE FIXED BOTTOM NAVIGATION */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-4 border-t border-stone bg-ivory/95 backdrop-blur-xs lg:hidden"
      >
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 text-[11px] font-medium ${
              isActive ? 'text-forest' : 'text-warm-grey'
            }`
          }
        >
          <Home className="h-5 w-5" />
          <span>Home</span>
        </NavLink>

        <NavLink
          to="/categories"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 text-[11px] font-medium ${
              isActive ? 'text-forest' : 'text-warm-grey'
            }`
          }
        >
          <Grid2x2 className="h-5 w-5" />
          <span>Categories</span>
        </NavLink>

        <NavLink
          to="/account/wishlist"
          className={({ isActive }) =>
            `relative flex flex-col items-center justify-center gap-1 text-[11px] font-medium ${
              isActive ? 'text-forest' : 'text-warm-grey'
            }`
          }
        >
          <span className="relative">
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 ? (
              <span className="absolute -right-2 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy px-1 text-[9px] font-semibold text-ivory">
                {wishlistCount}
              </span>
            ) : null}
          </span>
          <span>Wishlist</span>
        </NavLink>

        <NavLink
          to={user ? '/account' : '/login'}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center gap-1 text-[11px] font-medium ${
              isActive ? 'text-forest' : 'text-warm-grey'
            }`
          }
        >
          <User className="h-5 w-5" />
          <span>Account</span>
        </NavLink>
      </nav>
    </div>
  )
}
