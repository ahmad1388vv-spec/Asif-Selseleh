import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Crown } from 'lucide-react'
import type { Product } from '../../lib/types'
import { useT } from '../../store/useStore'
import VipProductCard from '../vip/VipProductCard'

/** The dark navy VIP block on the homepage. */
export default function VipShowcase({ products }: { products: Product[] }) {
  const t = useT()
  const ref = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: 1 | -1) => {
    const el = ref.current
    if (!el) return
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 560), behavior: 'smooth' })
  }

  return (
    <section className="relative mt-14 overflow-hidden bg-navy text-ivory lg:mt-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-24 -top-24 h-[360px] w-[360px] rounded-full bg-gold/10 blur-3xl"
      />
      <div className="shell relative py-12 lg:py-16">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.24em] text-gold">
              <Crown size={11} strokeWidth={2.2} />
              {t('vip.select')}
            </span>
            <h2 className="h-serif mt-4 text-[38px] leading-none text-ivory sm:text-[52px]">
              Selseleh VIP
            </h2>
            <p className="mt-3 max-w-xl text-[12.5px] leading-relaxed text-ivory/65">
              {t('vip.home.sub')}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollBy(-1)}
              aria-label={t('vip.scrollPrev')}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <ChevronLeft size={15} className="rtl:rotate-180" />
            </button>
            <button
              onClick={() => scrollBy(1)}
              aria-label={t('vip.scrollNext')}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <ChevronRight size={15} className="rtl:rotate-180" />
            </button>
            <Link
              to="/premium"
              className="ms-1 inline-flex h-9 items-center gap-1.5 rounded-full bg-gold px-4 text-[11.5px] font-semibold text-navy transition-colors hover:bg-gold-deep"
            >
              {t('vip.viewAll')}
              <ArrowRight size={12} className="rtl:rotate-180" />
            </Link>
          </div>
        </div>

        <div ref={ref} className="rail mt-8 gap-4 pb-2">
          {products.map((p) => (
            <div
              key={p.id}
              className="w-[46vw] max-w-[200px] shrink-0 sm:w-[230px] sm:max-w-none lg:w-[250px]"
            >
              <VipProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
