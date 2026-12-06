import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight, Crown } from 'lucide-react'
import { clsx } from 'clsx'
import type { Product } from '../../lib/types'
import { dirOf } from '../../lib/i18n'
import { useAppStore, useT } from '../../store/useStore'
import VipShowcaseCard from '../vip/VipShowcaseCard'

const GAP = 12
const AUTOPLAY_MS = 5000

/** The dark navy VIP block on the homepage. */
export default function VipShowcase({ products }: { products: Product[] }) {
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const dir = dirOf(lang)
  const ref = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState(0)
  const [pages, setPages] = useState(1)

  const metrics = useCallback(() => {
    const el = ref.current
    if (!el) return null
    const card = el.firstElementChild as HTMLElement | null
    const step = card ? card.offsetWidth + GAP : el.clientWidth
    const perView = Math.max(1, Math.round((el.clientWidth + GAP) / step))
    return { el, step, perView }
  }, [])

  const sync = useCallback(() => {
    const m = metrics()
    if (!m) return
    const total = Math.max(1, Math.ceil(products.length / m.perView))
    const max = m.el.scrollWidth - m.el.clientWidth
    const pos = Math.abs(m.el.scrollLeft)
    let index = 0
    let closest = Infinity
    for (let i = 0; i < total; i++) {
      const distance = Math.abs(Math.min(max, m.step * m.perView * i) - pos)
      if (distance < closest) {
        closest = distance
        index = i
      }
    }
    setPages(total)
    setPage(index)
  }, [metrics, products.length])

  const goTo = (index: number) => {
    const m = metrics()
    if (!m) return
    const max = m.el.scrollWidth - m.el.clientWidth
    const target = Math.min(max, m.step * m.perView * index)
    m.el.scrollTo({ left: dir === 'rtl' ? -target : target, behavior: 'smooth' })
  }

  const nudge = (direction: 1 | -1) => {
    const m = metrics()
    if (!m) return
    const forward = dir === 'rtl' ? -1 : 1
    m.el.scrollBy({ left: forward * direction * m.step * m.perView, behavior: 'smooth' })
  }

  useEffect(() => {
    sync()
    window.addEventListener('resize', sync)
    return () => window.removeEventListener('resize', sync)
  }, [sync])

  // Advance one page every five seconds and wrap back to the first page.
  useEffect(() => {
    if (products.length === 0) return
    const id = window.setInterval(() => {
      const m = metrics()
      if (!m) return
      const max = m.el.scrollWidth - m.el.clientWidth
      if (max <= 0) return
      if (Math.abs(m.el.scrollLeft) >= max - 8) {
        m.el.scrollTo({ left: 0, behavior: 'smooth' })
      } else {
        const forward = dir === 'rtl' ? -1 : 1
        m.el.scrollBy({ left: forward * m.step * m.perView, behavior: 'smooth' })
      }
    }, AUTOPLAY_MS)
    return () => window.clearInterval(id)
  }, [dir, metrics, products.length])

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

        <div className="mt-6 flex items-end justify-between gap-3 sm:mt-8">
          <div>
            <h3 className="text-[14px] font-bold leading-none text-ivory sm:text-[16px]">
              {t('vip.todayPicks')}
            </h3>
            <p className="mt-1 text-[9.5px] text-ivory/45 sm:text-[10.5px]">
              {t('vip.pickedCount', { n: products.length })}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => nudge(-1)}
              aria-label={t('vip.scrollPrev')}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <ChevronLeft size={14} className="rtl:rotate-180" />
            </button>
            <button
              onClick={() => nudge(1)}
              aria-label={t('vip.scrollNext')}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-ivory/20 text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              <ChevronRight size={14} className="rtl:rotate-180" />
            </button>
          </div>
        </div>

        <div ref={ref} onScroll={sync} className="rail mt-4 gap-3 pb-1">
          {products.map((p) => (
            <div
              key={p.id}
              className="w-[calc(50%-6px)] shrink-0 snap-start sm:w-[220px] lg:w-[240px]"
            >
              <VipShowcaseCard product={p} />
            </div>
          ))}
        </div>

        {pages > 1 && (
          <div className="mt-5 flex items-center justify-center gap-2">
            {Array.from({ length: pages }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Page ${i + 1}`}
                aria-current={i === page}
                className={clsx(
                  'h-1.5 rounded-full transition-all duration-500',
                  i === page ? 'w-6 bg-gold' : 'w-1.5 bg-ivory/30 hover:bg-ivory/60',
                )}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
