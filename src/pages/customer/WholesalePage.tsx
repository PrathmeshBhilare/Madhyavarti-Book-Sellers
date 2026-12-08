import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Building2, CheckCircle2, ChevronRight, Phone, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { toast } from 'sonner'
import { PageMeta } from '@/components/common/PageMeta'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/primitives'
import { Textarea } from '@/components/ui/textarea'
import { DEMO_STORE_SETTINGS } from '@/data/seedData'
import { enquiryService } from '@/services/enquiryService'

const wholesaleSchema = z
  .object({
    name: z.string().trim().min(2, 'Enter contact person or institution name'),
    phone: z.string().trim().optional(),
    email: z
      .string()
      .trim()
      .email('Enter a valid email address')
      .optional()
      .or(z.literal('')),
    quantity: z.string().trim().optional(),
    message: z
      .string()
      .trim()
      .min(10, 'Describe the books or stationery required (minimum 10 characters)'),
    consentGiven: z.boolean().refine((v) => v === true, {
      message: 'Please provide consent so our team can respond to your wholesale enquiry.',
    }),
  })
  .refine((data) => Boolean(data.phone?.trim() || data.email?.trim()), {
    message: 'Provide a phone number or email address so we can contact you back.',
    path: ['phone'],
  })

type WholesaleFormValues = z.infer<typeof wholesaleSchema>

export function WholesalePage() {
  const [submitted, setSubmitted] = useState<{
    id: string
    mode: 'firestore' | 'local_preview'
  } | null>(null)

  const form = useForm<WholesaleFormValues>({
    resolver: zodResolver(wholesaleSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      quantity: '',
      message: '',
      consentGiven: false,
    },
  })

  const onSubmit = async (values: WholesaleFormValues) => {
    const qty = values.quantity ? Number.parseInt(values.quantity, 10) : undefined
    try {
      const result = await enquiryService.submitEnquiry({
        type: 'wholesale',
        name: values.name,
        phone: values.phone,
        email: values.email,
        subject: 'Wholesale Books & Stationery Enquiry',
        message: values.message,
        quantity: Number.isFinite(qty) ? qty : undefined,
        consentGiven: values.consentGiven,
      })
      setSubmitted({ id: result.id, mode: result.mode })
      form.reset()
      toast.success('Wholesale enquiry submitted')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to submit enquiry')
    }
  }

  return (
    <>
      <PageMeta
        title="Wholesale Books & Stationery"
        description="Wholesale books and stationery enquiries for schools, colleges, coaching institutes, and libraries with Madhyavarti Book Sellers, Vaduj."
      />

      <section className="border-b border-stone bg-ivory py-10 lg:py-14">
        <div className="editorial-container">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-warm-grey">
            <Link to="/" className="hover:text-forest">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-medium text-charcoal">Wholesale</span>
          </nav>

          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-burgundy">
            <Building2 className="h-3.5 w-3.5 text-forest" />
            Institutional &amp; Bulk Supply
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-forest sm:text-5xl">
            Wholesale Books &amp; Stationery
          </h1>
          <p className="mt-3 max-w-2xl text-base text-warm-grey">
            Schools, colleges, coaching classes, and libraries can enquire directly with our Vaduj
            store for bulk textbooks, exam guides, registers, and stationery.
          </p>
        </div>
      </section>

      <section className="editorial-container py-10 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-stone bg-ivory p-6">
              <h2 className="font-serif text-2xl font-medium text-charcoal">Direct Store Desk</h2>
              <p className="mt-2 text-sm text-warm-grey">
                For urgent academic-term orders or booklists, call our Vaduj store directly.
              </p>
              <a
                href="tel:7397860548"
                className="mt-4 inline-flex items-center gap-2 font-semibold text-forest hover:underline"
              >
                <Phone className="h-4 w-4" />
                {DEMO_STORE_SETTINGS.supportPhone}
              </a>
              <p className="mt-3 text-xs text-warm-grey">{DEMO_STORE_SETTINGS.storeAddress}</p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-stone bg-ivory p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-medium text-charcoal">
                Wholesale Enquiry Form
              </h2>
              <p className="mt-1.5 text-sm text-warm-grey">
                Provide only the contact and requirement details needed for a quote.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-forest/30 bg-forest-soft p-5 text-sm">
                  <p className="flex items-center gap-2 font-semibold text-forest">
                    <CheckCircle2 className="h-4 w-4" />
                    Wholesale Enquiry Recorded (Reference: {submitted.id})
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-warm-grey">
                    {submitted.mode === 'firestore'
                      ? 'Your wholesale request has been saved for review by our store team.'
                      : 'Saved locally in preview mode because live Firebase credentials are not configured yet. Please call 7397-860548 for immediate wholesale assistance.'}
                  </p>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="mt-4"
                    onClick={() => setSubmitted(null)}
                  >
                    Submit Another Enquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={form.handleSubmit(onSubmit)} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="ws-name">Contact Name / Institution *</Label>
                      <Input
                        id="ws-name"
                        placeholder="e.g. R. Kulkarni / Vidyalaya"
                        {...form.register('name')}
                      />
                      {form.formState.errors.name ? (
                        <p className="text-xs text-red-700">{form.formState.errors.name.message}</p>
                      ) : null}
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="ws-qty">Estimated Units (Optional)</Label>
                      <Input
                        id="ws-qty"
                        type="number"
                        min={1}
                        placeholder="e.g. 100"
                        {...form.register('quantity')}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="ws-phone">Phone Number</Label>
                      <Input
                        id="ws-phone"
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
                      <Label htmlFor="ws-email">Email (Optional)</Label>
                      <Input
                        id="ws-email"
                        type="email"
                        placeholder="institution@example.com"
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
                    <Label htmlFor="ws-msg">Requirement Details *</Label>
                    <Textarea
                      id="ws-msg"
                      placeholder="List titles, standards/exams, or stationery packs required..."
                      {...form.register('message')}
                    />
                    {form.formState.errors.message ? (
                      <p className="text-xs text-red-700">{form.formState.errors.message.message}</p>
                    ) : null}
                  </div>

                  <div className="space-y-2.5 rounded-xl border border-stone bg-parchment/55 p-4">
                    <p className="flex items-start gap-2 text-xs leading-relaxed text-warm-grey">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                      <span>
                        <strong>Privacy Notice:</strong> Your contact details are used solely to
                        prepare and follow up on your wholesale quote. Read our{' '}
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
                        I consent to Madhyavarti Book Sellers processing these details to respond to
                        my wholesale enquiry in accordance with the Privacy Policy. *
                      </span>
                    </label>
                    {form.formState.errors.consentGiven ? (
                      <p className="text-xs text-red-700">
                        {form.formState.errors.consentGiven.message}
                      </p>
                    ) : null}
                  </div>

                  <Button type="submit" size="lg" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'Submitting...' : 'Submit Wholesale Enquiry'}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
