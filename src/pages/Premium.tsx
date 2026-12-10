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
    <div className="bg-navy pb-16 text-ivory">
      {/* Dark luxury header */}
      <section className="relative overflow-hidden border-b border-gold/15">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-160px] h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-gold/15 blur-3xl"
        />
        <div className="shell relative py-14 text-center sm:py-20">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold sm:h-20 sm:w-20">
            <Crown size={30} strokeWidth={1.5} />
          </span>
          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.32em] text-gold/80">
            {t('vip.page.kicker')}
          </p>
          <h1 className="h-serif mt-3 text-[44px] leading-none text-ivory sm:text-[68px] lg:text-[82px]">
            Selseleh VIP
          </h1>
          <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.3em] text-gold">
            <span className="h-1 w-1 rounded-full bg-gold" />
            {t('vip.select')}
            <span className="h-1 w-1 rounded-full bg-gold" />
          </span>
          <p className="mx-auto mt-6 max-w-2xl text-[13px] leading-relaxed text-ivory/65 sm:text-[14px]">
            {t('vip.page.sub')}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/register"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-gold px-6 text-[12.5px] font-semibold text-navy transition-colors hover:bg-gold-deep"
            >
              {t('vip.join')}
              <ArrowRight size={14} className="rtl:rotate-180" />
            </Link>
            <Link
              to="/products?sort=rating"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-ivory/25 px-6 text-[12.5px] font-medium text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              {t('vip.viewAll')}
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="shell py-12 lg:py-16">
        <h2 className="text-center font-display text-[28px] font-semibold text-ivory sm:text-[34px]">
          {t('vip.benefitsTitle')}
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, sub }) => (
            <div
              key={title}
              className="rounded-[22px] border border-white/10 bg-white/[0.04] p-5 transition-colors duration-300 hover:border-gold/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold">
                <Icon size={18} strokeWidth={1.7} />
              </span>
              <p className="mt-4 text-[13px] font-semibold text-ivory">{t(title)}</p>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-ivory/55">{t(sub)}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {TRUST.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center justify-center gap-2 rounded-full border border-gold/25 bg-gold/[0.06] px-4 py-3 text-[11.5px] font-medium text-gold"
            >
              <Icon size={15} strokeWidth={1.8} />
              {t(label)}
            </div>
          ))}
        </div>
      </section>

      {/* VIP products */}
      <section className="shell pb-12 lg:pb-16">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold/80">
              {t('vip.select')}
            </p>
            <h2 className="h-serif mt-2 text-[32px] text-ivory sm:text-[42px]">{t('vip.showcaseTitle')}</h2>
            <p className="mt-2 max-w-lg text-[12.5px] leading-relaxed text-ivory/60">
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
          className="mt-7"
        />
      </section>
    </div>
  )
}
