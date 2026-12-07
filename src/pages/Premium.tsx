import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BadgeCheck,
  Crown,
  Gem,
  Headphones,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react'
import VipProductCarousel from '../components/vip/VipProductCarousel'
import { useApprovedProducts, useT } from '../store/useStore'

const BENEFITS = [
  { icon: Sparkles, title: 'vip.benefit.1.title', sub: 'vip.benefit.1.sub' },
  { icon: Gem, title: 'vip.benefit.2.title', sub: 'vip.benefit.2.sub' },
  { icon: Headphones, title: 'vip.benefit.3.title', sub: 'vip.benefit.3.sub' },
  { icon: Truck, title: 'vip.benefit.4.title', sub: 'vip.benefit.4.sub' },
]

const TRUST = [
  { icon: BadgeCheck, label: 'vip.trust.1' },
  { icon: ShieldCheck, label: 'vip.trust.2' },
  { icon: RotateCcw, label: 'vip.trust.3' },
]

export default function Premium() {
  const t = useT()
  const products = useApprovedProducts()
  const vipProducts = [...products]
    .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    .slice(0, 8)

  return (
    <div className="bg-navy pb-14 text-ivory">
      {/* Minimal header */}
      <section className="shell pb-10 pt-12 text-center sm:pt-16">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
          <Crown size={22} strokeWidth={1.6} />
        </span>
        <p className="mt-5 text-[9.5px] font-semibold uppercase tracking-[0.3em] text-gold/80">
          {t('vip.page.kicker')}
        </p>
        <h1 className="h-serif mt-2 text-[40px] leading-none text-ivory sm:text-[56px]">
          Selseleh VIP
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[12.5px] leading-relaxed text-ivory/60 sm:text-[13.5px]">
          {t('vip.page.sub')}
        </p>
        <div className="mt-6 flex justify-center">
          <Link
            to="/register"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-gold px-5 text-[12px] font-semibold text-navy transition-colors hover:bg-gold-deep"
          >
            {t('vip.join')}
            <ArrowRight size={13} className="rtl:rotate-180" />
          </Link>
        </div>
      </section>

      {/* Benefits — quiet, no cards */}
      <section className="shell border-y border-white/10 py-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, sub }) => (
            <div key={title}>
              <Icon size={17} strokeWidth={1.7} className="text-gold" />
              <p className="mt-2 text-[12px] font-semibold text-ivory">{t(title)}</p>
              <p className="mt-0.5 text-[10.5px] leading-relaxed text-ivory/50">{t(sub)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* VIP products */}
      <section className="shell py-10 lg:py-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold/80">
              {t('vip.select')}
            </p>
            <h2 className="h-serif mt-1.5 text-[30px] text-ivory sm:text-[38px]">
              {t('vip.showcaseTitle')}
            </h2>
            <p className="mt-1.5 max-w-lg text-[12px] leading-relaxed text-ivory/55">
              {t('vip.showcaseSub')}
            </p>
          </div>
          <Link
            to="/products?sort=rating"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-gold/40 px-4 py-2 text-[11.5px] font-semibold text-gold transition-colors hover:bg-gold/10 sm:self-auto"
          >
            {t('vip.viewAll')}
            <ArrowRight size={13} className="rtl:rotate-180" />
          </Link>
        </div>

        <VipProductCarousel
          products={vipProducts}
          title={t('vip.todayPicks')}
          subtitle={t('vip.pickedCount', { n: vipProducts.length })}
          className="mt-6"
        />
      </section>

      {/* Trust — one quiet line */}
      <section className="shell">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-[10.5px] text-ivory/45">
          {TRUST.map(({ icon: Icon, label }) => (
            <span key={label} className="inline-flex items-center gap-1.5">
              <Icon size={12} strokeWidth={1.8} className="text-gold/70" />
              {t(label)}
            </span>
          ))}
        </div>
      </section>
    </div>
  )
}
