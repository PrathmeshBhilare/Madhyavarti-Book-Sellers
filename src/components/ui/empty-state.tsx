import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  action?: ReactNode
  className?: string
}

/** Consistent empty-state panel for catalogues, tables, and account lists. */
export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-dashed border-stone-strong bg-ivory px-6 py-12 text-center',
        className,
      )}
    >
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-parchment-deep text-warm-grey">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="font-serif text-xl font-semibold text-charcoal">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-warm-grey">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  )
}
