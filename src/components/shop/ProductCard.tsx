import { Link, useNavigate } from 'react-router-dom'
import { Heart, Plus } from 'lucide-react'
import { clsx } from 'clsx'
import type { Product } from '../../lib/types'
import { productText } from '../../lib/i18n'
import { useAppStore, useT, useUI } from '../../store/useStore'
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
  const needsChoice = Boolean(product.sizes?.length || product.colors?.length)

  const quickAdd = () => {
    if (needsChoice) {
      navigate(`/product/${product.slug}`)
      return
    }
    addToCart(product.id, 1)
    pushToast(`${text.name} · ${t('misc.added')}`)
  }

  return (
    <article className={clsx('group relative', className)}>
      <div
        className={clsx(
          'relative overflow-hidden rounded-[22px] bg-sand',
          size === 'large' ? 'aspect-[4/5] sm:aspect-[16/11]' : 'aspect-[4/5]',
        )}
      >
        <Link to={`/product/${product.slug}`} className="absolute inset-0 block" aria-label={text.name}>
          <img
            src={product.images[0]}
            alt={text.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-silk group-hover:scale-[1.05]"
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          )}
        </Link>

        <div className="pointer-events-none absolute start-3 top-3 flex flex-col items-start gap-1.5">
          {discount > 0 && (
            <span className="rounded-full bg-ink px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-ivory">
              −{discount}%
            </span>
          )}
          {product.tags.includes('new') && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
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
            'absolute end-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/60 backdrop-blur transition-all duration-300',
            saved ? 'bg-ink text-gold' : 'bg-white/80 text-ink hover:bg-white',
          )}
        >
          <Heart size={14} strokeWidth={2} className={saved ? 'fill-gold' : ''} />
        </button>

        <div className="absolute inset-x-3 bottom-3 hidden translate-y-3 opacity-0 transition-all duration-500 ease-silk group-hover:translate-y-0 group-hover:opacity-100 sm:block">
          <button
            type="button"
            onClick={quickAdd}
            className="flex h-10 w-full items-center justify-center gap-1.5 rounded-full bg-white/95 text-[12px] font-semibold text-ink shadow-soft backdrop-blur transition-colors hover:bg-gold"
          >
            {needsChoice ? t('common.addToCart') : t('common.quickAdd')}
          </button>
        </div>
      </div>

      <div className="mt-3 px-0.5">
        <div className="flex items-start justify-between gap-2">
          <h3
            className={clsx(
              'line-clamp-1 font-semibold text-ink',
              size === 'large' ? 'text-[15px]' : 'text-[13.5px]',
            )}
          >
            <Link to={`/product/${product.slug}`} className="hover:text-gold-deep">
              {text.name}
            </Link>
          </h3>
          <Stars rating={product.rating} className="shrink-0" size={11} />
        </div>
        <p className="mt-0.5 line-clamp-1 text-[11.5px] text-ink-muted">{text.blurb}</p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <Price usd={product.priceUSD} className={size === 'large' ? 'text-[16px]' : 'text-[14px]'} />
            {product.compareAtUSD && (
              <Price usd={product.compareAtUSD} strike className="text-[11.5px]" />
            )}
          </div>
          <button
            type="button"
            onClick={quickAdd}
            aria-label={t('common.addToCart')}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold text-ink transition-all duration-300 hover:bg-gold-deep hover:shadow-gold active:scale-95"
          >
            <Plus size={15} strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </article>
  )
}
