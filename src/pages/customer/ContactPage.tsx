import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  AtSign,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { toast } from 'sonner'
import { PageMeta } from '@/components/common/PageMeta'
import { ConfirmationNotice } from '@/components/legal/ConfirmationNotice'
import { DataRightsForm } from '@/components/legal/DataRightsForm'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/primitives'
import { Textarea } from '@/components/ui/textarea'
import { DEMO_STORE_SETTINGS } from '@/data/seedData'
import { cn } from '@/lib/utils'
import { enquiryService } from '@/services/enquiryService'

const STORE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Near+Dahiwadi+Chowk+Pusegaon+Road+Vaduj+Satara+415506'

const contactSchema = z
  .object({
    name: z.string().trim().min(2, 'Please enter your name'),
    phone: z.string().trim().optional(),
    email: z
      .string()
      .trim()
      .email('Please enter a valid email address')
      .optional()
      .or(z.literal('')),
    enquiryType: z.enum(['contact', 'book_request']),
    subject: z.string().trim().min(3, 'Please enter a brief subject'),
    message: z.string().trim().min(10, 'Please enter your message (at least 10 characters)'),
    consentGiven: z.boolean().refine((v) => v === true, {
      message: 'Please provide consent so we can reply to your enquiry.',
    }),
  })
  .refine((data) => Boolean(data.phone?.trim() || data.email?.trim()), {
    message: 'Please provide a phone number or email address so we can contact you back.',
    path: ['phone'],
  })

type ContactFormValues = z.infer<typeof contactSchema>

