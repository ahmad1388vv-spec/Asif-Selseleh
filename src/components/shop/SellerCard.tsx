import { Link } from 'react-router-dom'
import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import type { Seller } from '../../lib/types'
import { sellerText } from '../../lib/i18n'
import { useAppStore, useT } from '../../store/useStore'
import Stars from '../ui/Stars'

export default function SellerCard({ seller }: { seller: Seller }) {
  const lang = useAppStore((s) => s.lang)
  const t = useT()
  const text = sellerText(seller, lang)

  return (
    <Link
      to={`/sellers/${seller.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-[22px] border border-line bg-white transition-all duration-500 ease-silk hover:-translate-y-1 hover:shadow-soft"
    >
      <div className="relative h-32 overflow-hidden sm:h-36">
        <img
          src={seller.cover}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
        <span className="absolute bottom-3 start-3 flex items-center gap-1.5 rounded-full bg-ivory/90 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
          {seller.city}
        </span>
      </div>

      <div className="relative flex flex-1 flex-col px-4 pb-4 pt-9">
        <span className="absolute -top-6 start-4 h-12 w-12 overflow-hidden rounded-full border-[3px] border-white shadow-card">
          <img src={seller.logo} alt="" loading="lazy" className="h-full w-full object-cover" />
        </span>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-[18px] font-semibold leading-tight text-ink">{text.name}</h3>
          {seller.verified && <BadgeCheck size={15} className="mt-0.5 shrink-0 text-gold-deep" />}
        </div>
        <p className="mt-0.5 line-clamp-1 text-[11.5px] text-ink-muted">{text.tagline}</p>
        <div className="mt-3 flex items-center justify-between">
          <Stars rating={seller.rating} size={11} />
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink transition-colors group-hover:text-gold-deep">
            {t('common.viewStore')}
            <ArrowUpRight size={12} />
          </span>
        </div>
      </div>
    </Link>
  )
}
