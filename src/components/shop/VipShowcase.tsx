import { Link } from 'react-router-dom'
import { ArrowRight, Crown } from 'lucide-react'
import type { Product } from '../../lib/types'
import { useT } from '../../store/useStore'
import VipProductCarousel from '../vip/VipProductCarousel'

/** The dark navy VIP block on the homepage. */
export default function VipShowcase({ products }: { products: Product[] }) {
  const t = useT()

  return (
    <section className="relative mt-14 overflow-hidden rounded-[26px] bg-navy text-ivory sm:rounded-none lg:mt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 -top-24 h-[360px] w-[360px] rounded-full bg-gold/10 blur-3xl"
      />
      <div className="shell relative py-8 lg:py-16">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold text-navy sm:h-11 sm:w-11">
              <Crown size={18} strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-[8.5px] font-bold uppercase tracking-[0.26em] text-gold sm:text-[10px]">
                {t('vip.select')}
              </p>
              <h2 className="mt-1 text-[22px] font-bold leading-none text-ivory sm:text-[30px]">
                {t('vip.title')}
              </h2>
            </div>
          </div>

          <Link
            to="/premium"
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-gold/60 px-3 text-[10.5px] font-semibold text-gold transition-colors hover:bg-gold/10 sm:h-9 sm:px-4 sm:text-[11.5px]"
          >
            {t('common.viewAll')}
            <ArrowRight size={12} className="rtl:rotate-180" />
          </Link>
        </div>

        <VipProductCarousel
          products={products}
          title={t('vip.todayPicks')}
          subtitle={t('vip.pickedCount', { n: products.length })}
          className="mt-6 sm:mt-8"
        />
      </div>
    </section>
  )
}
