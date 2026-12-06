import { Link, useNavigate } from 'react-router-dom'
import { Heart, Plus } from 'lucide-react'
import { clsx } from 'clsx'
import type { Product } from '../../lib/types'
import { productText } from '../../lib/i18n'
import { useAppStore, useT, useUI } from '../../store/useStore'
import { wcAddToCart } from '../../lib/woocommerce'
import Price from '../ui/Price'
import Stars from '../ui/Stars'

interface ProductCardProps {
  product: Product
  /** `large` is used for the 2×2 hero slots in the asymmetric Best Sellers grid. */
  size?: 'default' | 'large' | 'compact'
  className?: string
}

export default function ProductCard({ product, size = 'default', className }: ProductCardProps) {
  const lang = useAppStore((s) => s.lang)
  const wishlist = useAppStore((s) => s.wishlist)
  const toggleWishlist = useAppStore((s) => s.toggleWishlist)
  const addToCart = useAppStore((s) => s.addToCart)
  const pushToast = useUI((s) => s.pushToast)
  const t = useT()
  const navigate = useNavigate()
  const text = productText(product, lang)
  const saved = wishlist.includes(product.id)
  const discount = product.compareAtUSD
    ? Math.round(((product.compareAtUSD - product.priceUSD) / product.compareAtUSD) * 100)
    : 0
  const needsChoice = Boolean(
    product.sizes?.length || product.colors?.length || product.wcType === 'variable',
  )

  const quickAdd = () => {
    if (needsChoice) {
      navigate(`/product/${product.slug}`)
      return
    }
    addToCart(product.id, 1)
    void wcAddToCart(product, 1)
    pushToast(`${text.name} · ${t('misc.added')}`)
  }

  return (
    <article
      className={clsx(
        'group flex h-full flex-col overflow-hidden rounded-[16px] border border-black/5 bg-white shadow-card transition-shadow duration-500 hover:shadow-soft sm:rounded-[20px]',
        className,
      )}
    >
      <div className="relative w-full overflow-hidden bg-sand">
        <Link
          to={`/product/${product.slug}`}
          className={clsx('block w-full', size === 'large' ? 'aspect-[4/5] sm:aspect-[16/11]' : 'aspect-[4/5]')}
          aria-label={text.name}
        >
          <img
            src={product.images[0]}
            alt={text.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-silk group-hover:scale-[1.04]"
          />
        </Link>

        <div className="pointer-events-none absolute start-2.5 top-2.5 flex flex-col items-start gap-1">
          {discount > 0 && (
            <span className="rounded-full bg-ink px-2 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.1em] text-ivory">
              −{discount}%
            </span>
          )}
          {product.tags.includes('new') && (
            <span className="rounded-full bg-white/90 px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.12em] text-ink backdrop-blur">
              {t('common.new')}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={t('common.wishlist')}
          aria-pressed={saved}
          className={clsx(
            'absolute end-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/60 backdrop-blur transition-all duration-300 sm:end-2.5 sm:top-2.5 sm:h-8 sm:w-8',
            saved ? 'bg-ink text-gold' : 'bg-white/85 text-ink hover:bg-white',
          )}
        >
          <Heart size={13} strokeWidth={2} className={saved ? 'fill-gold' : ''} />
        </button>
      </div>

      <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-2 sm:px-3 sm:pb-3 sm:pt-2.5">
        <h3
          className={clsx(
            'line-clamp-1 font-semibold leading-snug text-ink',
            size === 'large' ? 'text-[14.5px]' : 'text-[11.5px] sm:text-[13px]',
          )}
        >
          <Link to={`/product/${product.slug}`} className="hover:text-gold-deep">
            {text.name}
          </Link>
        </h3>

        {text.blurb && (
          <p className="mt-0.5 line-clamp-1 text-[9.5px] leading-tight text-ink-faint sm:text-[10.5px]">
            {text.blurb}
          </p>
        )}

        <div className="mt-1 flex min-w-0 items-center">
          <Stars rating={product.rating} count={product.reviews} size={9} showRating={false} />
        </div>

        <div className="mt-auto flex items-end justify-between gap-1.5 pt-1.5 sm:gap-2 sm:pt-2">
          <div className="flex min-w-0 flex-col leading-none">
            {product.compareAtUSD && (
              <Price usd={product.compareAtUSD} strike className="mb-0.5 text-[9px] sm:text-[10px]" />
            )}
            <Price
              usd={product.priceUSD}
              className={size === 'large' ? 'text-[15px]' : 'text-[12px] sm:text-[13px]'}
            />
          </div>
          <button
            type="button"
            onClick={quickAdd}
            aria-label={t('common.addToCart')}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-ink transition-all duration-300 hover:bg-gold-deep hover:shadow-gold active:scale-95 sm:h-8 sm:w-8"
          >
            <Plus size={13} strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </article>
  )
}
