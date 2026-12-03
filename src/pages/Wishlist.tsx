import { Link } from 'react-router-dom'
import { ArrowRight, Heart } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import ProductGrid from '../components/shop/ProductGrid'
import { useApprovedProducts, useAppStore, useT } from '../store/useStore'
import { img, PHOTOS } from '../data/images'

export default function Wishlist() {
  const t = useT()
  const wishlist = useAppStore((s) => s.wishlist)
  const products = useApprovedProducts()
  const saved = products.filter((p) => wishlist.includes(p.id))

  return (
    <div className="pb-8">
      <PageHeader
        eyebrow={`${saved.length} ${t('profile.wishlistCount')}`}
        title={t('common.wishlist')}
        subtitle={t('home.recommendedSub')}
      />

      <div className="shell mt-8">
        {saved.length > 0 ? (
          <ProductGrid products={saved} />
        ) : (
          <div className="grid overflow-hidden rounded-[26px] border border-line bg-white lg:grid-cols-2">
            <div className="flex flex-col justify-center gap-4 p-8 sm:p-14">
              <Heart size={26} className="text-gold" />
              <h2 className="h-serif text-[30px] text-ink sm:text-[38px]">{t('common.wishlist')}</h2>
              <p className="max-w-sm text-[13px] leading-relaxed text-ink-muted">{t('cart.emptySub')}</p>
              <Link to="/products" className="btn-ink mt-2 h-11 w-fit px-6 text-[12.5px]">
                {t('home.shopNow')} <ArrowRight size={14} className="rtl:rotate-180" />
              </Link>
            </div>
            <div className="relative min-h-[220px]">
              <img src={img(PHOTOS.jade, 1200)} alt="" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
