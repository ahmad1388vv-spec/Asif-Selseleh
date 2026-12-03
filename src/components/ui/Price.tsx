import { clsx } from 'clsx'
import { useAppStore } from '../../store/useStore'
import { CURRENCIES, formatAmount } from '../../lib/currency'

interface PriceProps {
  usd: number
  className?: string
  strike?: boolean
  showCode?: boolean
}

/**
 * Currency-aware price. The numeric run is always LTR and never wraps, and the
 * typography (size, weight, tabular figures) is identical for USD, AFN and IRT
 * so switching currency only swaps the value and its symbol.
 */
export default function Price({ usd, className, strike = false, showCode = false }: PriceProps) {
  const currency = useAppStore((s) => s.currency)
  const meta = CURRENCIES[currency]
  const text = formatAmount(usd, currency)
  const symbolAfter = currency === 'IRT'

  return (
    <span
      dir="ltr"
      className={clsx(
        'price inline-flex max-w-full items-baseline gap-1 whitespace-nowrap font-sans font-semibold tracking-[-0.01em]',
        strike && 'text-ink-faint line-through decoration-ink-faint/50',
        className,
      )}
      aria-label={`${text} ${meta.code}`}
    >
      {!symbolAfter && <span className="shrink-0 opacity-80">{meta.symbol}</span>}
      <span className="tabular">{text}</span>
      {symbolAfter && <span className="shrink-0 text-[0.78em] opacity-75">{meta.symbol}</span>}
      {showCode && (
        <span className="shrink-0 text-[0.62em] font-medium uppercase tracking-[0.12em] text-ink-muted">
          {meta.code}
        </span>
      )}
    </span>
  )
}
