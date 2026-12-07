import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronRight, LogOut, Minus, Plus, Search, ShoppingBag, Trash2, UserRound } from 'lucide-react'
import { clsx } from 'clsx'
import { useAppStore, useT } from '../../store/useStore'
import { dirOf, productText } from '../../lib/i18n'
import { useCartDetails } from '../../lib/cart'
import { CURRENCIES, CURRENCY_ORDER, currencyLabel } from '../../lib/currency'
import Price from '../ui/Price'

/* ------------------------------------------------------------------ */
/* Search                                                              */
/* ------------------------------------------------------------------ */

export function SearchPanel({ onClose }: { onClose: () => void }) {
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const navigate = useNavigate()
  const [q, setQ] = useState('')

  return (
    <form
      className="shell py-3"
      onSubmit={(e) => {
        e.preventDefault()
        const term = q.trim()
        onClose()
        navigate(term ? `/products?q=${encodeURIComponent(term)}` : '/products')
      }}
    >
      <div className="flex h-11 items-center gap-2 rounded-full border border-gold/30 bg-white px-4 transition-colors focus-within:border-gold">
        <Search size={17} className="shrink-0 text-gold-deep" strokeWidth={1.8} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoFocus
          placeholder={t('common.searchPh')}
          dir={dirOf(lang)}
          className="h-full min-w-0 flex-1 bg-transparent text-[14px] text-ink placeholder:text-ink-faint focus:outline-none"
        />
        <button type="submit" className="btn-gold h-8 shrink-0 px-4 text-[11.5px]">
          {t('common.search')}
        </button>
      </div>
    </form>
  )
}

/* ------------------------------------------------------------------ */
/* Currency — full-width row of three minimalist buttons               */
/* ------------------------------------------------------------------ */

