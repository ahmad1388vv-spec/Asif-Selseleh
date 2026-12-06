import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ArrowRight, Banknote, Check, CreditCard, Lock, Truck } from 'lucide-react'
import { clsx } from 'clsx'
import PageHeader from '../components/ui/PageHeader'
import Price from '../components/ui/Price'
import { useAppStore, useT } from '../store/useStore'
import { productText } from '../lib/i18n'
import { shippingFor, useCartDetails } from '../lib/cart'

const STEPS = ['checkout.step1', 'checkout.step2', 'checkout.step3']

export default function Checkout() {
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const placeOrder = useAppStore((s) => s.placeOrder)
  const { lines, subtotal } = useCartDetails()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [express, setExpress] = useState(false)
  const [payment, setPayment] = useState<'card' | 'cod'>('card')
  const [busy, setBusy] = useState(false)
  const [placed, setPlaced] = useState(false)
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    city: '',
    country: 'Afghanistan',
    address: '',
    postal: '',
  })

  const shipping = shippingFor(subtotal, express)
  const total = subtotal + shipping

  // The cart empties as soon as the order is placed; do not bounce the shopper
  // back to an empty bag while we hand over to the confirmation screen.
  if (lines.length === 0 && !placed) return <Navigate to="/cart" replace />

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 2) {
      setStep((s) => s + 1)
      return
    }
    setBusy(true)
    setPlaced(true)
    window.setTimeout(() => {
      const order = placeOrder({
        items: lines.map((l) => ({
          productId: l.productId,
          name: productText(l.product, lang).name,
          priceUSD: l.product.priceUSD,
          qty: l.qty,
          image: l.product.images[0],
          size: l.size,
          color: l.color,
        })),
        totalUSD: total,
        city: form.city,
        address: form.address,
        payment: payment === 'card' ? t('checkout.card') : t('checkout.cod'),
      })
      navigate(`/orders?placed=${order.code}`)
    }, 700)
  }

  return (
    <div className="pb-10">
      <PageHeader eyebrow={t('cart.secure')} title={t('checkout.title')} />

      <div className="shell mt-8 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <div>
          {/* stepper */}
          <div className="flex items-center gap-2">
            {STEPS.map((s, i) => (
              <div key={s} className="flex flex-1 items-center gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={clsx(
                      'flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold transition-colors',
                      i < step
                        ? 'bg-gold text-ink'
                        : i === step
                          ? 'bg-ink text-ivory'
                          : 'bg-sand text-ink-faint',
                    )}
                  >
                    {i < step ? <Check size={12} strokeWidth={3} /> : i + 1}
                  </span>
                  <span
                    className={clsx(
                      'hidden text-[11.5px] font-medium sm:block',
                      i === step ? 'text-ink' : 'text-ink-faint',
                    )}
                  >
                    {t(s)}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <span className={clsx('h-px flex-1', i < step ? 'bg-gold' : 'bg-ink/10')} />
                )}
              </div>
            ))}
          </div>

          <form onSubmit={submit} className="mt-6 rounded-[22px] border border-line bg-white p-5 sm:p-7">
            {step === 0 && (
              <div className="space-y-5">
                <h2 className="font-display text-[22px] font-semibold text-ink">{t('checkout.contact')}</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field name="firstName" label={t('checkout.firstName')} value={form.firstName} onChange={set('firstName')} required />
                  <Field name="lastName" label={t('checkout.lastName')} value={form.lastName} onChange={set('lastName')} required />
                  <Field name="email" label={t('common.email')} type="email" value={form.email} onChange={set('email')} required />
                  <Field name="phone" label={t('common.phone')} value={form.phone} onChange={set('phone')} required />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-5">
                <h2 className="font-display text-[22px] font-semibold text-ink">{t('checkout.delivery')}</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field name="city" label={t('common.city')} value={form.city} onChange={set('city')} required />
                  <Field name="country" label={t('checkout.country')} value={form.country} onChange={set('country')} required />
                  <div className="sm:col-span-2">
                    <Field name="address" label={t('checkout.address')} value={form.address} onChange={set('address')} required />
                  </div>
                  <Field name="postal" label={t('checkout.postal')} value={form.postal} onChange={set('postal')} />
                </div>

                <div className="space-y-2 pt-2">
                  {[
                    { id: 'standard', label: t('checkout.standard'), price: shippingFor(subtotal), icon: Truck },
                    { id: 'express', label: t('checkout.express'), price: shippingFor(subtotal, true), icon: ArrowRight },
                  ].map((opt) => {
                    const active = (opt.id === 'express') === express
                    return (
                      <button
                        type="button"
                        key={opt.id}
                        onClick={() => setExpress(opt.id === 'express')}
                        className={clsx(
                          'flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-start transition-all',
                          active ? 'border-gold bg-gold/10' : 'border-ink/10 hover:border-ink/25',
                        )}
                      >
                        <opt.icon size={16} className="text-gold-deep" />
                        <span className="flex-1 text-[12.5px] font-medium text-ink">{opt.label}</span>
                        {opt.price === 0 ? (
                          <span className="text-[12px] font-semibold text-emerald-700">{t('common.free')}</span>
                        ) : (
                          <Price usd={opt.price} className="text-[12.5px]" />
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-5">
                <h2 className="font-display text-[22px] font-semibold text-ink">{t('checkout.payment')}</h2>
                <div className="space-y-2">
                  {[
                    { id: 'card' as const, label: t('checkout.card'), icon: CreditCard, sub: 'Visa · Mastercard · Amex' },
                    { id: 'cod' as const, label: t('checkout.cod'), icon: Banknote, sub: 'USD · AFN · IRT' },
                  ].map((opt) => (
                    <button
                      type="button"
                      key={opt.id}
                      onClick={() => setPayment(opt.id)}
                      className={clsx(
                        'flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-start transition-all',
                        payment === opt.id ? 'border-gold bg-gold/10' : 'border-ink/10 hover:border-ink/25',
                      )}
                    >
                      <opt.icon size={17} className="text-gold-deep" />
                      <span className="flex-1">
                        <span className="block text-[12.5px] font-medium text-ink">{opt.label}</span>
                        <span className="block text-[10.5px] text-ink-faint">{opt.sub}</span>
                      </span>
                      <span
                        className={clsx(
                          'flex h-4 w-4 items-center justify-center rounded-full border',
                          payment === opt.id ? 'border-gold bg-gold' : 'border-ink/25',
                        )}
                      >
                        {payment === opt.id && <Check size={9} strokeWidth={4} className="text-ink" />}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="rounded-xl bg-sand/60 p-4 text-[11.5px] leading-relaxed text-ink-muted">
                  {t('checkout.delivery')}: {form.address || '—'}, {form.city || '—'}
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center gap-3">
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="btn-ghost h-11 px-5 text-[12.5px]"
                >
                  {t('common.back')}
                </button>
              )}
              <button type="submit" disabled={busy} className="btn-gold h-11 flex-1 text-[12.5px] sm:flex-none sm:px-8">
                {busy ? t('checkout.placing') : step === 2 ? t('checkout.place') : t('common.next')}
                {step < 2 && <ArrowRight size={14} className="rtl:rotate-180" />}
              </button>
              <span className="ms-auto hidden items-center gap-1.5 text-[10.5px] text-ink-faint sm:flex">
                <Lock size={11} /> {t('cart.secure')}
              </span>
            </div>
          </form>
        </div>

        {/* summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[22px] border border-line bg-white p-5 sm:p-6">
            <h2 className="font-display text-[20px] font-semibold text-ink">{t('cart.summary')}</h2>
            <ul className="mt-4 space-y-3">
              {lines.map((l) => (
                <li key={l.id} className="flex items-center gap-3">
                  <img
                    src={l.product.images[0]}
                    alt=""
                    className="h-14 w-12 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-1 text-[12px] font-medium text-ink">
                      {productText(l.product, lang).name}
                    </p>
                    <p className="text-[10.5px] text-ink-faint">
                      × {l.qty} {[l.size, l.color].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                  <Price usd={l.product.priceUSD * l.qty} className="text-[12px]" />
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-2.5 border-t border-line pt-4 text-[12.5px]">
              <div className="flex justify-between text-ink-muted">
                <span>{t('common.subtotal')}</span>
                <Price usd={subtotal} className="text-[13px] text-ink" />
              </div>
              <div className="flex justify-between text-ink-muted">
                <span>{t('common.shipping')}</span>
                {shipping === 0 ? (
                  <span className="font-semibold text-emerald-700">{t('common.free')}</span>
                ) : (
                  <Price usd={shipping} className="text-[13px] text-ink" />
                )}
              </div>
              <div className="flex justify-between border-t border-line pt-3">
                <span className="font-semibold text-ink">{t('common.total')}</span>
                <Price usd={total} className="text-[18px]" showCode />
              </div>
            </div>
            <Link to="/cart" className="mt-4 block text-[11.5px] text-ink-muted hover:text-ink">
              ← {t('cart.title')}
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}

function Field({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required,
}: {
  label: string
  name?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  type?: string
  required?: boolean
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
        {label}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="h-11 w-full rounded-xl border border-ink/12 bg-ivory px-3.5 text-[13px] text-ink transition-colors focus:border-gold focus:outline-none"
      />
    </label>
  )
}
