import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import { LegalPageLayout, type LegalSectionLink } from '@/components/legal/LegalPageLayout'
import { Button } from '@/components/ui/button'
import { useConsent } from '@/context/useConsent'

const SECTIONS: LegalSectionLink[] = [
  { id: 'essential', label: '1. Essential Cookies & Local Storage' },
  { id: 'analytics', label: '2. Analytics & Performance Cookies' },
  { id: 'third-party', label: '3. Third-Party Network & Tracking' },
  { id: 'preferences', label: '4. Cookie Preferences & Controls' },
]

export function CookiePolicyPage() {
  const { preferences, updatePreferences, withdrawAllOptionalConsent, clearLocalBrowsingData } =
    useConsent()

  return (
    <LegalPageLayout
      title="Cookie Policy"
      eyebrow="Browser Storage & Consent Controls"
      metaDescription="Cookie and browser storage policy for Madhyavarti Book Sellers, including essential storage disclosures and preference controls."
      lastUpdated="December 8, 2026"
      summary="This Cookie Policy explains how Madhyavarti Book Sellers uses essential browser storage, whether optional analytics or third-party tracking technologies are active, and how you can control or clear stored data."
      sections={SECTIONS}
    >
      <section id="essential" className="space-y-3 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          1. Essential Cookies &amp; Local Storage
        </h2>
        <p className="text-sm leading-relaxed text-charcoal">
          Essential browser storage is strictly necessary for core shopping functionality and does
          not require an intrusive popup banner. Currently, this website uses browser{' '}
          <code>localStorage</code> for:
        </p>
        <div className="overflow-x-auto rounded-xl border border-stone">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-stone bg-parchment/70 text-charcoal">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Storage Key</th>
                <th className="px-4 py-2.5 font-semibold">Purpose</th>
                <th className="px-4 py-2.5 font-semibold">Category</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone text-warm-grey">
              <tr>
                <td className="px-4 py-2.5 font-mono text-xs text-charcoal">deccan_folio_cart_v1</td>
                <td className="px-4 py-2.5">Retains items added to your shopping cart.</td>
                <td className="px-4 py-2.5">Essential</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-xs text-charcoal">
                  madhyavarti_wishlist_v1
                </td>
                <td className="px-4 py-2.5">Remembers books &amp; stationery saved to wishlist.</td>
                <td className="px-4 py-2.5">Essential</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-xs text-charcoal">
                  madhyavarti_cookie_preferences_v1
                </td>
                <td className="px-4 py-2.5">Stores your consent &amp; preference choices.</td>
                <td className="px-4 py-2.5">Essential</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-mono text-xs text-charcoal">Firebase Auth Storage</td>
                <td className="px-4 py-2.5">
                  Maintains authenticated session security when customer or staff sign-in is used.
                </td>
                <td className="px-4 py-2.5">Essential (when active)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="analytics" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          2. Analytics &amp; Performance Cookies
        </h2>
        <p className="text-sm leading-relaxed text-warm-grey">
          <strong>No analytics or advertising cookies are currently active on this website.</strong>{' '}
          If privacy-respecting analytics are introduced in the future, they will remain disabled
          unless you explicitly opt in using the preference controls below.
        </p>
      </section>

      <section id="third-party" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          3. Third-Party Tracking Technologies
        </h2>
        <p className="text-sm leading-relaxed text-warm-grey">
          We do not embed social advertising pixels, retargeting scripts, or cross-site ad
          trackers. Standard content delivery requests (Google Fonts stylesheets and Open Library
          book cover thumbnails) do not set advertising cookies from our domain. If online payment
          checkout (Razorpay) is enabled later, Razorpay may set essential fraud-prevention tokens
          strictly during the checkout session.
        </p>
      </section>

      <section id="preferences" className="space-y-4 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          4. Cookie Preferences &amp; Browser Controls
        </h2>

        <div className="space-y-4 rounded-xl border border-stone bg-parchment/55 p-5">
          <div className="flex items-start justify-between gap-4 border-b border-stone pb-4">
            <div>
              <p className="text-sm font-semibold text-charcoal">
                Essential Storefront Storage (Always Active)
              </p>
              <p className="mt-0.5 text-xs text-warm-grey">
                Required for shopping cart, wishlist, and saving your privacy preferences.
              </p>
            </div>
            <span className="rounded-full bg-forest-soft px-3 py-1 text-xs font-medium text-forest">
              Required
            </span>
          </div>

          <label className="flex items-start justify-between gap-4 border-b border-stone pb-4 cursor-pointer">
            <div>
              <p className="text-sm font-semibold text-charcoal">
                Optional Storefront Analytics (Currently Inactive)
              </p>
              <p className="mt-0.5 text-xs text-warm-grey">
                Controls whether future non-essential performance measurement may run if enabled.
              </p>
            </div>
            <input
              type="checkbox"
              checked={preferences.optionalAnalytics}
              onChange={(e) => updatePreferences({ optionalAnalytics: e.target.checked })}
              className="mt-1 h-4 w-4 accent-forest"
            />
          </label>

          <label className="flex items-start justify-between gap-4 cursor-pointer">
            <div>
              <p className="text-sm font-semibold text-charcoal">
                Optional Catalogue Updates Consent
              </p>
              <p className="mt-0.5 text-xs text-warm-grey">
                Records whether you permit optional updates if you later opt in to announcements.
              </p>
            </div>
            <input
              type="checkbox"
              checked={preferences.marketingConsent}
              onChange={(e) => updatePreferences({ marketingConsent: e.target.checked })}
              className="mt-1 h-4 w-4 accent-forest"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3 border-t border-stone pt-4">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={withdrawAllOptionalConsent}
            >
              Withdraw All Optional Consent
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="border-burgundy/40 text-burgundy hover:bg-burgundy-soft"
              onClick={clearLocalBrowsingData}
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Browser Cart &amp; Wishlist Data
            </Button>
          </div>
          <p className="text-[11px] text-muted-grey">
            Preference record last updated: {new Date(preferences.updatedAt).toLocaleString('en-IN')}.
            For full data rights, visit our{' '}
            <Link to="/privacy-policy" className="text-forest underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </LegalPageLayout>
  )
}
