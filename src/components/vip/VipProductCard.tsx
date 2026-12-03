import { Link, useNavigate } from 'react-router-dom'
import { Crown, Plus } from 'lucide-react'
import { clsx } from 'clsx'
import type { Product } from '../../lib/types'
import { productText } from '../../lib/i18n'
import { useAppStore, useT, useUI } from '../../store/useStore'
import { wcAddToCart } from '../../lib/woocommerce'
import Price from '../ui/Price'
import Stars from '../ui/Stars'

/** A VIP product card for the dark navy showcase and the VIP page. */
export default function VipProductCard({ product, className }: { product: Product; className?: string }) {
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const addToCart = useAppStore((s) => s.addToCart)
  const pushToast = useUI((s) => s.pushToast)
  const navigate = useNavigate()
  const text = productText(product, lang)
  const needsChoice = Boolean(
    product.sizes?.length || product.colors?.length || product.wcType === 'variable',
  )

  const stockLabel =
    product.stock <= 0
      ? t('vip.outStock')
      : product.stock <= 10
        ? t('vip.lowStock', { n: product.stock })
        : t('vip.inStock')

  const add = () => {
    if (needsChoice) {
      navigate(`/product/${product.slug}`)
      return
    }
    addToCart(product.id, 1)
    void wcAddToCart(product, 1)
    pushToast(`${text.name} · ${t('misc.added')}`)
  }

  return (
    <article className={clsx('group flex h-full flex-col', className)}>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] border border-gold/25 bg-navy-soft">
        <Link to={`/product/${product.slug}`} className="absolute inset-0 block" aria-label={text.name}>
          <img
            src={product.images[0]}
            alt={text.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-silk group-hover:scale-[1.04]"
          />
        </Link>

        <span className="absolute start-3 top-3 inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.14em] text-navy">
          <Crown size={10} strokeWidth={2.4} />
          {t('vip.badge')}
        </span>

        <button
          type="button"
          onClick={add}
          aria-label={t('common.addToCart')}
          className="absolute bottom-3 end-3 flex h-9 w-9 items-center justify-center rounded-full bg-gold text-navy transition-all duration-300 hover:bg-gold-deep active:scale-95"
        >
          <Plus size={16} strokeWidth={2.4} />
        </button>
      </div>

      <div className="mt-3 flex flex-1 flex-col">
        <h3 className="line-clamp-1 text-[13px] font-semibold text-ivory">
          <Link to={`/product/${product.slug}`} className="hover:text-gold">
            {text.name}
          </Link>
        </h3>
        <div className="mt-1 flex min-w-0 items-center gap-1.5">
          <Stars rating={product.rating} size={10} />
          <span className="truncate text-[10px] text-ivory/45">({product.reviews})</span>
        </div>
        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div className="flex min-w-0 flex-col leading-none">
            {product.compareAtUSD && (
              <Price usd={product.compareAtUSD} strike className="mb-0.5 text-[10px]" />
            )}
            <Price usd={product.priceUSD} className="text-[14px] text-gold" />
          </div>
          <span className="shrink-0 text-[9px] font-medium uppercase tracking-[0.12em] text-ivory/50">
            {stockLabel}
          </span>
        </div>
      </div>
    </article>
  )
}
