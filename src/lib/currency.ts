import type { CurrencyCode, Lang } from './types'

export interface CurrencyMeta {
  code: CurrencyCode
  label: string
  labelFa: string
  labelPs: string
  symbol: string
  /** Units of this currency per 1 USD. Configurable conversion table. */
  rate: number
  decimals: number
}

/**
 * Currency conversion table. `rate` is how many units of the currency equal
 * one US dollar, which is the store's base currency. Swap these for a live
 * rate feed in production — every price in the app derives from here.
 */
export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  USD: { code: 'USD', label: 'US Dollar', labelFa: 'دلار آمریکا', labelPs: 'امریکايي ډالر', symbol: '$', rate: 1, decimals: 2 },
  AFN: { code: 'AFN', label: 'Afghan Afghani', labelFa: 'افغانی', labelPs: 'افغانۍ', symbol: '؋', rate: 70.4, decimals: 0 },
  IRT: { code: 'IRT', label: 'Iranian Toman', labelFa: 'تومان', labelPs: 'ایراني تومان', symbol: 'ت', rate: 92000, decimals: 0 },
}

export const CURRENCY_ORDER: CurrencyCode[] = ['USD', 'AFN', 'IRT']

export function convert(usd: number, code: CurrencyCode): number {
  return usd * CURRENCIES[code].rate
}

const LOCALES: Record<Lang, string> = { en: 'en-US', fa: 'fa-IR', ps: 'ps-AF' }

export function formatAmount(usd: number, code: CurrencyCode, lang: Lang): string {
  const meta = CURRENCIES[code]
  return new Intl.NumberFormat(LOCALES[lang], {
    minimumFractionDigits: meta.decimals,
    maximumFractionDigits: meta.decimals,
  }).format(convert(usd, code))
}

/** Digits only, grouped, no currency sign — used by the odometer renderer. */
export function formatNumberParts(usd: number, code: CurrencyCode, lang: Lang): string {
  return formatAmount(usd, code, lang)
}

export function currencyLabel(code: CurrencyCode, lang: Lang): string {
  const meta = CURRENCIES[code]
  return lang === 'fa' ? meta.labelFa : lang === 'ps' ? meta.labelPs : meta.label
}
