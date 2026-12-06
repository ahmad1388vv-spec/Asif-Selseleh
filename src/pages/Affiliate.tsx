import { useState } from 'react'
import { Copy, TrendingUp, Users, Wallet } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import Price from '../components/ui/Price'
import { useAppStore, useT } from '../store/useStore'
import { AFFILIATE_TX } from '../data/content'

export default function Affiliate() {
  const t = useT()
  const user = useAppStore((s) => s.user)
  const [copied, setCopied] = useState(false)
  const code = user ? `SEL-${user.name.replace(/\s/g, '').slice(0, 4).toUpperCase()}-26` : 'SEL-2026'
  const link = `https://myselseleh.com/?ref=${code}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
    } catch {
      /* clipboard unavailable */
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  const stats = [
    { icon: TrendingUp, label: t('affiliate.clicks'), value: '1,284' },
    { icon: Users, label: t('affiliate.signups'), value: '96' },
    { icon: Wallet, label: t('affiliate.orders'), value: '41' },
  ]

  return (
    <div className="pb-10">
      <PageHeader eyebrow="8% · 30 days" title={t('affiliate.title')} subtitle={t('affiliate.sub')} />

      <div className="shell mt-8 space-y-4">
        <div className="grid gap-4 rounded-[24px] bg-ink p-6 text-ivory sm:p-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-ivory/50">{t('affiliate.linkTitle')}</p>
            <div className="mt-2 flex items-center gap-2 rounded-full border border-ivory/15 bg-ivory/5 p-1.5 ps-5">
              <span className="min-w-0 flex-1 truncate text-[12px] text-ivory/80">{link}</span>
              <button onClick={copy} className="btn-gold h-9 shrink-0 px-4 text-[11.5px]">
                <Copy size={12} /> {copied ? t('common.copied') : t('common.copy')}
              </button>
            </div>
            <p className="mt-3 text-[11px] text-ivory/50">
              {t('affiliate.codeTitle')}: <span className="font-semibold tracking-[0.1em] text-gold">{code}</span>
            </p>
          </div>
          <div className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:justify-self-end">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-ivory/10 bg-ivory/5 px-3 py-2.5">
                <p className="text-[9.5px] uppercase tracking-[0.12em] text-ivory/45">{s.label}</p>
                <p className="tabular mt-0.5 text-[16px] font-semibold text-ivory">{s.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-[20px] border border-line bg-white p-5">
            <p className="text-[10px] uppercase tracking-[0.18em] text-ink-faint">{t('affiliate.earnings')}</p>
            <Price usd={842.6} className="mt-1.5 text-[26px]" showCode />
          </div>
          <div className="rounded-[20px] border border-line bg-white p-5">
            <p className="text-[10px] uppercase tracking-[0.18em] text-ink-faint">{t('affiliate.balance')}</p>
            <Price usd={186.3} className="mt-1.5 text-[26px]" showCode />
          </div>
          <div className="rounded-[20px] border border-line bg-white p-5">
            <p className="text-[10px] uppercase tracking-[0.18em] text-ink-faint">{t('affiliate.rate')}</p>
            <p className="mt-1.5 font-display text-[26px] font-semibold text-ink">8%</p>
            <p className="text-[10.5px] text-ink-faint">30-day cookie · store credit</p>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-[20px] border border-line bg-white p-5">
            <h2 className="font-display text-[20px] font-semibold text-ink">{t('affiliate.referred')}</h2>
            <ul className="mt-3 divide-y divide-line">
              {[
                { code: 'SLS-2471-AF', date: '2026-11-28', total: 301.4, status: 'delivered' },
                { code: 'SLS-2402-AF', date: '2026-11-14', total: 160.0, status: 'shipped' },
                { code: 'SLS-2318-AF', date: '2026-10-30', total: 580.0, status: 'delivered' },
              ].map((o) => (
                <li key={o.code} className="flex items-center justify-between gap-3 py-2.5">
                  <div>
                    <p className="text-[12px] font-medium text-ink">{o.code}</p>
                    <p className="text-[10.5px] text-ink-faint">{o.date}</p>
                  </div>
                  <span className="rounded-full bg-sand px-2.5 py-1 text-[10px] font-medium text-ink-muted">
                    {t(`orders.status.${o.status}`)}
                  </span>
                  <Price usd={o.total} className="text-[12px]" />
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[20px] border border-line bg-white p-5">
            <h2 className="font-display text-[20px] font-semibold text-ink">{t('affiliate.history')}</h2>
            <ul className="mt-3 divide-y divide-line">
              {AFFILIATE_TX.map((tx) => (
                <li key={tx.id} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-medium text-ink">{tx.label}</p>
                    <p className="text-[10.5px] text-ink-faint">
                      {tx.date} · {tx.id}
                    </p>
                  </div>
                  <span
                    className={
                      tx.amountUSD < 0
                        ? 'tabular text-[12px] font-semibold text-red-600'
                        : 'tabular text-[12px] font-semibold text-emerald-700'
                    }
                  >
                    {tx.amountUSD < 0 ? '−' : '+'}
                    <Price usd={Math.abs(tx.amountUSD)} className="text-[12px]" />
                  </span>
                </li>
              ))}
            </ul>
            <button className="btn-ghost mt-4 h-9 px-4 text-[11.5px]">{t('affiliate.withdraw')}</button>
          </div>
        </div>
      </div>
    </div>
  )
}