export function ContactPage() {
  const [activeTab, setActiveTab] = useState<'enquiry' | 'privacy'>('enquiry')
  const [submitted, setSubmitted] = useState<{
    id: string
    mode: 'firestore' | 'local_preview'
  } | null>(null)

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      enquiryType: 'contact',
      subject: '',
      message: '',
      consentGiven: false,
    },
  })

  const onSubmit = async (values: ContactFormValues) => {
    try {
      const result = await enquiryService.submitEnquiry({
        type: values.enquiryType,
        name: values.name,
        phone: values.phone,
        email: values.email,
        subject: values.subject,
        message: values.message,
        consentGiven: values.consentGiven,
      })
      setSubmitted({ id: result.id, mode: result.mode })
      form.reset()
      toast.success('Enquiry submitted')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not submit enquiry')
    }
  }

  return (
    <>
      <PageMeta
        title="Contact Us & Store Location"
        description="Contact Madhyavarti Book Sellers in Vaduj, Satara. Submit a book availability enquiry, contact the store, or submit a DPDP privacy request."
      />

      {/* Header */}
      <section className="border-b border-stone bg-ivory py-10 lg:py-14">
        <div className="editorial-container">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-warm-grey">
            <Link to="/" className="hover:text-forest">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-medium text-charcoal">Contact Us</span>
          </nav>

          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-burgundy">
            Vaduj, Satara · Maharashtra
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-forest sm:text-5xl">
            Store Location &amp; Contact
          </h1>
          <p className="mt-3 max-w-2xl text-base text-warm-grey">
            Reach our bookstore team for book availability, stationery enquiries, or privacy
            requests under India&apos;s DPDP Act, 2023.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="editorial-container py-10 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Verified Store Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-stone bg-ivory p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-medium text-charcoal">
                Madhyavarti Book Sellers
              </h2>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-brass-ink">
                Physical Bookstore · Vaduj
              </p>

              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-grey">
                      Address
                    </dt>
                    <dd className="mt-0.5 text-charcoal">{DEMO_STORE_SETTINGS.storeAddress}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-grey">
                      Phone
                    </dt>
                    <dd className="mt-0.5">
                      <a href="tel:7397860548" className="font-semibold text-forest hover:underline">
                        {DEMO_STORE_SETTINGS.supportPhone}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <AtSign className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-grey">
                      Instagram
                    </dt>
                    <dd className="mt-0.5 text-charcoal">{DEMO_STORE_SETTINGS.instagramHandle}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5 space-y-2 border-t border-stone pt-4 text-xs text-warm-grey">
                <p>Call {DEMO_STORE_SETTINGS.supportPhone} to confirm store hours before visiting.</p>
                <ConfirmationNotice>
                  CONFIRMATION REQUIRED: Official Business Email Address (if available)
                </ConfirmationNotice>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild size="sm">
                  <a href={STORE_MAPS_URL} target="_blank" rel="noreferrer">
                    Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline">
                  <Link to="/wholesale">Wholesale Enquiries</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Forms Column */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('enquiry')}
                className={cn(
                  'rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer',
                  activeTab === 'enquiry'
                    ? 'border-forest bg-forest text-ivory'
                    : 'border-stone bg-ivory text-charcoal hover:border-forest',
                )}
              >
                General &amp; Book Enquiry
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('privacy')}
                className={cn(
                  'rounded-full border px-4 py-2 text-xs font-medium transition-colors cursor-pointer',
                  activeTab === 'privacy'
                    ? 'border-forest bg-forest text-ivory'
                    : 'border-stone bg-ivory text-charcoal hover:border-forest',
                )}
              >
                Privacy Rights &amp; Erasure Request
              </button>
            </div>

            {activeTab === 'privacy' ? (
              <DataRightsForm />
            ) : (
              <div className="rounded-2xl border border-stone bg-ivory p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-medium text-charcoal">
                  Send an Enquiry
                </h2>
                <p className="mt-1.5 text-sm text-warm-grey">
                  We ask only for the minimal details required to respond to your question.
                </p>

                {submitted ? (
                  <div className="mt-6 rounded-xl border border-forest/30 bg-forest-soft p-5 text-sm">
                    <p className="flex items-center gap-2 font-semibold text-forest">
                      <CheckCircle2 className="h-4 w-4" />
                      Enquiry Recorded (Reference: {submitted.id})
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-warm-grey">
                      {submitted.mode === 'firestore'
                        ? 'Your enquiry has been saved securely for our Vaduj store team.'
                        : 'Saved locally in preview mode because live Firebase credentials are not configured yet. For immediate book availability, please call 7397-860548.'}
                    </p>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      className="mt-4"
                      onClick={() => setSubmitted(null)}
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-name">Your Name *</Label>
                        <Input
                          id="contact-name"
                          placeholder="Full name"
                          {...form.register('name')}
                        />
                        {form.formState.errors.name ? (
                          <p className="text-xs text-red-700">{form.formState.errors.name.message}</p>
                        ) : null}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="contact-type">Enquiry Type</Label>
                        <select
                          id="contact-type"
                          className="flex h-10 w-full rounded-lg border border-stone-strong bg-ivory px-3 py-2 text-sm text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/25"
                          {...form.register('enquiryType')}
                        >
                          <option value="contact">General Store Enquiry</option>
                          <option value="book_request">Book Availability / Request</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-phone">Phone Number</Label>
                        <Input
                          id="contact-phone"
                          type="tel"
                          placeholder="10-digit mobile number"
                          {...form.register('phone')}
                        />
                        {form.formState.errors.phone ? (
                          <p className="text-xs text-red-700">
                            {form.formState.errors.phone.message}
                          </p>
                        ) : null}
                      </div>

                      <div className="space-y-1.5">
                        <Label htmlFor="contact-email">Email (Optional)</Label>
                        <Input
                          id="contact-email"
                          type="email"
                          placeholder="you@example.com"
                          {...form.register('email')}
                        />
                        {form.formState.errors.email ? (
                          <p className="text-xs text-red-700">
                            {form.formState.errors.email.message}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="contact-subject">Subject / Book Title *</Label>
                      <Input
                        id="contact-subject"
                        placeholder="e.g. MPSC Combined book availability"
                        {...form.register('subject')}
                      />
                      {form.formState.errors.subject ? (
                        <p className="text-xs text-red-700">
                          {form.formState.errors.subject.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="contact-message">Message *</Label>
                      <Textarea
                        id="contact-message"
                        placeholder="Share the book title, author, edition, or question..."
                        {...form.register('message')}
                      />
                      {form.formState.errors.message ? (
                        <p className="text-xs text-red-700">
                          {form.formState.errors.message.message}
                        </p>
                      ) : null}
                    </div>

                    {/* DPDP Privacy Notice & Explicit Consent */}
                    <div className="space-y-2.5 rounded-xl border border-stone bg-parchment/55 p-4">
                      <p className="flex items-start gap-2 text-xs leading-relaxed text-warm-grey">
                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                        <span>
                          <strong>Privacy Notice:</strong> Your name and contact details are
                          collected solely to answer your enquiry. We do not use these details for
                          unrelated marketing. Read our{' '}
                          <Link to="/privacy-policy" className="font-medium text-forest underline">
                            Privacy Policy
                          </Link>
                          .
                        </span>
                      </p>

                      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-charcoal cursor-pointer">
                        <input
                          type="checkbox"
                          className="mt-0.5 h-4 w-4 accent-forest"
                          {...form.register('consentGiven')}
                        />
                        <span>
                          I consent to Madhyavarti Book Sellers collecting and processing the
                          above details to respond to my enquiry in accordance with the Privacy
                          Policy. *
                        </span>
                      </label>
                      {form.formState.errors.consentGiven ? (
                        <p className="text-xs text-red-700">
                          {form.formState.errors.consentGiven.message}
                        </p>
                      ) : null}
                    </div>

                    <Button type="submit" size="lg" disabled={form.formState.isSubmitting}>
                      {form.formState.isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
                    </Button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
