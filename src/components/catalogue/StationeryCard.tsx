import { Heart, PackageCheck, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { useCart } from '@/context/useCart'
import { useWishlist } from '@/context/useWishlist'
import { cn, formatCurrency } from '@/lib/utils'
import type { Book } from '@/types/domain'

interface StationeryCardProps {
  item: Book
  className?: string
}

/**
 * Pure White Stationery Card highlighting Brand, Size, Pack Quantity, and Color.
 */
export function StationeryCard({ item, className }: StationeryCardProps) {
  const { addItem } = useCart()
  const { isWishlisted, toggleWishlist } = useWishlist()
  const wishlisted = isWishlisted(item.id)
  const inStock = item.availableQuantity > 0
  const attrs = item.stationeryAttributes

  const handleAdd = () => {
    if (!inStock) return
    addItem(item, 1)
    toast.success(`Added "${item.title}" to cart`)
  }

  return (
    <article
      className={cn(
        'group flex flex-col justify-between rounded-xl border border-stone bg-white p-4 transition-all duration-300 hover:border-stone-strong hover:shadow-[0_14px_34px_-18px_rgba(120,29,43,0.16)]',
        className,
      )}
    >
      <div>
        <div className="relative mb-4 overflow-hidden rounded-lg bg-offwhite">
          <Link to={`/books/${item.slug}`} className="block aspect-[4/3] w-full overflow-hidden">
            <img
              src={item.coverUrl || '/images/cat-stationery.jpg'}
              alt={item.title}
              loading="lazy"
              width={400}
              height={300}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </Link>

          <button
            type="button"
            onClick={() => void toggleWishlist(item.id, item.title)}
            aria-label={wishlisted ? `Remove ${item.title} from wishlist` : `Save ${item.title} to wishlist`}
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

        <div className="space-y-1.5">
          {attrs?.brand ? (
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-wine">
              {attrs.brand}
            </p>
          ) : null}
          <h3 className="font-sans text-base font-semibold leading-snug text-charcoal">
            <Link to={`/books/${item.slug}`} className="transition-colors hover:text-wine">
              {item.title}
            </Link>
          </h3>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {attrs?.packQuantity ? <Badge variant="neutral">{attrs.packQuantity}</Badge> : null}
            {attrs?.size ? <Badge variant="outline">{attrs.size}</Badge> : null}
            {attrs?.color ? <Badge variant="outline">{attrs.color}</Badge> : null}
          </div>
        </div>
      </div>

      <div className="mt-4 border-t border-stone pt-3">
        <div className="flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold text-charcoal">
              {formatCurrency(item.sellingPrice)}
            </span>
            {item.mrp > item.sellingPrice ? (
              <span className="text-xs text-muted-grey line-through">
                {formatCurrency(item.mrp)}
              </span>
            ) : null}
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-marigold-ink">
            <PackageCheck className="h-3.5 w-3.5" />
            {inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        <button
          type="button"
          disabled={!inStock}
          onClick={handleAdd}
          className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-full border border-wine bg-transparent text-xs font-medium text-wine transition-all duration-200 hover:bg-wine hover:text-white cursor-pointer active:scale-[0.98] disabled:opacity-50"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>{inStock ? 'Add Stationery' : 'Unavailable'}</span>
        </button>
      </div>
    </article>
  )
}
