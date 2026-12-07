import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import { useAppStore, useT } from '../../store/useStore'
import { CURRENCIES, CURRENCY_ORDER, currencyLabel } from '../../lib/currency'

/** Horizontal currency picker shown in a panel under the header. */
export default function CurrencyPanel({ onClose }: { onClose: () => void }) {
  const currency = useAppStore((s) => s.currency)
  const setCurrency = useAppStore((s) => s.setCurrency)
  const lang = useAppStore((s) => s.lang)
  const t = useT()

  return (
    <div className="shell py-3">
      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-faint">
        {t('common.currency')}
      </p>
      <div className="grid grid-cols-3 gap-2">
        {CURRENCY_ORDER.map((code, i) => {
          const active = code === currency
          return (
            <motion.button
              key={code}
              type="button"
              aria-pressed={active}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.04 * i, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => {
                setCurrency(code)
                onClose()
              }}
              className={clsx(
                'flex min-w-0 flex-col items-center gap-0.5 rounded-2xl border px-2 py-3 transition-colors duration-300',
                active
                  ? 'border-gold bg-gold-soft/70 text-ink'
                  : 'border-gold/30 bg-ivory/70 text-ink hover:border-gold hover:bg-gold-soft/40',
              )}
            >
              <span className="text-[15px] font-semibold leading-none text-gold-deep">
                {CURRENCIES[code].symbol}
              </span>
              <span className="text-[13px] font-semibold tracking-[0.06em]">{code}</span>
              <span className="w-full truncate text-center text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                {currencyLabel(code, lang)}
              </span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
