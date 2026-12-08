import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-forest-soft text-forest border border-forest/20',
        burgundy: 'bg-burgundy-soft text-burgundy border border-burgundy/25',
        brass: 'bg-brass-soft text-brass-ink border border-brass/35',
        neutral: 'bg-parchment-deep text-warm-grey border border-stone',
        outline: 'border border-stone-strong text-warm-grey',
        destructive: 'bg-red-50 text-red-800 border border-red-200',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />
}
