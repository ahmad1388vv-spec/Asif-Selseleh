import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Minus, Plus, ShieldCheck, Tag, Trash2, Truck } from 'lucide-react'
import { useAppStore, useT } from '../store/useStore'
import { productText } from '../lib/i18n'
import { FREE_SHIPPING_USD, PROMO_CODES, shippingFor, useCartDetails } from '../lib/cart'
import Price from '../components/ui/Price'
import PageHeader from '../components/ui/PageHeader'
import { img, PHOTOS } from '../data/images'

export default function Cart() {
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const setQty = useAppStore((s) => s.setQty)
  const removeLine = useAppStore((s) => s.removeLine)
  const { lines, subtotal, count } = useCartDetails()
  const navigate = useNavigate()
  const [promo, setPromo] = useState('')
  const [applied, setApplied] = useState<{ code: string; rate: number } | null>(null)
  const [error, setError] = useState('')

  const discountRate = applied?.rate ?? 0
  const discount = subtotal * discountRate
  const shipping = shippingFor(subtotal - discount)
  const total = Math.max(0, subtotal - discount) + shipping
  const remaining = Math.max(0, FREE_SHIPPING_USD - subtotal)

  if (lines.length === 0) {
    return (
      <div>
        <PageHeader title={t('cart.title')} />
        <div className="shell mt-8">
          <div className="grid overflow-hidden rounded-[26px] border border-line bg-white lg:grid-cols-2">
            <div className="flex flex-col justify-center gap-4 p-8 sm:p-14">
              <h2 className="h-serif text-[32px] text-ink sm:text-[40px]">{t('cart.empty')}</h2>
              <p className="max-w-sm text-[13px] leading-relaxed text-ink-muted">{t('cart.emptySub')}</p>
              <Link to="/products" className="btn-ink mt-2 h-11 w-fit px-6 text-[12.5px]">
                {t('home.shopNow')} <ArrowRight size={14} className="rtl:rotate-180" />
              </Link>
            </div>
            <div className="relative min-h-[240px]">
              <img src={img(PHOTOS.bagBrown, 1200)} alt="" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <PageHeader
        eyebrow={t('cart.secure')}
        title={t('cart.title')}
        subtitle={count === 1 ? t('common.item') : t('common.results', { n: count })}
      />

      <div className="shell mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
        <div>
          {remaining > 0 ? (
            <div className="mb-4 flex flex-wrap items-center gap-1.5 rounded-2xl border border-gold/30 bg-gold/10 px-4 py-3 text-[12px] text-ink">
              <Truck size={14} className="me-1 text-gold-deep" />
              {t('cart.freeShipHint')} <Price usd={remaining} className="text-[12px]" />
            </div>
          ) : (
            <div className="mb-4 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[12px] text-emerald-900">
              <Truck size={14} className="me-2 inline" />
              {t('cart.freeShip')}
            </div>
          )}

          <ul className="divide-y divide-line rounded-[22px] border border-line bg-white">
            {lines.map((line) => {
              const text = productText(line.product, lang)
              return (
                <li key={line.id} className="flex gap-4 p-4 sm:p-5">
                  <Link
                    to={`/product/${line.product.slug}`}
                    className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-sand sm:h-28 sm:w-24"
                  >
                    <img src={line.product.images[0]} alt="" className="h-full w-full object-cover" />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          to={`/product/${line.product.slug}`}
                          className="line-clamp-1 text-[13.5px] font-semibold text-ink hover:text-gold-deep"
                        >
                          {text.name}
                        </Link>
                        <p className="mt-0.5 text-[11.5px] text-ink-muted">
                          {[line.size, line.color].filter(Boolean).join(' · ') || text.blurb}
                        </p>
                      </div>
                      <button
                        onClick={() => removeLine(line.id)}
                        aria-label={t('common.remove')}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-faint transition-colors hover:bg-sand hover:text-ink"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div className="mt-auto flex items-end justify-between gap-3 pt-3">
                      <div className="flex h-9 items-center rounded-full border border-ink/12">
                        <button
                          onClick={() => setQty(line.id, line.qty - 1)}
                          aria-label="Decrease"
                          className="flex h-9 w-8 items-center justify-center rounded-s-full hover:bg-sand"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="tabular w-6 text-center text-[12px] font-semibold">{line.qty}</span>
                        <button
                          onClick={() => setQty(line.id, line.qty + 1)}
                          aria-label="Increase"
                          className="flex h-9 w-8 items-center justify-center rounded-e-full hover:bg-sand"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <Price usd={line.product.priceUSD * line.qty} className="text-[15px]" />
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        {/* summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[22px] border border-line bg-white p-5 sm:p-6">
            <h2 className="font-display text-[22px] font-semibold text-ink">{t('cart.summary')}</h2>

            <div className="mt-4 space-y-2.5 text-[12.5px]">
              <div className="flex items-center justify-between text-ink-muted">
                <span>{t('common.subtotal')}</span>
                <Price usd={subtotal} className="text-[13px] text-ink" />
              </div>
              {applied && (
                <div className="flex items-center justify-between text-emerald-700">
                  <span className="flex items-center gap-1.5">
                    <Tag size={12} /> {applied.code}
                  </span>
                  <span className="tabular">−{Math.round(applied.rate * 100)}%</span>
                </div>
              )}
              <div className="flex items-center justify-between text-ink-muted">
                <span>{t('common.shipping')}</span>
                {shipping === 0 ? (
                  <span className="font-semibold text-emerald-700">{t('common.free')}</span>
                ) : (
                  <Price usd={shipping} className="text-[13px] text-ink" />
                )}
              </div>
              <div className="flex items-center justify-between border-t border-line pt-3 text-ink">
                <span className="text-[13px] font-semibold">{t('common.total')}</span>
                <Price usd={total} className="text-[19px]" showCode />
              </div>
            </div>

            <form
              className="mt-4 flex gap-2"
              onSubmit={(e) => {
                e.preventDefault()
                const code = promo.trim().toUpperCase()
                if (PROMO_CODES[code]) {
                  setApplied({ code, rate: PROMO_CODES[code] })
                  setError('')
                } else {
                  setError(t('cart.promo'))
                }
              }}
            >
              <input
                name="promo"
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder={t('cart.promoPh')}
                className="h-10 min-w-0 flex-1 rounded-full border border-ink/12 bg-ivory px-4 text-[12px] focus:border-gold focus:outline-none"
              />
              <button type="submit" className="btn-quiet h-10 px-4 text-[12px]">
                {t('common.apply')}
              </button>
            </form>
            {error && <p className="mt-2 text-[11px] text-red-600">{error}</p>}

            <button
              onClick={() => navigate('/checkout')}
              className="btn-gold mt-4 h-12 w-full text-[13px]"
            >
              {t('common.checkout')}
              <ArrowRight size={15} className="rtl:rotate-180" />
            </button>
            <Link
              to="/products"
              className="mt-3 block text-center text-[11.5px] font-medium text-ink-muted hover:text-ink"
            >
              {t('common.continueShopping')}
            </Link>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-[10.5px] text-ink-faint">
              <ShieldCheck size={12} /> {t('cart.secure')}
            </p>
          </div>
          <p className="mt-3 px-1 text-[10.5px] leading-relaxed text-ink-faint">{t('cart.note')}</p>
        </aside>
      </div>
    </div>
  )
}
