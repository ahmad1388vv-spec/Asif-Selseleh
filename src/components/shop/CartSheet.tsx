import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'
import { useAppStore, useT } from '../../store/useStore'
import { productText } from '../../lib/i18n'
import { useCartDetails } from '../../lib/cart'
import Price from '../ui/Price'

interface CartSheetProps {
  open: boolean
  onClose: () => void
  /** Guarded navigation for View cart / Checkout. */
  onGo: (path: string) => void
}

/** Compact vertical cart pop-up with the cart lines and its two actions. */
export default function CartSheet({ open, onClose, onGo }: CartSheetProps) {
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const navigate = useNavigate()
  const { lines, subtotal, count } = useCartDetails()

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={t('cart.title')}
    >
      <div className="absolute inset-0 bg-ink/45 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-h-[82vh] w-full max-w-md flex-col overflow-hidden rounded-t-[26px] border border-gold/30 bg-cream shadow-lift sm:rounded-[26px]"
      >
        <div className="flex items-center justify-between gap-3 px-5 pb-2 pt-4">
          <div className="flex items-baseline gap-2">
            <h2 className="h-serif text-[22px] text-ink">{t('cart.title')}</h2>
            <span className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-deep">
              {count === 1 ? t('common.item') : t('common.results', { n: count })}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/30 bg-ivory/70 text-ink transition-colors hover:border-gold"
          >
            <X size={15} strokeWidth={1.9} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="px-5 pb-6 pt-1">
            <p className="py-6 text-center text-[13px] text-ink-muted">{t('cart.empty')}</p>
            <button
              type="button"
              onClick={() => {
                onClose()
                navigate('/products')
              }}
              className="btn-gold h-10 w-full text-[12px]"
            >
              {t('home.shopNow')}
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-gold/15 overflow-y-auto px-5">
              {lines.map((line) => {
                const text = productText(line.product, lang)
                return (
                  <li key={line.id} className="flex items-center gap-3 py-2.5">
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-sand">
                      <img src={line.product.images[0]} alt="" className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12.5px] font-semibold text-ink">{text.name}</p>
                      <p className="text-[11px] text-ink-muted">
                        ×{line.qty}
                        {line.size ? ` · ${line.size}` : ''}
                        {line.color ? ` · ${line.color}` : ''}
                      </p>
                    </div>
                    <Price usd={line.product.priceUSD * line.qty} className="text-[12px]" />
                  </li>
                )
              })}
            </ul>

            <div className="border-t border-gold/20 px-5 pb-6 pt-3">
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-ink-muted">{t('common.subtotal')}</span>
                <Price usd={subtotal} className="text-[13.5px]" />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button type="button" onClick={() => onGo('/cart')} className="btn-ghost h-10 text-[12px]">
                  {t('common.viewCart')}
                </button>
                <button type="button" onClick={() => onGo('/checkout')} className="btn-gold h-10 text-[12px]">
                  {t('common.checkout')}
                </button>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </div>
  )
}
