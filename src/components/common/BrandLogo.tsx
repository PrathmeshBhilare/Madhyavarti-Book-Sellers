import { cn } from '@/lib/utils'

interface BrandLogoProps {
  variant?: 'desktop' | 'mobile' | 'footer'
  className?: string
}

/** Refined Heritage Modern open-folio emblem & wordmark for Madhyavarti Book Sellers. */
export function BrandLogo({ variant = 'desktop', className }: BrandLogoProps) {
  const isCompact = variant === 'mobile'

  return (
    <span className={cn('inline-flex items-center gap-3', className)}>
      <svg
        viewBox="0 0 44 44"
        fill="none"
        aria-hidden="true"
        className={cn('shrink-0', isCompact ? 'h-8 w-8' : 'h-10 w-10')}
      >
        <rect width="44" height="44" rx="11" fill="#263C32" />
        <path
          d="M9 13C9 12.1716 9.67157 11.5 10.5 11.5H20C21.1046 11.5 22 12.3954 22 13.5V32.5C22 31.6716 21.3284 31 20.5 31H10.5C9.67157 31 9 30.3284 9 29.5V13Z"
          fill="#FFFDF8"
        />
        <path
          d="M35 13C35 12.1716 34.3284 11.5 33.5 11.5H24C22.8954 11.5 22 12.3954 22 13.5V32.5C22 31.6716 22.6716 31 23.5 31H33.5C34.3284 31 35 30.3284 35 29.5V13Z"
          fill="#F3EFE5"
        />
        <path d="M22 13.5V32.5" stroke="#263C32" strokeWidth="1.5" />
        <path d="M25.5 11.5V21L27.75 19.2L30 21V11.5" fill="#B39465" />
        <path d="M12.5 17.5H18.5" stroke="#75433F" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M12.5 21.5H17.5" stroke="#292923" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
      </svg>

      <span className="flex flex-col">
        <span
          className={cn(
            'font-serif font-semibold tracking-tight text-charcoal leading-none',
            isCompact ? 'text-xl' : 'text-2xl',
          )}
        >
          Madhyavarti
        </span>
        <span
          className={cn(
            'font-sans font-semibold uppercase tracking-[0.18em] text-warm-grey leading-none',
            isCompact ? 'mt-0.5 text-[9px]' : 'mt-1 text-[10px]',
          )}
        >
          Book Sellers{variant === 'desktop' || variant === 'footer' ? ' · Vaduj' : ''}
        </span>
      </span>
    </span>
  )
}
