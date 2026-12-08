import { Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { useCart } from '@/context/useCart'
import { useWishlist } from '@/context/useWishlist'
import { cn, formatCurrency } from '@/lib/utils'
import type { Book, BookCondition } from '@/types/domain'

const CONDITION_LABEL: Record<BookCondition, string> = {
  new: 'New',
  like_new: 'Like New',
  very_good: 'Very Good',
  good: 'Good',
  acceptable: 'Acceptable',
}

interface BookCardProps {
  book: Book
  compact?: boolean
  className?: string
}

/**
 * Pure White + Deep Wine & Marigold Book Card:
 * Crisp white card surface, warm off-white cover tray, 3:4 proportions,
 * second-hand condition badges, wishlist toggle, and Add to Cart pill.
 */
export function BookCard({ book, compact = false, className }: BookCardProps) {
  const { addItem } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()
  const wishlisted = isWishlisted(book.id)
  const inStock = book.availableQuantity > 0

  const handleAdd = () => {
    if (!inStock) return
    addItem(book, 1)
    toast.success(`Added "${book.title}" to cart`)
  }

  return (
    <article
      className={cn(
        'group flex flex-col justify-between rounded-xl border border-stone bg-white p-3.5 transition-all duration-300 hover:border-stone-strong hover:shadow-[0_14px_34px_-18px_rgba(120,29,43,0.16)] sm:p-4',
        className,
      )}
    >
      <div>
        <div className="relative mb-4 overflow-hidden rounded-lg bg-offwhite">
          <Link
            to={`/books/${book.slug}`}
            className="flex aspect-[3/4] w-full items-center justify-center p-4 sm:p-5"
          >
            {book.coverUrl ? (
              <img
                src={book.coverUrl}
                alt={book.title}
                loading="lazy"
                width={300}
                height={400}
                className="h-full w-auto max-w-full rounded-xs object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03] book-cover-shadow"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center rounded-md border border-stone bg-white p-4 text-center">
                <span className="mb-2 h-px w-8 bg-marigold" aria-hidden="true" />
                <p className="font-serif text-base font-medium leading-snug text-charcoal line-clamp-3">
                  {book.title}
                </p>
                {book.authorName ? (
                  <p className="mt-2 text-xs text-warm-grey">{book.authorName}</p>
                ) : null}
              </div>
            )}
          </Link>

          <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col gap-1">
            {book.isSecondHand ? (
              <Badge variant="marigold">{CONDITION_LABEL[book.condition]}</Badge>
            ) : null}
            {book.discountPercentage > 0 && !book.isSecondHand ? (
              <Badge variant="default">{book.discountPercentage}% Off</Badge>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => void toggleWishlist(book.id, book.title)}
            aria-label={wishlisted ? `Remove ${book.title} from wishlist` : `Save ${book.title} to wishlist`}
            aria-pressed={wishlisted}
            className={cn(
              'absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer',
              wishlisted
                ? 'border-wine bg-wine text-white'
                : 'border-stone bg-white/95 text-charcoal hover:border-wine hover:text-wine',
            )}
          >
            <Heart className={cn('h-4 w-4', wishlisted && 'fill-current')} />
          </button>
        </div>

        <div className="space-y-1">
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-grey">
            {book.categoryName}
            {!compact && book.language && book.language !== 'N/A' ? ` · ${book.language}` : ''}
          </p>
          <h3 className="font-serif text-base font-medium leading-snug text-charcoal sm:text-[17px]">
            <Link
              to={`/books/${book.slug}`}
              className="line-clamp-2 transition-colors hover:text-wine"
            >
              {book.title}
            </Link>
          </h3>
          {book.authorName ? (
            <p className="line-clamp-1 text-xs font-medium text-charcoal/80">{book.authorName}</p>
          ) : null}
          {!compact && book.publisherName ? (
            <p className="line-clamp-1 text-xs text-warm-grey">{book.publisherName}</p>
          ) : null}
        </div>
      </div>

      <div className="mt-4 border-t border-stone pt-3">
        <div className="flex items-baseline justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-1.5">
            <span className="text-base font-semibold text-charcoal">
              {formatCurrency(book.sellingPrice)}
            </span>
            {book.mrp > book.sellingPrice ? (
              <span className="text-xs text-muted-grey line-through">
                {formatCurrency(book.mrp)}
              </span>
            ) : null}
          </div>
          <span
            className={cn(
              'text-[11px] font-medium',
              inStock ? 'text-marigold-ink' : 'text-wine',
            )}
          >
            {inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <button
          type="button"
          disabled={!inStock}
          onClick={handleAdd}
          className={cn(
            'mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-full text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer active:scale-[0.98]',
            inStock
              ? 'bg-wine text-white hover:bg-wine-hover'
              : 'bg-soft-tint text-muted-grey cursor-not-allowed',
          )}
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>{inStock ? 'Add to Cart' : 'Unavailable'}</span>
        </button>
      </div>
    </article>
  )
}
