import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest/40 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer active:scale-[0.98]',
  {
    variants: {
      variant: {
        default: 'bg-forest text-ivory hover:bg-forest-hover hover:-translate-y-px shadow-xs',
        burgundy: 'bg-burgundy text-ivory hover:bg-burgundy-hover hover:-translate-y-px shadow-xs',
        brass: 'bg-brass text-charcoal hover:bg-brass/90 hover:-translate-y-px shadow-xs',
        destructive: 'bg-red-800 text-ivory hover:bg-red-900',
        outline:
          'border border-stone-strong bg-ivory text-charcoal hover:border-forest hover:bg-parchment-deep/60 hover:-translate-y-px',
        secondary: 'bg-parchment-deep text-charcoal hover:bg-stone-strong/50',
        ghost: 'text-warm-grey hover:bg-parchment-deep hover:text-charcoal',
        link: 'text-forest underline-offset-4 hover:underline rounded-none',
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
