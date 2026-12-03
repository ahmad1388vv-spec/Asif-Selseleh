import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import { clsx } from 'clsx'
import PageHeader from '../components/ui/PageHeader'
import ProductGrid from '../components/shop/ProductGrid'
import CategoryRail from '../components/shop/CategoryRail'
import { useApprovedProducts, useT } from '../store/useStore'
import { CATEGORIES } from '../data/categories'
import { productText } from '../lib/i18n'
import { useAppStore } from '../store/useStore'
import type { CategoryId } from '../lib/types'

const SORTS = ['featured', 'priceAsc', 'priceDesc', 'rating', 'newest'] as const

export default function Products() {
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const products = useApprovedProducts()
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)

  const q = (params.get('q') ?? '').toLowerCase()
  const category = params.get('category') ?? ''
  const sort = (params.get('sort') ?? 'featured') as (typeof SORTS)[number]
  const maxPrice = Number(params.get('max') ?? 2500)

  const filtered = useMemo(() => {
    const list = products.filter((p) => {
      const text = productText(p, lang)
      const matchesQuery =
        !q ||
        text.name.toLowerCase().includes(q) ||
        text.blurb.toLowerCase().includes(q) ||
        p.category.includes(q)
      const matchesCategory = !category || p.category === category
      const matchesPrice = p.priceUSD <= maxPrice
      return matchesQuery && matchesCategory && matchesPrice
    })
    switch (sort) {
      case 'priceAsc':
        return [...list].sort((a, b) => a.priceUSD - b.priceUSD)
      case 'priceDesc':
        return [...list].sort((a, b) => b.priceUSD - a.priceUSD)
      case 'rating':
        return [...list].sort((a, b) => b.rating - a.rating)
      case 'newest':
        return [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      default:
        return list
    }
  }, [products, q, category, maxPrice, sort, lang])

  const patch = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const activeFilters = [category && t(CATEGORIES.find((c) => c.id === category)?.labelKey ?? ''), q && `“${q}”`].filter(
    Boolean,
  )

  return (
    <div className="pb-4">
      <PageHeader
        eyebrow={t('top.curated')}
        title={t('nav.products')}
        subtitle={t('home.bestSellersSub')}
      />

      <div className="mt-7 lg:mt-10">
        <CategoryRail active={category} />
      </div>

      <div className="shell mt-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="tabular text-[12px] font-medium text-ink-muted">
            {t('common.results', { n: filtered.length })}
          </span>
          {activeFilters.map((f, i) => (
            <span
              key={i}
              className="rounded-full bg-sand px-3 py-1 text-[11px] font-medium text-ink-muted"
            >
              {f}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setFiltersOpen((v) => !v)}
            className="flex h-9 items-center gap-2 rounded-full border border-ink/12 bg-white px-4 text-[12px] font-medium text-ink lg:hidden"
          >
            <SlidersHorizontal size={13} /> {t('common.filters')}
          </button>
          <label className="flex items-center gap-2 text-[11.5px] text-ink-muted">
            <span className="hidden sm:inline">{t('common.sortBy')}</span>
            <select
              value={sort}
              onChange={(e) => patch('sort', e.target.value)}
              className="h-9 rounded-full border border-ink/12 bg-white px-3 pe-7 text-[12px] font-medium text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              {SORTS.map((s) => (
                <option key={s} value={s}>
                  {t(`sort.${s}`)}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="shell mt-6 flex gap-8">
        <aside
          className={clsx(
            'w-full shrink-0 lg:block lg:w-56',
            filtersOpen ? 'block' : 'hidden',
          )}
        >
          <div className="space-y-6 rounded-2xl border border-line bg-white p-5">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-faint">
                {t('common.filters')}
              </p>
              <button
                onClick={() => setParams(new URLSearchParams(), { replace: true })}
                className="text-[11px] font-medium text-gold-deep hover:text-ink"
              >
                {t('common.reset')}
              </button>
            </div>

            <div>
              <p className="mb-2.5 text-[12px] font-semibold text-ink">{t('home.catTitle')}</p>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => patch('category', '')}
                  className={clsx(
                    'rounded-full px-3 py-1.5 text-[11.5px] font-medium transition-colors',
                    !category ? 'bg-ink text-ivory' : 'bg-sand/70 text-ink-muted hover:bg-sand',
                  )}
                >
                  {t('common.viewAll')}
                </button>
                {CATEGORIES.filter((c) => c.id !== 'offers').map((c) => (
                  <button
                    key={c.id}
                    onClick={() => patch('category', c.id as CategoryId)}
                    className={clsx(
                      'rounded-full px-3 py-1.5 text-[11.5px] font-medium transition-colors',
                      category === c.id ? 'bg-ink text-ivory' : 'bg-sand/70 text-ink-muted hover:bg-sand',
                    )}
                  >
                    {t(c.labelKey)}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[12px] font-semibold text-ink">{t('common.sortBy')}</p>
                <span className="tabular text-[11px] text-ink-muted">≤ ${maxPrice}</span>
              </div>
              <input
                type="range"
                min={20}
                max={2500}
                step={20}
                value={maxPrice}
                onChange={(e) => patch('max', e.target.value)}
                className="w-full"
                aria-label="Maximum price"
              />
            </div>

            {q && (
              <button
                onClick={() => patch('q', '')}
                className="flex items-center gap-1.5 text-[11.5px] text-ink-muted hover:text-ink"
              >
                <X size={12} /> {q}
              </button>
            )}
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          {filtered.length > 0 ? (
            <ProductGrid products={filtered} />
          ) : (
            <div className="rounded-2xl border border-dashed border-ink/15 bg-white/60 px-6 py-20 text-center">
              <p className="font-display text-[24px] text-ink">{t('common.noResults')}</p>
              <button
                onClick={() => setParams(new URLSearchParams(), { replace: true })}
                className="btn-ghost mt-5 h-10 px-5 text-[12px]"
              >
                {t('common.reset')}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
