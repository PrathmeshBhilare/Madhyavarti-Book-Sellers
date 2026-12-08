import { Info } from 'lucide-react'

interface ConfirmationNoticeProps {
  children: string
}

/**
 * Highlights owner-confirmation placeholders transparently without fabricating
 * unverified business registrations, emails, retention windows, or jurisdictions.
 */
export function ConfirmationNotice({ children }: ConfirmationNoticeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-marigold/50 bg-marigold-soft px-2 py-0.5 text-xs font-medium text-marigold-ink">
      <Info className="h-3 w-3 shrink-0" />
      <span>{children}</span>
    </span>
  )
}
