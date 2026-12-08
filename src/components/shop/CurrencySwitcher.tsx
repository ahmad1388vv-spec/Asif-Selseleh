import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown, Coins } from 'lucide-react'
import { clsx } from 'clsx'
import { useAppStore, useT } from '../../store/useStore'
import { CURRENCIES, CURRENCY_ORDER, currencyLabel } from '../../lib/currency'

export default function CurrencySwitcher({ compact = false }: { compact?: boolean }) {
  const currency = useAppStore((s) => s.currency)
  const setCurrency = useAppStore((s) => s.setCurrency)
  const lang = useAppStore((s) => s.lang)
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
          'group flex h-9 items-center gap-1 rounded-full border border-ink/10 bg-sand px-2.5 text-[11.5px] font-semibold text-ink transition-all duration-300 hover:bg-sanddeep sm:gap-1.5 sm:px-3 sm:text-[12px]',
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
            initial={{ opacity: 0, y: 6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="listbox"
            className="absolute bottom-[calc(100%+10px)] end-0 z-50 max-h-[min(60vh,320px)] w-[min(15rem,calc(100vw-3rem))] overflow-y-auto rounded-2xl border border-line bg-white p-1.5 shadow-lift"
          >
            <p className="px-3 pb-1.5 pt-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-faint">
              {t('common.currency')}
            </p>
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
                    setOpen(false)
                  }}
                  className={clsx(
                    'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start transition-colors',
                    active ? 'bg-sand' : 'hover:bg-sand/60',
                  )}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-ink/8 bg-ivory text-[13px] font-semibold text-gold-deep">
                    {meta.symbol}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13px] font-semibold text-ink">
                      {currencyLabel(code, lang)}
                    </span>
                    <span className="block text-[10.5px] uppercase tracking-[0.16em] text-ink-faint">
                      {code}
                    </span>
                  </span>
                  {active && <Check size={14} className="text-gold-deep" />}
                </button>
              )
            })}
            <p className="px-3 pb-2 pt-2 text-[10.5px] leading-relaxed text-ink-faint">
              1 USD = {CURRENCIES.AFN.rate} AFN · {CURRENCIES.IRT.rate.toLocaleString('en-US')} IRT
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
