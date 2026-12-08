import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-wine-soft text-wine border border-wine/20',
        wine: 'bg-wine text-white border border-wine',
        marigold: 'bg-marigold-soft text-marigold-ink border border-marigold/40',
        neutral: 'bg-soft-tint text-warm-grey border border-stone',
        outline: 'border border-stone-strong bg-white text-warm-grey',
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
