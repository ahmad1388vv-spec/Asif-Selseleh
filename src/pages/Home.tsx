import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Globe2, RotateCcw, ShieldCheck } from 'lucide-react'
import HeroSlider from '../components/shop/HeroSlider'
import SearchBar from '../components/shop/SearchBar'
import CategoryRail from '../components/shop/CategoryRail'
import ProductCard from '../components/shop/ProductCard'
import ProductRail from '../components/shop/ProductRail'
import PromoBanner from '../components/shop/PromoBanner'
import VipShowcase from '../components/shop/VipShowcase'
import SellerCard from '../components/shop/SellerCard'
import SectionHeading from '../components/shop/SectionHeading'
import DealsCountdown from '../components/shop/DealsCountdown'
import Reveal from '../components/ui/Reveal'
import { useApprovedProducts, useT } from '../store/useStore'
import { SELLERS } from '../data/sellers'
import { img, PHOTOS } from '../data/images'
import type { Product } from '../lib/types'

const has = (p: Product, tag: string) => p.tags.includes(tag as never)

export default function Home() {
  const t = useT()
  const products = useApprovedProducts()

  const bestTagged = products.filter((p) => has(p, 'best')).slice(0, 8)
  const best = bestTagged.length > 0 ? bestTagged : products.slice(0, 8)
  const fresh = products.filter((p) => has(p, 'new')).slice(0, 4)
  const trending = products.filter((p) => has(p, 'trending')).slice(0, 6)
  const recommended = products.filter((p) => has(p, 'recommended')).slice(0, 4)
  const deals = products.filter((p) => p.compareAtUSD).slice(0, 4)
  const vip = [...products].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews).slice(0, 6)

  return (
    <div>
      {/* 1 · Hero — full-bleed, edge to edge */}
      <HeroSlider />

      {/* 2 · Search — directly below the hero on mobile */}
      <div className="mt-4 lg:hidden">
        <SearchBar />
      </div>

      {/* 3 · Categories — directly below the search */}
      <section className="mt-5 lg:mt-12" aria-label={t('home.catTitle')}>
        <div className="shell mb-5 hidden items-end justify-between gap-4 lg:flex">
          <div>
            <p className="eyebrow">{t('home.catSub')}</p>
            <h2 className="h-serif mt-1.5 text-[26px] text-ink sm:text-[32px]">{t('home.catTitle')}</h2>
          </div>
          <Link
            to="/products"
            className="hidden shrink-0 items-center gap-1.5 text-[12px] font-semibold text-ink-muted transition-colors hover:text-ink sm:inline-flex"
          >
            {t('common.viewAll')}
            <ArrowUpRight size={13} />
          </Link>
        </div>
        <CategoryRail />
      </section>

      {/* 4 · Products — directly below the categories */}
      <section className="mt-8 lg:mt-16" aria-label={t('home.bestSellers')}>
        <div className="shell">
          <SectionHeading
            eyebrow={t('home.eyebrow')}
            title={t('home.bestSellers')}
            subtitle={t('home.bestSellersSub')}
            viewAllTo="/products?sort=rating"
          />
        </div>
        <div className="mt-4 lg:mt-8">
          <ProductRail products={best} />
        </div>
      </section>

      {/* 5 · Promotional banner — directly below the product section */}
      <div className="mt-8 lg:mt-20">
        <PromoBanner />
      </div>

      {/* 5 · Selseleh VIP — directly below the promotional banner */}
      <VipShowcase products={vip} />

      {/* New arrivals */}
      <section className="mt-14 lg:mt-24" aria-label={t('home.newArrivals')}>
        <div className="shell">
          <SectionHeading
            title={t('home.newArrivals')}
            subtitle={t('home.newArrivalsSub')}
            viewAllTo="/products?sort=newest"
          />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:mt-8 lg:grid-cols-4">
            {fresh.map((p, i) => (
              <Reveal key={p.id} delay={i * 50}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trending rail */}
      <section className="mt-14 lg:mt-24" aria-label={t('home.trending')}>
        <div className="shell">
          <SectionHeading
            eyebrow={t('home.trendingSub')}
            title={t('home.trending')}
            viewAllTo="/products?sort=featured"
          />
        </div>
        <div className="mt-6 lg:mt-8">
          <ProductRail products={trending} />
        </div>
      </section>

      {/* Featured sellers */}
      <section className="mt-14 lg:mt-24" aria-label={t('home.featuredSellers')}>
        <div className="shell">
          <SectionHeading
            title={t('home.featuredSellers')}
            subtitle={t('home.featuredSellersSub')}
            viewAllTo="/become-a-seller"
          />
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3">
            {SELLERS.map((s, i) => (
              <Reveal key={s.id} delay={i * 40}>
                <SellerCard seller={s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Exclusive deals */}
      <section className="mt-14 lg:mt-24" aria-label={t('home.exclusiveDeals')}>
        <div className="shell">
          <div className="rounded-[26px] bg-sand/60 p-5 sm:p-8 lg:rounded-[32px] lg:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading title={t('home.exclusiveDeals')} subtitle={t('home.exclusiveDealsSub')} />
              <DealsCountdown />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
              {deals.map((p, i) => (
                <Reveal key={p.id} delay={i * 50}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recommended */}
      <section className="mt-14 lg:mt-24" aria-label={t('home.recommended')}>
        <div className="shell">
          <SectionHeading
            title={t('home.recommended')}
            subtitle={t('home.recommendedSub')}
            viewAllTo="/products"
          />
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-5 lg:mt-8 lg:grid-cols-4">
            {recommended.map((p, i) => (
              <Reveal key={p.id} delay={i * 50}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="mt-14 lg:mt-24">
        <div className="shell grid gap-3 sm:grid-cols-3">
          {[
            { icon: Globe2, title: t('home.trust.ship'), sub: t('home.trust.shipSub') },
            { icon: RotateCcw, title: t('home.trust.returns'), sub: t('home.trust.returnsSub') },
            { icon: ShieldCheck, title: t('home.trust.secure'), sub: t('home.trust.secureSub') },
          ].map(({ icon: Icon, title, sub }) => (
            <div
              key={title}
              className="flex items-start gap-3.5 rounded-2xl border border-line bg-white/70 px-5 py-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-deep">
                <Icon size={18} strokeWidth={1.7} />
              </span>
              <div>
                <p className="text-[13px] font-semibold text-ink">{title}</p>
                <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-muted">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Editorial */}
      <section className="mt-14 lg:mt-24">
        <div className="shell">
          <div className="grid overflow-hidden rounded-[26px] border border-line bg-white lg:grid-cols-2 lg:rounded-[32px]">
            <div className="relative min-h-[260px] lg:min-h-[420px]">
              <img
                src={img(PHOTOS.rugWeave, 1200)}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center gap-4 p-7 sm:p-12 lg:p-16">
              <p className="eyebrow">{t('home.editorial.kicker')}</p>
              <h2 className="h-serif text-[34px] leading-[0.95] text-ink sm:text-[44px]">
                {t('home.editorial.title')}
              </h2>
              <p className="max-w-md text-[13.5px] leading-relaxed text-ink-muted">
                {t('home.editorial.sub')}
              </p>
              <Link to="/blog" className="btn-ghost mt-2 h-11 w-fit px-6 text-[12.5px]">
                {t('home.editorial.cta')}
                <ArrowRight size={14} className="rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mt-14 lg:mt-24">
        <div className="shell grid grid-cols-3 gap-4 rounded-[26px] bg-ink px-6 py-8 text-ivory sm:px-12 sm:py-12">
          {[
            { value: '40+', label: t('home.stats.makers') },
            { value: '27', label: t('home.stats.countries') },
            { value: '18k', label: t('home.stats.orders') },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-[32px] font-medium leading-none text-gold sm:text-[48px]">
                {s.value}
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-ivory/60 sm:text-[11px]">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
