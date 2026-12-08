import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, ShieldAlert } from 'lucide-react'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/primitives'
import { Textarea } from '@/components/ui/textarea'
import { enquiryService } from '@/services/enquiryService'

const dataRightsSchema = z
  .object({
    name: z.string().trim().min(2, 'Enter your full name'),
    phone: z.string().trim().optional(),
    email: z
      .string()
      .trim()
      .email('Enter a valid email address')
      .optional()
      .or(z.literal('')),
    requestAction: z.enum([
      'access',
      'correction',
      'erasure',
      'withdraw_consent',
      'grievance',
    ]),
    details: z
      .string()
      .trim()
      .min(10, 'Describe your request briefly (minimum 10 characters)'),
    consentGiven: z.boolean().refine((v) => v === true, {
      message: 'Please confirm consent so we can process your privacy request.',
    }),
  })
  .refine((data) => Boolean(data.phone?.trim() || data.email?.trim()), {
    message: 'Provide at least a phone number or email address so we can respond.',
    path: ['phone'],
  })

type DataRightsFormValues = z.infer<typeof dataRightsSchema>

const ACTION_LABELS: Record<DataRightsFormValues['requestAction'], string> = {
  access: 'Summary of Personal Data Held',
  correction: 'Correction / Update of Personal Data',
  erasure: 'Erasure / Deletion of Personal Data',
  withdraw_consent: 'Withdrawal of Consent',
  grievance: 'Privacy Grievance Redressal',
}

/**
 * DPDP Act 2023 Data Principal Rights & Grievance Request form.
 * Practices data minimisation and captures explicit informed consent.
 */
export function DataRightsForm() {
  const [submittedRef, setSubmittedRef] = useState<{
    id: string
    mode: 'firestore' | 'local_preview'
  } | null>(null)

  const form = useForm<DataRightsFormValues>({
    resolver: zodResolver(dataRightsSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      requestAction: 'erasure',
      details: '',
      consentGiven: false,
    },
  })

  const onSubmit = async (values: DataRightsFormValues) => {
    try {
      const result = await enquiryService.submitEnquiry({
        type: 'privacy_request',
        name: values.name,
        phone: values.phone,
        email: values.email,
        subject: `DPDP Request: ${ACTION_LABELS[values.requestAction]}`,
        message: values.details,
        requestAction: values.requestAction,
        consentGiven: values.consentGiven,
      })
      setSubmittedRef({ id: result.id, mode: result.mode })
      form.reset()
      toast.success('Privacy request recorded')
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Unable to submit privacy request')
    }
  }

  return (
    <div className="rounded-xl border border-stone bg-parchment/55 p-5 sm:p-6">
      <div className="mb-4 flex items-start gap-2.5">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
        <div>
          <h3 className="font-serif text-xl font-medium text-charcoal">
            Submit a Privacy Rights or Grievance Request
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-warm-grey">
            Under India&apos;s Digital Personal Data Protection Act, 2023, you may request a
            summary of personal data held, correction, erasure, consent withdrawal, or grievance
            redressal. We collect only the contact details needed to verify and answer this
            request.
          </p>
        </div>
      </div>

      {submittedRef ? (
        <div className="rounded-xl border border-forest/30 bg-forest-soft p-4 text-sm text-charcoal">
          <p className="flex items-center gap-2 font-semibold text-forest">
            <CheckCircle2 className="h-4 w-4" />
            Request Recorded (Reference: {submittedRef.id})
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-warm-grey">
            {submittedRef.mode === 'firestore'
              ? 'Your privacy request has been saved to our secure enquiry queue for review.'
              : 'Your privacy request has been saved locally in this preview environment because live Firebase credentials are not configured yet. For immediate assistance, please call 7397-860548.'}
          </p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="mt-3"
            onClick={() => setSubmittedRef(null)}
          >
            Submit Another Request
          </Button>
        </div>
      ) : (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="dpdp-name">Full Name *</Label>
              <Input id="dpdp-name" placeholder="Your name" {...form.register('name')} />
              {form.formState.errors.name ? (
                <p className="text-xs text-red-700">{form.formState.errors.name.message}</p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dpdp-action">Request Type *</Label>
              <select
                id="dpdp-action"
                className="flex h-10 w-full rounded-lg border border-stone-strong bg-ivory px-3 py-2 text-sm text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/25"
                {...form.register('requestAction')}
              >
                {Object.entries(ACTION_LABELS).map(([val, label]) => (
                  <option key={val} value={val}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="dpdp-phone">Phone Number</Label>
              <Input
                id="dpdp-phone"
                type="tel"
                placeholder="10-digit mobile or landline"
                {...form.register('phone')}
              />
              {form.formState.errors.phone ? (
                <p className="text-xs text-red-700">{form.formState.errors.phone.message}</p>
              ) : null}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="dpdp-email">Email Address (Optional)</Label>
              <Input
                id="dpdp-email"
                type="email"
                placeholder="you@example.com"
                {...form.register('email')}
              />
              {form.formState.errors.email ? (
                <p className="text-xs text-red-700">{form.formState.errors.email.message}</p>
              ) : null}
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dpdp-details">Request Details *</Label>
            <Textarea
              id="dpdp-details"
              placeholder="Specify the data you want accessed, corrected, or erased, or describe your privacy concern..."
              {...form.register('details')}
            />
            {form.formState.errors.details ? (
              <p className="text-xs text-red-700">{form.formState.errors.details.message}</p>
            ) : null}
          </div>

          <div className="space-y-1.5 rounded-lg border border-stone bg-ivory p-3.5">
            <label className="flex items-start gap-2.5 text-xs leading-relaxed text-charcoal cursor-pointer">
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 accent-forest"
                {...form.register('consentGiven')}
              />
              <span>
                I consent to Madhyavarti Book Sellers using these details strictly to verify and
                fulfil my privacy request, as described in the{' '}
                <Link to="/privacy-policy" className="font-medium text-forest underline">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>
            {form.formState.errors.consentGiven ? (
              <p className="text-xs text-red-700">{form.formState.errors.consentGiven.message}</p>
            ) : null}
          </div>

          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? 'Submitting...' : 'Submit Privacy Request'}
          </Button>
        </form>
      )}
    </div>
  )
}
