import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  BarChart3,
  Bell,
  BookMarked,
  BookOpen,
  Boxes,
  Building2,
  CreditCard,
  FileSpreadsheet,
  FolderTree,
  Image,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Search,
  Settings,
  ShoppingCart,
  Star,
  TicketPercent,
  UserCog,
  Users,
  X,
} from 'lucide-react'
import { useAuth } from '@/context/useAuth'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

const ADMIN_NAV = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/books', label: 'Products & Books', icon: BookMarked },
  { to: '/admin/categories', label: 'Categories', icon: FolderTree },
  { to: '/admin/authors', label: 'Authors', icon: Users },
  { to: '/admin/publishers', label: 'Publishers', icon: Building2 },
  { to: '/admin/inventory', label: 'Inventory', icon: Boxes },
  { to: '/admin/bulk-import', label: 'Bulk Import', icon: FileSpreadsheet },
  { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/payments', label: 'Payments', icon: CreditCard },
  { to: '/admin/coupons', label: 'Coupons', icon: TicketPercent },
  { to: '/admin/banners', label: 'Banners', icon: Image },
  { to: '/admin/reviews', label: 'Reviews', icon: Star },
  { to: '/admin/enquiries', label: 'Enquiries', icon: MessageSquare },
  { to: '/admin/reports', label: 'Reports', icon: BarChart3 },
  { to: '/admin/staff', label: 'Staff & Roles', icon: UserCog },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
]

export function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [quickSearch, setQuickSearch] = useState('')

  const handleLogout = async () => {
    await logout()
    navigate('/admin/login')
  }

  return (
    <div className="flex min-h-screen bg-parchment text-charcoal">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-stone bg-ivory lg:flex">
        <div className="flex h-16 items-center gap-2.5 border-b border-stone px-5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xs bg-forest text-ivory">
            <BookOpen className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold leading-none text-charcoal">
              Madhyavarti Admin
            </p>
            <p className="mt-1 text-[11px] text-warm-grey">Store Management · Vaduj</p>
          </div>
        </div>

        <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4" aria-label="Admin navigation">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-xs px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-forest-soft text-forest'
                      : 'text-warm-grey hover:bg-parchment hover:text-charcoal'
                  }`
                }
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </NavLink>
            )
          })}
        </nav>

        <div className="border-t border-stone p-3">
          <Link
            to="/"
            className="block rounded-xs px-3 py-2 text-xs font-medium text-warm-grey hover:bg-parchment hover:text-charcoal"
          >
            View Customer Storefront →
          </Link>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-charcoal/40"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-64 flex-col bg-ivory shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-stone px-4">
              <span className="text-sm font-semibold text-charcoal">Madhyavarti Admin</span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="rounded-xs p-1 text-warm-grey hover:bg-parchment"
                aria-label="Close sidebar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 rounded-xs px-3 py-2 text-sm font-medium ${
                        isActive
                          ? 'bg-forest-soft text-forest'
                          : 'text-warm-grey hover:bg-parchment hover:text-charcoal'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </NavLink>
                )
              })}
            </nav>
          </aside>
        </div>
      ) : null}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-stone bg-ivory px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xs p-1.5 text-warm-grey hover:bg-parchment lg:hidden"
              aria-label="Open admin menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="relative hidden w-72 sm:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-warm-grey" />
              <Input
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="Quick search SKU, ISBN, order..."
                className="h-9 bg-parchment/70 pl-9 text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="relative rounded-xs p-2 text-warm-grey hover:bg-parchment hover:text-charcoal"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 border-l border-stone pl-3">
              <div className="text-right">
                <p className="text-xs font-medium text-charcoal">{user?.displayName || 'Admin'}</p>
                <Badge variant="default" className="text-[10px] uppercase">
                  {user?.role || 'staff'}
                </Badge>
              </div>
              <button
                type="button"
                onClick={() => void handleLogout()}
                className="rounded-xs p-2 text-warm-grey hover:bg-parchment hover:text-burgundy"
                aria-label="Sign out"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
