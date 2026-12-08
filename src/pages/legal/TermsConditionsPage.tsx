import { Link } from 'react-router-dom'
import { ConfirmationNotice } from '@/components/legal/ConfirmationNotice'
import { LegalPageLayout, type LegalSectionLink } from '@/components/legal/LegalPageLayout'
import { DEMO_STORE_SETTINGS } from '@/data/seedData'

const SECTIONS: LegalSectionLink[] = [
  { id: 'acceptance', label: '1. Website Usage Terms' },
  { id: 'products-pricing', label: '2. Product Information & Pricing' },
  { id: 'orders-enquiries', label: '3. Ordering, Second-hand & Wholesale' },
  { id: 'intellectual-property', label: '4. Intellectual Property & Copyright' },
  { id: 'liability', label: '5. Limitation of Liability' },
  { id: 'changes', label: '6. Changes to Terms' },
  { id: 'governing-law', label: '7. Applicable Laws & Jurisdiction' },
]

export function TermsConditionsPage() {
  return (
    <LegalPageLayout
      title="Terms & Conditions"
      eyebrow="Website & Commerce Terms"
      metaDescription="Terms and Conditions for browsing, enquiries, and purchases at Madhyavarti Book Sellers, Vaduj."
      lastUpdated="December 8, 2026"
      summary="These Terms & Conditions govern your use of the Madhyavarti Book Sellers website, book and stationery enquiries, and retail or institutional transactions."
      sections={SECTIONS}
    >
      <section id="acceptance" className="space-y-3 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">1. Website Usage Terms</h2>
        <p className="text-sm leading-relaxed text-charcoal">
          By accessing or using this website operated by <strong>Madhyavarti Book Sellers</strong>{' '}
          ({DEMO_STORE_SETTINGS.storeAddress}), you agree to comply with these Terms &amp;
          Conditions and all applicable laws in India.
        </p>
        <p className="text-sm leading-relaxed text-warm-grey">
          You agree to use this website only for lawful personal, academic, or institutional
          purchasing and enquiry purposes. Automated scraping, unauthorised access attempts,
          interference with security controls, or submission of false or misleading enquiries is
          prohibited.
        </p>
      </section>

      <section id="products-pricing" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          2. Product Information &amp; Pricing Accuracy
        </h2>
        <p className="text-sm leading-relaxed text-warm-grey">
          We make reasonable efforts to display accurate book titles, authors, publishers, ISBNs,
          stationery specifications, Maximum Retail Prices (MRP), and selling prices in Indian
          Rupees (INR). However, publisher revisions, edition updates, and human entry errors may
          occasionally occur.
        </p>
        <ul className="list-disc space-y-2 pl-5 text-sm text-warm-grey">
          <li>
            All prices and stock statuses displayed online are subject to final verification before
            order confirmation or in-store billing.
          </li>
          <li>
            Where a pricing or stock discrepancy is identified prior to dispatch, we reserve the
            right to notify you and either confirm at the corrected price or cancel the item.
          </li>
          <li>
            Book cover photographs may represent a standard edition; minor publisher cover refreshes
            may occur without altering textbook syllabus content.
          </li>
        </ul>
      </section>

      <section id="orders-enquiries" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          3. Book Ordering, Second-hand Books &amp; Wholesale Enquiries
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm text-warm-grey">
          <li>
            <strong>Second-hand Books:</strong> Pre-owned titles are inspected in-store and graded
            as <em>Like New</em>, <em>Very Good</em>, <em>Good</em>, or <em>Acceptable</em>. Minor
            notes, edge wear, or previous-owner markings consistent with the stated grade are normal
            for second-hand books.
          </li>
          <li>
            <strong>Enquiries &amp; Wholesale Requests:</strong> Submitting a contact form or
            wholesale bulk enquiry does not by itself constitute a binding contract or reserved
            inventory allocation until confirmed directly by Madhyavarti Book Sellers.
          </li>
          <li>
            <strong>Online Payments &amp; Dispatch:</strong>{' '}
            <ConfirmationNotice>
              CONFIRMATION REQUIRED: Live Online Payment Gateway (Razorpay) &amp; Courier Dispatch
              Terms once activated by owner
            </ConfirmationNotice>
          </li>
        </ul>
      </section>

      <section
        id="intellectual-property"
        className="space-y-3 border-t border-stone pt-7 scroll-mt-32"
      >
        <h2 className="font-serif text-2xl font-medium text-forest">
          4. Intellectual Property &amp; Copyright
        </h2>
        <p className="text-sm leading-relaxed text-warm-grey">
          The Madhyavarti Book Sellers brand name, logo mark, website layout, original written
          descriptions, and custom editorial photography on this site belong to Madhyavarti Book
          Sellers or are used under applicable licence. Book titles, author names, publisher
          imprints, and third-party cover images remain the intellectual property of their
          respective publishers, authors, or licensors.
        </p>
      </section>

      <section id="liability" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">5. Limitation of Liability</h2>
        <p className="text-sm leading-relaxed text-warm-grey">
          To the fullest extent permitted under Indian law, Madhyavarti Book Sellers shall not be
          liable for indirect, incidental, or consequential damages arising from temporary website
          unavailability, external third-party network interruptions, or delays beyond our
          reasonable control. Our aggregate liability in respect of any confirmed purchase shall not
          exceed the amount paid by you for that specific order.
        </p>
      </section>

      <section id="changes" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          6. Changes to Website &amp; Terms
        </h2>
        <p className="text-sm leading-relaxed text-warm-grey">
          We may update these Terms &amp; Conditions periodically to reflect operational changes,
          new e-commerce features, or legal updates. The &ldquo;Last Updated&rdquo; date at the top
          of this page indicates the most recent revision.
        </p>
      </section>

      <section id="governing-law" className="space-y-3 border-t border-stone pt-7 scroll-mt-32">
        <h2 className="font-serif text-2xl font-medium text-forest">
          7. Applicable Indian Laws &amp; Jurisdiction
        </h2>
        <p className="text-sm leading-relaxed text-warm-grey">
          These Terms &amp; Conditions are governed by the laws of the Republic of India. Any
          disputes arising in connection with this website or transactions with Madhyavarti Book
          Sellers shall be subject to the exclusive jurisdiction of competent courts in{' '}
          <ConfirmationNotice>
            CONFIRMATION REQUIRED: Specific Court Jurisdiction Venue (e.g., Vaduj / Satara,
            Maharashtra)
          </ConfirmationNotice>
          .
        </p>
        <p className="pt-2 text-sm text-warm-grey">
          Questions about these terms may be directed via our{' '}
          <Link to="/contact" className="font-medium text-forest underline">
            Contact page
          </Link>{' '}
          or by calling{' '}
          <a href="tel:7397860548" className="font-medium text-forest underline">
            {DEMO_STORE_SETTINGS.supportPhone}
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  )
}
