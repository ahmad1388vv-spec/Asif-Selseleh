import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check, MapPin, PackageSearch } from 'lucide-react'
import { clsx } from 'clsx'
import PageHeader from '../components/ui/PageHeader'
import { useAppStore, useT } from '../store/useStore'

const DEMO = {
  code: 'SLS-2481-AF',
  city: 'Kabul',
  status: 'shipped' as const,
  steps: 3,
}

const STEP_KEYS = [
  'tracking.step.placed',
  'tracking.step.packed',
  'tracking.step.shipped',
  'tracking.step.customs',
  'tracking.step.delivered',
]

export default function OrderTracking() {
  const t = useT()
  const orders = useAppStore((s) => s.orders)
  const [params] = useSearchParams()
  const [code, setCode] = useState(params.get('code') ?? '')
  const [result, setResult] = useState<{ code: string; city: string; steps: number } | null>(() => {
    const initial = params.get('code')
    if (!initial) return null
    const found = orders.find((o) => o.code.toUpperCase() === initial.toUpperCase())
    return {
      code: initial,
      city: found?.city ?? '—',
      steps: found?.status === 'delivered' ? 5 : found?.status === 'shipped' ? 3 : 2,
    }
  })
  const [error, setError] = useState('')

  const search = (value: string) => {
    const trimmed = value.trim().toUpperCase()
    const found = orders.find((o) => o.code.toUpperCase() === trimmed)
    if (found) {
      setResult({
        code: found.code,
        city: found.city,
        steps: found.status === 'delivered' ? 5 : found.status === 'shipped' ? 3 : 2,
      })
      setError('')
      return
    }
    if (trimmed === DEMO.code) {
      setResult({ code: DEMO.code, city: DEMO.city, steps: DEMO.steps })
      setError('')
      return
    }
    setResult(null)
    setError(t('tracking.notFound'))
  }

  return (
    <div className="pb-12">
      <PageHeader eyebrow={t('nav.tracking')} title={t('tracking.title')} subtitle={t('tracking.sub')} />

      <div className="shell mt-8 max-w-2xl">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            search(code)
          }}
          className="flex items-center gap-2 rounded-full border border-ink/12 bg-white p-1.5 ps-5"
        >
          <PackageSearch size={17} className="text-gold-deep" />
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={t('tracking.codePh')}
            className="h-10 min-w-0 flex-1 bg-transparent text-[13px] focus:outline-none"
          />
          <button type="submit" className="btn-gold h-10 px-5 text-[12px]">
            {t('tracking.track')}
          </button>
        </form>
        {error && <p className="mt-3 text-[12px] text-red-600">{error}</p>}

        {result && (
          <div className="mt-6 rounded-[22px] border border-line bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                  {t('checkout.orderNo')}
                </p>
                <p className="font-display text-[24px] font-semibold text-ink">{result.code}</p>
              </div>
              <span className="flex items-center gap-1.5 rounded-full bg-sand px-3 py-1.5 text-[11px] text-ink">
                <MapPin size={12} className="text-gold-deep" /> {result.city}
              </span>
            </div>

            <ol className="mt-7 space-y-0">
              {STEP_KEYS.map((key, i) => {
                const done = i < result.steps
                const current = i === result.steps - 1
                return (
                  <li key={key} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span
                        className={clsx(
                          'flex h-7 w-7 items-center justify-center rounded-full border text-[10px] font-semibold',
                          done
                            ? 'border-gold bg-gold text-ink'
                            : 'border-ink/15 bg-white text-ink-faint',
                          current && 'ring-4 ring-gold/20',
                        )}
                      >
                        {done ? <Check size={12} strokeWidth={3} /> : i + 1}
                      </span>
                      {i < STEP_KEYS.length - 1 && (
                        <span className={clsx('h-10 w-px', done ? 'bg-gold/50' : 'bg-ink/10')} />
                      )}
                    </div>
                    <div className="pb-2 pt-1">
                      <p
                        className={clsx(
                          'text-[12.5px] font-medium',
                          done ? 'text-ink' : 'text-ink-faint',
                        )}
                      >
                        {t(key)}
                      </p>
                      {current && (
                        <p className="mt-0.5 text-[10.5px] text-ink-faint">
                          {new Date().toISOString().slice(0, 10)} · {result.city}
                        </p>
                      )}
                    </div>
                  </li>
                )
              })}
            </ol>
          </div>
        )}
      </div>
    </div>
  )
}
