import { Link } from 'react-router-dom'
import { ConfirmationNotice } from '@/components/legal/ConfirmationNotice'
import { DataRightsForm } from '@/components/legal/DataRightsForm'
import { LegalPageLayout, type LegalSectionLink } from '@/components/legal/LegalPageLayout'
import { Button } from '@/components/ui/button'
import { useConsent } from '@/context/useConsent'
import { DEMO_STORE_SETTINGS } from '@/data/seedData'

const SECTIONS: LegalSectionLink[] = [
  { id: 'overview', label: '1. Overview & Data Fiduciary' },
  { id: 'visitor-data', label: '2. Information Collected from Visitors' },
  { id: 'form-data', label: '3. Personal Data from Forms & Enquiries' },
  { id: 'purposes', label: '4. Purpose of Processing' },
  { id: 'storage-security', label: '5. Storage & Security Measures' },
  { id: 'third-parties', label: '6. Third-Party Services & Integrations' },
  { id: 'retention', label: '7. Data Retention & Deletion' },
  { id: 'dpdp-rights', label: '8. Rights Under Indian Law (DPDP Act)' },
  { id: 'consent-withdrawal', label: '9. Consent Withdrawal & Requests' },
  { id: 'grievance', label: '10. Privacy Enquiries & Grievance Contact' },
]

