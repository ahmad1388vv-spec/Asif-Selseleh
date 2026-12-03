import PageHeader from '../components/ui/PageHeader'
import ProductGrid from '../components/shop/ProductGrid'
import DealsCountdown from '../components/shop/DealsCountdown'
import { useApprovedProducts, useT } from '../store/useStore'

export default function Deals() {
  const t = useT()
  const products = useApprovedProducts()
  const deals = products
    .filter((p) => p.compareAtUSD)
    .sort((a, b) => {
      const da = (a.compareAtUSD! - a.priceUSD) / a.compareAtUSD!
      const db = (b.compareAtUSD! - b.priceUSD) / b.compareAtUSD!
      return db - da
    })

  return (
    <div className="pb-10">
      <PageHeader eyebrow={t('home.promo.kicker')} title={t('deals.title')} subtitle={t('deals.sub')} />

      <div className="shell mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/30 bg-gold/10 px-5 py-4">
        <p className="text-[12.5px] font-medium text-ink">{t('home.exclusiveDealsSub')}</p>
        <DealsCountdown />
      </div>

      <div className="shell mt-8">
        <ProductGrid products={deals} />
      </div>
    </div>
  )
}
