import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown, Coins } from 'lucide-react'
import { clsx } from 'clsx'
import { useAppStore, useT } from '../../store/useStore'
import { CURRENCIES, CURRENCY_ORDER, currencyLabel } from '../../lib/currency'

/** The selectable currency list, shared by the desktop dropdown and the mobile sheet. */
export function CurrencyOptions({ onSelect }: { onSelect?: () => void }) {
  const currency = useAppStore((s) => s.currency)
  const setCurrency = useAppStore((s) => s.setCurrency)
  const lang = useAppStore((s) => s.lang)
  const t = useT()

  return (
    <div role="listbox" aria-label={t('common.currency')}>
      {CURRENCY_ORDER.map((code) => {
        const meta = CURRENCIES[code]
        const active = code === currency
        return (
          <button
            key={code}
            role="option"
            aria-selected={active}
            onClick={() => {
              setCurrency(code)
              onSelect?.()
            }}
            className={clsx(
              'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start transition-colors',
              active ? 'bg-cream' : 'hover:bg-cream/60',
            )}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-ivory text-[13px] font-semibold text-gold-deep">
              {meta.symbol}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold text-ink">
                {currencyLabel(code, lang)}
              </span>
              <span className="block text-[10.5px] uppercase tracking-[0.16em] text-ink-faint">{code}</span>
            </span>
            {active && <Check size={14} className="text-gold-deep" />}
          </button>
        )
      })}
      <p className="px-3 pb-1 pt-2 text-[10.5px] leading-relaxed text-ink-faint">
        1 USD = {CURRENCIES.AFN.rate} AFN · {CURRENCIES.IRT.rate.toLocaleString('en-US')} IRT
      </p>
    </div>
  )
}

export default function CurrencySwitcher({ compact = false }: { compact?: boolean }) {
  const currency = useAppStore((s) => s.currency)
  const t = useT()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('common.currency')}
        className={clsx(
          'group flex h-9 items-center gap-1.5 rounded-full border border-gold/25 bg-cream px-3 text-[11.5px] font-semibold text-ink transition-all duration-300 hover:border-gold/50 hover:bg-cream-deep sm:text-[12px]',
          compact && 'h-8 px-2.5',
        )}
      >
        <Coins size={14} className="text-gold-deep" strokeWidth={1.8} />
        <span className="tabular tracking-[0.06em]">{currency}</span>
        <ChevronDown
          size={12}
          className={clsx(
            'hidden text-ink-muted transition-transform duration-300 sm:block',
            open && 'rotate-180',
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute end-0 top-[calc(100%+10px)] z-50 w-60 overflow-hidden rounded-2xl border border-gold/25 bg-white p-1.5 shadow-lift"
          >
            <p className="px-3 pb-1.5 pt-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-faint">
              {t('common.currency')}
            </p>
            <CurrencyOptions onSelect={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
