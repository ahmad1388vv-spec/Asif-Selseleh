import { Link, Navigate, useParams } from 'react-router-dom'
import { BadgeCheck, MapPin } from 'lucide-react'
import ProductGrid from '../components/shop/ProductGrid'
import { useApprovedProducts, useAppStore, useT } from '../store/useStore'
import { SELLERS } from '../data/sellers'
import { sellerText } from '../lib/i18n'
import Stars from '../components/ui/Stars'

export default function SellerStore() {
  const { slug } = useParams()
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const seller = SELLERS.find((s) => s.slug === slug)
  const products = useApprovedProducts()

  if (!seller) return <Navigate to="/products" replace />

  const text = sellerText(seller, lang)
  const own = products.filter((p) => p.sellerId === seller.id)

  return (
    <div className="pb-10">
      <div className="relative h-[240px] overflow-hidden sm:h-[320px]">
        <img src={seller.cover} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/30 to-ink/10" />
        <div className="shell absolute inset-x-0 bottom-0 pb-6">
          <div className="flex flex-wrap items-end gap-4">
            <img
              src={seller.logo}
              alt=""
              className="h-16 w-16 rounded-full border-[3px] border-ivory object-cover sm:h-20 sm:w-20"
            />
            <div className="min-w-0 flex-1 text-ivory">
              <div className="flex items-center gap-2">
                <h1 className="h-serif text-[30px] leading-none sm:text-[40px]">{text.name}</h1>
                {seller.verified && <BadgeCheck size={18} className="text-gold" />}
              </div>
              <p className="mt-1.5 flex flex-wrap items-center gap-3 text-[11.5px] text-ivory/70">
                <span className="inline-flex items-center gap-1">
                  <MapPin size={11} /> {text.city}
                </span>
                <span>· {t('product.sellerSince', { y: seller.since })}</span>
                <span className="inline-flex items-center gap-1">
                  · <Stars rating={seller.rating} size={10} />
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="shell mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="max-w-lg text-[13px] text-ink-muted">{text.tagline}</p>
        <Link to="/products" className="text-[11.5px] font-medium text-gold-deep hover:text-ink">
          {t('product.backToProducts')}
        </Link>
      </div>

      <div className="shell mt-6">
        {own.length > 0 ? (
          <ProductGrid products={own} />
        ) : (
          <p className="rounded-2xl border border-dashed border-ink/15 bg-white/60 px-6 py-16 text-center text-[13px] text-ink-muted">
            {t('sellerDash.none')}
          </p>
        )}
      </div>
    </div>
  )
}
