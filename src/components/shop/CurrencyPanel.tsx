import { clsx } from 'clsx'
import { CURRENCIES, CURRENCY_ORDER, currencyLabel } from '../../lib/currency'
import { useAppStore, useT } from '../../store/useStore'

/**
 * Full-width currency chooser shown directly below the header bar: three
 * minimalist cards, one per currency, with the active one ringed in gold.
 */
export default function CurrencyPanel({ onSelect }: { onSelect: () => void }) {
  const currency = useAppStore((s) => s.currency)
  const setCurrency = useAppStore((s) => s.setCurrency)
  const lang = useAppStore((s) => s.lang)
  const t = useT()

  return (
    <div className="shell py-4">
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-faint">
        {t('common.currency')}
      </p>
      <div
        role="listbox"
        aria-label={t('common.currency')}
        className="grid grid-cols-3 gap-2 sm:max-w-md sm:gap-3"
      >
        {CURRENCY_ORDER.map((code) => {
          const meta = CURRENCIES[code]
          const active = code === currency
          return (
            <button
              key={code}
              type="button"
              role="option"
              aria-selected={active}
              onClick={() => {
                setCurrency(code)
                onSelect()
              }}
              className={clsx(
                'flex flex-col items-center gap-0.5 rounded-xl2 border bg-white px-2 py-3 text-center transition-all duration-300',
                active
                  ? 'border-gold shadow-card'
                  : 'border-line hover:border-ink/20 hover:shadow-card',
              )}
            >
              <span className="text-[18px] font-semibold leading-none text-gold-deep">
                {meta.symbol}
              </span>
              <span className="text-[12px] font-semibold tracking-[0.08em] text-ink">{code}</span>
              <span className="text-[10.5px] text-ink-muted">{currencyLabel(code, lang)}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
