import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-wine/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]',
  {
    variants: {
      variant: {
        default: 'bg-wine text-white hover:bg-wine-hover hover:-translate-y-px shadow-xs',
        marigold:
          'bg-marigold text-charcoal hover:bg-marigold-hover hover:-translate-y-px shadow-xs font-semibold',
        espresso: 'bg-espresso text-white hover:bg-charcoal hover:-translate-y-px shadow-xs',
        destructive: 'bg-red-800 text-white hover:bg-red-900',
        outline:
          'border border-stone-strong bg-white text-charcoal hover:border-wine hover:bg-wine-soft/50 hover:-translate-y-px',
        secondary: 'bg-soft-tint text-charcoal hover:bg-stone/70',
        ghost: 'text-warm-grey hover:bg-soft-tint hover:text-charcoal',
        link: 'text-wine underline-offset-4 hover:underline rounded-none',
      },
      size: {
        default: 'h-10 px-5 py-2',
        sm: 'h-9 px-4 text-xs',
        lg: 'h-12 px-7 text-sm tracking-wide',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)
