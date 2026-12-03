import { motion } from 'framer-motion'
import { clsx } from 'clsx'
import { useAppStore } from '../../store/useStore'
import { CURRENCIES, formatAmount } from '../../lib/currency'

const glyphCache = new Map<string, string[]>()
function glyphsFor(locale: string) {
  if (!glyphCache.has(locale)) {
    const nf = new Intl.NumberFormat(locale)
    glyphCache.set(locale, Array.from({ length: 10 }, (_, i) => nf.format(i)))
  }
  return glyphCache.get(locale)!
}

const LOCALES = { en: 'en-US', fa: 'fa-IR', ps: 'ps-AF' } as const

function Digit({ value, glyphs }: { value: number; glyphs: string[] }) {
  return (
    <span className="relative inline-block h-[1em] overflow-hidden align-baseline">
      <motion.span
        className="block"
        animate={{ y: `-${value}em` }}
        initial={false}
        transition={{ type: 'spring', stiffness: 160, damping: 22, mass: 0.6 }}
      >
        {glyphs.map((g, i) => (
          <span key={i} className="block h-[1em] leading-[1em]">
            {g}
          </span>
        ))}
      </motion.span>
    </span>
  )
}

interface PriceProps {
  usd: number
  className?: string
  strike?: boolean
  showCode?: boolean
}

/**
 * Currency-aware price with an odometer roll: every digit travels to its new
 * value instead of snapping when the shopper changes currency.
 */
export default function Price({ usd, className, strike = false, showCode = false }: PriceProps) {
  const currency = useAppStore((s) => s.currency)
  const lang = useAppStore((s) => s.lang)
  const locale = LOCALES[lang]
  const glyphs = glyphsFor(locale)
  const text = formatAmount(usd, currency, lang)
  const meta = CURRENCIES[currency]
  const symbolAfter = currency === 'IRT'

  return (
    <span
      className={clsx(
        'tabular inline-flex items-baseline gap-1 font-sans font-semibold tracking-[-0.01em]',
        strike && 'text-ink-faint line-through decoration-ink-faint/50',
        className,
      )}
      aria-label={`${text} ${meta.code}`}
    >
      <span aria-hidden="true" className="inline-flex items-baseline gap-1">
        {!symbolAfter && <span className="opacity-80">{meta.symbol}</span>}
        <span className="inline-flex">
          {Array.from(text).map((ch, i) => {
            const idx = glyphs.indexOf(ch)
            return idx >= 0 ? (
              <Digit key={`${i}-${ch}`} value={idx} glyphs={glyphs} />
            ) : (
              <span key={`${i}-${ch}`}>{ch}</span>
            )
          })}
        </span>
        {symbolAfter && <span className="text-[0.78em] opacity-70">{meta.symbol}</span>}
        {showCode && (
          <span className="text-[0.62em] font-medium uppercase tracking-[0.12em] text-ink-muted">
            {meta.code}
          </span>
        )}
      </span>
    </span>
  )
}
