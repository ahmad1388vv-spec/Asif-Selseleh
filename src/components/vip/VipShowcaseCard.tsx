import { Link, useNavigate } from 'react-router-dom'
import { Crown, Heart, Plus, ShieldCheck, Truck } from 'lucide-react'
import { clsx } from 'clsx'
import type { Product } from '../../lib/types'
import { productText } from '../../lib/i18n'
import { useAppStore, useT, useUI } from '../../store/useStore'
import { wcAddToCart } from '../../lib/woocommerce'
import Price from '../ui/Price'

/** Light product card used inside the dark VIP showcase block. */
export default function VipShowcaseCard({ product }: { product: Product }) {
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const wishlist = useAppStore((s) => s.wishlist)
  const toggleWishlist = useAppStore((s) => s.toggleWishlist)
  const addToCart = useAppStore((s) => s.addToCart)
  const pushToast = useUI((s) => s.pushToast)
  const navigate = useNavigate()
  const text = productText(product, lang)
  const saved = wishlist.includes(product.id)
  const inStock = product.stock > 0
  const needsChoice = Boolean(
    product.sizes?.length || product.colors?.length || product.wcType === 'variable',
  )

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
    <article className="group flex h-full flex-col overflow-hidden rounded-[18px] bg-gradient-to-b from-[#FBEFE2] to-[#FDF6EE] text-navy shadow-[0_18px_40px_-24px_rgba(0,0,0,0.55)]">
      <div className="relative aspect-square w-full overflow-hidden">
        <Link to={`/product/${product.slug}`} className="absolute inset-0 block" aria-label={text.name}>
          <img
            src={product.images[0]}
            alt={text.name}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-contain p-3 transition-transform duration-[900ms] ease-silk group-hover:scale-[1.03]"
          />
        </Link>

        <span className="absolute start-2 top-2 inline-flex items-center gap-1 rounded-full bg-gold px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.12em] text-navy">
          <Crown size={9} strokeWidth={2.4} />
          {t('vip.badge')}
        </span>

        <span
          className={clsx(
            'absolute bottom-2 start-2 inline-flex items-center gap-1 text-[9px] font-semibold',
            inStock ? 'text-emerald-600' : 'text-red-500',
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {inStock ? t('vip.inStock') : t('vip.outStock')}
        </span>

        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={t('common.wishlist')}
          aria-pressed={saved}
          className={clsx(
            'absolute bottom-2 end-2 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-[0_2px_10px_-4px_rgba(0,0,0,0.35)] transition-colors',
            saved ? 'text-gold-deep' : 'text-ink/60 hover:text-ink',
          )}
        >
          <Heart size={13} strokeWidth={2} className={saved ? 'fill-gold-deep' : ''} />
        </button>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[8.5px] font-semibold text-emerald-700">
          <span className="inline-flex items-center gap-0.5">
            <ShieldCheck size={10} strokeWidth={2} />
            {t('vip.warranty')}
          </span>
          <span className="inline-flex items-center gap-0.5">
            <Truck size={10} strokeWidth={2} />
            {t('vip.freeShip')}
          </span>
        </div>

        <h3 className="mt-1.5 line-clamp-1 text-[11px] font-semibold leading-snug text-navy">
          <Link to={`/product/${product.slug}`} className="hover:text-gold-deep">
            {text.name}
          </Link>
        </h3>

        <div className="mt-auto flex items-center justify-between gap-1.5 pt-2">
          <Price usd={product.priceUSD} className="text-[15px] text-navy" />
          <button
            type="button"
            onClick={add}
            aria-label={t('common.addToCart')}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy text-ivory transition-all duration-300 hover:bg-ink active:scale-95"
          >
            <Plus size={15} strokeWidth={2.4} />
          </button>
        </div>
      </div>
    </article>
  )
}