export function CurrencyPanel({ onClose }: { onClose: () => void }) {
  const currency = useAppStore((s) => s.currency)
  const setCurrency = useAppStore((s) => s.setCurrency)
  const lang = useAppStore((s) => s.lang)

  return (
    <div className="shell py-3">
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {CURRENCY_ORDER.map((code) => {
          const meta = CURRENCIES[code]
          const active = code === currency
          return (
            <button
              key={code}
              type="button"
              aria-pressed={active}
              onClick={() => {
                setCurrency(code)
                onClose()
              }}
              className={clsx(
                'flex flex-col items-center gap-1 rounded-2xl border px-2 py-3 transition-all duration-300',
                active
                  ? 'border-gold bg-gold/10 shadow-[0_10px_24px_-20px_rgba(201,150,26,0.9)]'
                  : 'border-gold/20 bg-white/70 hover:border-gold/50 hover:bg-white',
              )}
            >
              <span className={clsx('text-[16px] leading-none', active ? 'text-gold-deep' : 'text-gold')}>
                {meta.symbol}
              </span>
              <span className="text-[13px] font-semibold tracking-[0.08em] text-ink">{code}</span>
              <span className="line-clamp-1 text-[10px] text-ink-faint">{currencyLabel(code, lang)}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Cart                                                                */
/* ------------------------------------------------------------------ */

export function CartPanel({ onClose }: { onClose: () => void }) {
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const setQty = useAppStore((s) => s.setQty)
  const removeLine = useAppStore((s) => s.removeLine)
  const { lines, subtotal } = useCartDetails()
  const navigate = useNavigate()

  if (lines.length === 0) {
    return (
      <div className="shell py-4">
        <div className="mx-auto flex max-w-md flex-col items-center gap-2.5 rounded-2xl border border-line bg-white px-5 py-6 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-cream text-gold-deep">
            <ShoppingBag size={20} strokeWidth={1.7} />
          </span>
          <p className="font-display text-[18px] font-semibold text-ink">{t('cart.empty')}</p>
          <p className="max-w-[240px] text-[11.5px] leading-relaxed text-ink-muted">{t('cart.emptySub')}</p>
          <Link to="/products" onClick={onClose} className="btn-gold mt-1 h-10 px-5 text-[12px]">
            {t('common.continueShopping')}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="shell py-4">
      <div className="mx-auto max-w-lg">
        <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
          {lines.map((line) => {
            const text = productText(line.product, lang)
            return (
              <li key={line.id} className="flex gap-3 p-3">
                <Link
                  to={`/product/${line.product.slug}`}
                  onClick={onClose}
                  className="h-[64px] w-[52px] shrink-0 overflow-hidden rounded-xl bg-sand"
                >
                  <img src={line.product.images[0]} alt="" className="h-full w-full object-cover" />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/product/${line.product.slug}`}
                      onClick={onClose}
                      className="line-clamp-1 text-[12.5px] font-semibold text-ink hover:text-gold-deep"
                    >
                      {text.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeLine(line.id)}
                      aria-label={t('common.remove')}
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-ink-faint transition-colors hover:bg-sand hover:text-ink"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>

                  <div className="mt-auto flex items-end justify-between gap-2 pt-2">
                    <div className="flex h-8 items-center rounded-full border border-gold/25 bg-cream/60">
                      <button
                        type="button"
                        onClick={() => setQty(line.id, line.qty - 1)}
                        aria-label="Decrease"
                        className="flex h-8 w-7 items-center justify-center rounded-s-full hover:bg-cream"
                      >
                        <Minus size={11} />
                      </button>
                      <span className="tabular w-5 text-center text-[11.5px] font-semibold">{line.qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty(line.id, line.qty + 1)}
                        aria-label="Increase"
                        className="flex h-8 w-7 items-center justify-center rounded-e-full hover:bg-cream"
                      >
                        <Plus size={11} />
                      </button>
                    </div>
                    <Price usd={line.product.priceUSD * line.qty} className="text-[13px]" />
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <div className="mt-3 flex items-center justify-between text-[13px]">
          <span className="text-ink-muted">{t('common.subtotal')}</span>
          <Price usd={subtotal} className="text-[16px] text-ink" />
        </div>

        <div className="mt-2 flex items-center gap-2">
          <Link
            to="/cart"
            onClick={onClose}
            className="flex h-11 flex-1 items-center justify-center rounded-full border border-gold/30 bg-white text-[12px] font-semibold text-ink transition-colors hover:border-gold/60"
          >
            {t('cart.title')}
          </Link>
          <button
            type="button"
            onClick={() => {
              onClose()
              navigate('/checkout')
            }}
            className="btn-gold h-11 flex-1 text-[12px]"
          >
            {t('common.checkout')}
            <ArrowRight size={14} className="rtl:rotate-180" />
          </button>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Account                                                             */
/* ------------------------------------------------------------------ */

export function AccountPanel({ onClose }: { onClose: () => void }) {
  const t = useT()
  const user = useAppStore((s) => s.user)
  const signOut = useAppStore((s) => s.signOut)

  const links = [
    { to: user ? '/profile' : '/login', label: t('common.profile'), icon: UserRound },
    { to: '/orders', label: t('common.orders'), icon: ShoppingBag },
  ]

  return (
    <div className="shell py-4">
      <div className="mx-auto max-w-md">
        <div className="flex items-center gap-3 rounded-2xl border border-gold/25 bg-cream/60 p-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-ink shadow-gold">
            {user ? (
              <span className="font-display text-xl font-semibold">{user.name.charAt(0)}</span>
            ) : (
              <UserRound size={20} strokeWidth={1.8} />
            )}
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-[18px] font-semibold leading-tight text-ink">
              {user ? user.name : t('common.guest')}
            </p>
            <p className="truncate text-[11.5px] text-ink-muted">{user ? user.email : t('common.welcome')}</p>
          </div>
        </div>

        {!user && (
          <div className="mt-2 grid grid-cols-2 gap-2">
            <Link to="/login" onClick={onClose} className="btn-gold h-11 text-[12.5px]">
              {t('common.login')}
            </Link>
            <Link
              to="/register"
              onClick={onClose}
              className="flex h-11 items-center justify-center rounded-full border border-gold/30 bg-white text-[12.5px] font-semibold text-ink transition-colors hover:border-gold/60"
            >
              {t('common.register')}
            </Link>
          </div>
        )}

        <nav className="mt-2 overflow-hidden rounded-2xl border border-line bg-white">
          {links.map((link, i) => {
            const Icon = link.icon
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={onClose}
                className={clsx(
                  'flex items-center gap-3 px-4 py-3 text-[13px] font-medium text-ink transition-colors hover:bg-cream/60',
                  i > 0 && 'border-t border-line',
                )}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cream text-gold-deep">
                  <Icon size={15} strokeWidth={1.8} />
                </span>
                <span className="flex-1">{link.label}</span>
                <ChevronRight size={15} className="text-ink-faint rtl:rotate-180" />
              </Link>
            )
          })}
        </nav>

        {user && (
          <button
            type="button"
            onClick={() => {
              signOut()
              onClose()
            }}
            className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-full border border-gold/30 bg-white text-[12.5px] font-semibold text-ink transition-colors hover:border-gold/60"
          >
            <LogOut size={14} /> {t('common.logout')}
          </button>
        )}
      </div>
    </div>
  )
}
