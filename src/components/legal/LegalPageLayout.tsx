import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronRight, ShieldCheck } from 'lucide-react'
import { PageMeta } from '@/components/common/PageMeta'

export interface LegalSectionLink {
  id: string
  label: string
}

interface LegalPageLayoutProps {
  title: string
  metaDescription: string
  eyebrow: string
  lastUpdated: string
  summary: string
  sections: LegalSectionLink[]
  children: ReactNode
}

const LEGAL_PAGES = [
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms & Conditions' },
  { to: '/cookie-policy', label: 'Cookie Policy' },
  { to: '/contact', label: 'Contact & Privacy Requests' },
]

/**
 * Reusable Heritage Modern layout for legal, privacy, and compliance pages
 * with breadcrumbs, table-of-contents anchors, and cross-document navigation.
 */
export function LegalPageLayout({
  title,
  metaDescription,
  eyebrow,
  lastUpdated,
  summary,
  sections,
  children,
}: LegalPageLayoutProps) {
  return (
    <>
      <PageMeta title={title} description={metaDescription} />

      {/* Header & Breadcrumbs */}
      <section className="border-b border-stone bg-ivory py-10 lg:py-14">
        <div className="editorial-container">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-warm-grey">
            <Link to="/" className="hover:text-forest">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Legal &amp; Compliance</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-medium text-charcoal">{title}</span>
          </nav>

          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-burgundy">
              <ShieldCheck className="h-3.5 w-3.5 text-forest" />
              {eyebrow}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium tracking-tight text-forest sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-warm-grey">{summary}</p>
            <p className="mt-4 text-xs font-medium uppercase tracking-wider text-muted-grey">
              Last Updated: {lastUpdated} · Applies to Madhyavarti Book Sellers, Vaduj
            </p>
          </div>

          {/* Mobile Legal Navigation */}
          <div className="mt-6 flex gap-2 overflow-x-auto pb-1 no-scrollbar lg:hidden">
            {LEGAL_PAGES.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium ${
                    isActive
                      ? 'border-forest bg-forest text-ivory'
                      : 'border-stone bg-parchment/70 text-charcoal'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      </section>

      {/* Body + Sticky Desktop Sidebar */}
      <section className="editorial-container py-10 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:col-span-4 lg:block xl:col-span-3">
            <div className="sticky top-36 space-y-6">
              <div className="rounded-2xl border border-stone bg-ivory p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brass-ink">
                  Legal Documents
                </p>
                <nav aria-label="Legal documents" className="mt-3 space-y-1">
                  {LEGAL_PAGES.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-forest text-ivory'
                            : 'text-charcoal hover:bg-parchment'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </nav>
              </div>

              {sections.length > 0 ? (
                <div className="rounded-2xl border border-stone bg-ivory p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-warm-grey">
                    On This Page
                  </p>
                  <ul className="mt-3 space-y-2 text-xs">
                    {sections.map((sec) => (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          className="block leading-snug text-warm-grey transition-colors hover:text-forest"
                        >
                          {sec.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </aside>

          {/* Main Document Content */}
          <article className="lg:col-span-8 xl:col-span-9">
            <div className="max-w-3xl space-y-8 rounded-2xl border border-stone bg-ivory p-6 sm:p-10">
              {children}
            </div>
          </article>
        </div>
      </section>
    </>
  )
}