export function PrivacyPolicyPage() {
  const { preferences, withdrawAllOptionalConsent } = useConsent()

  return (
    <LegalPageLayout
      title="Privacy Policy"
      eyebrow="Privacy & DPDP Compliance Notice"
      metaDescription="Privacy Policy and Digital Personal Data Protection Act, 2023 notice for Madhyavarti Book Sellers, Vaduj, Satara."
      lastUpdated="December 8, 2026"
      summary="This Privacy Policy explains how Madhyavarti Book Sellers collects, uses, stores, and protects personal data in accordance with India's Digital Personal Data Protection Act, 2023 (DPDP Act) and applicable rules."
      sections={SECTIONS}
    >
      <section id="overview" className="space-y-3 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          1. Overview &amp; Data Fiduciary Details
        </h2>
        <p className="text-sm leading-relaxed text-charcoal">
          This website is operated by <strong>Madhyavarti Book Sellers</strong>, an independent
          bookstore and stationery retailer located at{' '}
          <strong>{DEMO_STORE_SETTINGS.storeAddress}</strong> (Phone:{' '}
          <a href="tel:7397860548" className="font-medium text-forest underline">
            {DEMO_STORE_SETTINGS.supportPhone}
          </a>
          , Instagram: {DEMO_STORE_SETTINGS.instagramHandle}).
        </p>
        <p className="text-sm leading-relaxed text-warm-grey">
          For the purposes of India&apos;s Digital Personal Data Protection Act, 2023, Madhyavarti
          Book Sellers acts as the Data Fiduciary for personal data collected through this website
          and its enquiry forms.{' '}
          <ConfirmationNotice>
            CONFIRMATION REQUIRED: Business Registration / GSTIN / Shop Act Reference (if
            applicable)
          </ConfirmationNotice>
        </p>
      </section>

      <section id="visitor-data" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          2. Information Collected from Visitors
        </h2>
        <p className="text-sm leading-relaxed text-charcoal">
          When you browse our catalogue without submitting a form or creating an account, we do not
          require your name, phone number, or email address. Limited technical data is processed
          strictly for essential storefront operation:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm text-warm-grey">
          <li>
            <strong>Essential Browser Storage:</strong> Your shopping cart items, saved wishlist
            identifiers, and privacy preference choices are stored locally in your browser&apos;s{' '}
            <code>localStorage</code> so your selections remain available across page visits.
          </li>
          <li>
            <strong>Standard Network Requests:</strong> When your browser fetches typography
            stylesheets or book cover images from external hosts, standard HTTP metadata (such as
            your IP address and browser user agent) is transmitted to those hosts as part of normal
            web protocol behaviour.
          </li>
        </ul>
      </section>

      <section id="form-data" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          3. Personal Information Collected Through Forms
        </h2>
        <p className="text-sm leading-relaxed text-charcoal">
          We follow the principle of <strong>data minimisation</strong> and ask only for details
          needed to answer your request or process an order:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm text-warm-grey">
          <li>
            <strong>Contact &amp; Book Request Forms:</strong> Your name, phone number and/or email
            address, enquiry subject, and message.
          </li>
          <li>
            <strong>Wholesale &amp; Institutional Enquiries:</strong> Contact person name, school or
            organisation name (where provided), phone/email, and book or stationery requirement
            details.
          </li>
          <li>
            <strong>Customer Account &amp; Orders (when enabled):</strong> Name, email address,
            phone number, delivery address, and order history. We never store account passwords in
            plain text or in the application database.
          </li>
          <li>
            <strong>Consent Metadata:</strong> When you submit a form with explicit consent, we
            record the consent flag, timestamp, and policy version so we can demonstrate compliance.
          </li>
        </ul>
      </section>

      <section id="purposes" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          4. Purpose of Collecting Customer Information
        </h2>
        <p className="text-sm leading-relaxed text-charcoal">
          Personal data is processed strictly for specified, lawful purposes:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm text-warm-grey">
          <li>Checking book or stationery availability and responding to customer enquiries.</li>
          <li>Preparing quotes and coordinating wholesale or institutional supply requests.</li>
          <li>Fulfilling orders, managing delivery addresses, and providing order status updates.</li>
          <li>
            Verifying and responding to data access, correction, erasure, or grievance requests
            under applicable Indian law.
          </li>
        </ul>
        <p className="text-sm leading-relaxed text-warm-grey">
          We do not sell, rent, or trade your personal data to third-party data brokers or
          advertisers.
        </p>
      </section>

      <section id="storage-security" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          5. How Personal Data Is Stored &amp; Protected
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-warm-grey">
          <li>
            <strong>Access Controls &amp; Security Rules:</strong> When Firebase services are
            connected, customer enquiries and user profiles are protected by Firestore Security
            Rules that restrict enquiry reading and management exclusively to authenticated
            authorized staff.
          </li>
          <li>
            <strong>Credential Isolation:</strong> No private API keys, payment secrets, or
            database admin credentials are stored or exposed in frontend browser code.
          </li>
          <li>
            <strong>Transmission Security:</strong> Production deployments serve traffic over HTTPS
            encryption.
          </li>
        </ul>
      </section>

      <section id="third-parties" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          6. Third-Party Service Providers &amp; Integrations
        </h2>
        <p className="text-sm leading-relaxed text-charcoal">
          Below is an accurate disclosure of external services referenced in this platform:
        </p>
        <div className="space-y-3 rounded-xl border border-stone bg-parchment/50 p-4 text-sm">
          <div>
            <p className="font-semibold text-charcoal">Currently Active Frontend Services</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-warm-grey">
              <li>
                <strong>Google Fonts:</strong> Serves typography files (<code>Fraunces</code>,{' '}
                <code>Plus Jakarta Sans</code>, <code>Noto Sans Devanagari</code>).
              </li>
              <li>
                <strong>Open Library Covers:</strong> Serves publicly indexed book cover images
                for matching ISBN titles.
              </li>
              <li>
                <strong>Google Maps (External Link):</strong> Opens store location directions only
                when you click the &ldquo;Open in Google Maps&rdquo; button.
              </li>
            </ul>
          </div>
          <div className="border-t border-stone pt-3">
            <p className="font-semibold text-charcoal">
              Configurable Infrastructure (Active Only When Configured by Owner)
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-warm-grey">
              <li>
                <strong>Google Firebase (Auth &amp; Cloud Firestore):</strong> Authentication and
                database storage when project credentials are activated.
              </li>
              <li>
                <strong>ImageKit:</strong> Product image hosting and optimization{' '}
                <ConfirmationNotice>CONFIRMATION REQUIRED: Live ImageKit status</ConfirmationNotice>
              </li>
              <li>
                <strong>Razorpay (Payments):</strong> Online checkout processing{' '}
                <ConfirmationNotice>
                  CONFIRMATION REQUIRED: Live Razorpay Merchant Arrangement
                </ConfirmationNotice>
              </li>
              <li>
                <strong>Shiprocket (Shipping):</strong> Courier serviceability and shipment tracking{' '}
                <ConfirmationNotice>
                  CONFIRMATION REQUIRED: Live Shiprocket Account Status
                </ConfirmationNotice>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="retention" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          7. Data Retention &amp; Deletion Practices
        </h2>
        <p className="text-sm leading-relaxed text-warm-grey">
          Personal data is retained only for as long as reasonably necessary to fulfil the purpose
          for which it was collected, or as required by applicable Indian tax and accounting laws.{' '}
          <ConfirmationNotice>
            CONFIRMATION REQUIRED: Exact retention schedule (e.g., months for unresolved/resolved
            enquiries and statutory invoice retention period)
          </ConfirmationNotice>
        </p>
        <p className="text-sm leading-relaxed text-warm-grey">
          When personal data is no longer required or upon a valid erasure request (subject to
          statutory retention obligations), we delete or anonymise the record. Browser-stored cart
          and wishlist items can be deleted immediately from your device via our{' '}
          <Link to="/cookie-policy" className="font-medium text-forest underline">
            Cookie Policy controls
          </Link>
          .
        </p>
      </section>

      <section id="dpdp-rights" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          8. Your Rights Under Applicable Indian Data Protection Laws
        </h2>
        <p className="text-sm leading-relaxed text-charcoal">
          Subject to the Digital Personal Data Protection Act, 2023 and applicable DPDP Rules, 2025,
          you have the following rights as a Data Principal:
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm text-warm-grey">
          <li>
            <strong>Right to Access Information:</strong> Request a summary of personal data being
            processed and the processing activities undertaken.
          </li>
          <li>
            <strong>Right to Correction &amp; Updating:</strong> Request correction of inaccurate or
            incomplete personal details (such as phone number or address).
          </li>
          <li>
            <strong>Right to Erasure:</strong> Request deletion of personal data no longer needed
            for the stated purpose, unless retention is mandated by law.
          </li>
          <li>
            <strong>Right to Withdraw Consent:</strong> Withdraw consent at any time for processing
            based on consent, without affecting the lawfulness of prior processing.
          </li>
          <li>
            <strong>Right of Grievance Redressal:</strong> Raise a concern or complaint with our
            store contact / grievance channel before approaching the Data Protection Board of India.
          </li>
          <li>
            <strong>Right to Nominate:</strong> Nominate another individual to exercise your rights
            in the event of death or incapacity, in accordance with applicable rules.
          </li>
        </ul>
      </section>

      <section id="consent-withdrawal" className="space-y-4 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          9. Consent Withdrawal &amp; Interactive Rights Portal
        </h2>
        <div className="flex flex-col justify-between gap-4 rounded-xl border border-stone bg-parchment/55 p-4 sm:flex-row sm:items-center">
          <div className="text-xs text-warm-grey">
            <p className="font-semibold text-charcoal">Current Optional Consent Status</p>
            <p className="mt-0.5">
              Optional Analytics: {preferences.optionalAnalytics ? 'Enabled' : 'Disabled'} ·
              Promotional Updates: {preferences.marketingConsent ? 'Enabled' : 'Disabled'}
            </p>
          </div>
          <Button type="button" size="sm" variant="outline" onClick={withdrawAllOptionalConsent}>
            Withdraw All Optional Consent
          </Button>
        </div>

        <DataRightsForm />
      </section>

      <section id="grievance" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          10. Contact Details for Privacy Enquiries &amp; Grievances
        </h2>
        <div className="rounded-xl border border-stone bg-parchment/45 p-5 text-sm">
          <p className="font-semibold text-charcoal">Madhyavarti Book Sellers</p>
          <p className="mt-1 text-warm-grey">{DEMO_STORE_SETTINGS.storeAddress}</p>
          <p className="mt-1 text-warm-grey">
            Phone:{' '}
            <a href="tel:7397860548" className="font-medium text-forest underline">
              {DEMO_STORE_SETTINGS.supportPhone}
            </a>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <ConfirmationNotice>
              CONFIRMATION REQUIRED: Privacy / Grievance Officer Name &amp; Designation
            </ConfirmationNotice>
            <ConfirmationNotice>
              CONFIRMATION REQUIRED: Dedicated Privacy &amp; Grievance Email Address
            </ConfirmationNotice>
          </div>
        </div>
      </section>
    </LegalPageLayout>
  )
}
