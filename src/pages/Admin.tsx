import { useState } from 'react'
import { Check, Pencil, ShieldCheck, X } from 'lucide-react'
import { clsx } from 'clsx'
import PageHeader from '../components/ui/PageHeader'
import Price from '../components/ui/Price'
import { useAppStore, useCatalog, useT, useUI } from '../store/useStore'
import { productText, sellerText } from '../lib/i18n'
import { sellerById } from '../data/sellers'

export default function Admin() {
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const setStatus = useAppStore((s) => s.setProductStatus)
  const setPrice = useAppStore((s) => s.setProductPrice)
  const pushToast = useUI((s) => s.pushToast)
  const catalog = useCatalog()
  const [editing, setEditing] = useState<string | null>(null)
  const [draft, setDraft] = useState('')

  const pending = catalog.filter((p) => p.status === 'pending')
  const live = catalog.filter((p) => p.status === 'approved')
  const gmv = live.reduce((sum, p) => sum + p.priceUSD * Math.max(1, Math.round(p.reviews / 10)), 0)

  return (
    <div className="pb-10">
      <PageHeader eyebrow="Selseleh Studio" title={t('admin.title')} subtitle={t('admin.sub')} />

      <div className="shell mt-8 space-y-5">
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-[20px] border border-line bg-white p-4">
            <p className="text-[10px] uppercase tracking-[0.16em] text-ink-faint">{t('status.pending')}</p>
            <p className="mt-1 text-[24px] font-semibold text-ink">{pending.length}</p>
          </div>
          <div className="rounded-[20px] border border-line bg-white p-4">
            <p className="text-[10px] uppercase tracking-[0.16em] text-ink-faint">{t('admin.live')}</p>
            <p className="mt-1 text-[24px] font-semibold text-ink">{live.length}</p>
          </div>
          <div className="rounded-[20px] border border-line bg-white p-4">
            <p className="text-[10px] uppercase tracking-[0.16em] text-ink-faint">{t('admin.revenue')}</p>
            <Price usd={gmv} className="mt-1 text-[22px]" />
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={16} className="text-gold-deep" />
            <h2 className="font-display text-[22px] font-semibold text-ink">{t('admin.title')}</h2>
          </div>

          {pending.length === 0 ? (
            <p className="mt-3 rounded-2xl border border-dashed border-ink/15 bg-white/60 px-5 py-10 text-center text-[12.5px] text-ink-muted">
              {t('admin.none')}
            </p>
          ) : (
            <ul className="mt-3 space-y-3">
              {pending.map((p) => {
                const seller = sellerById(p.sellerId)
                return (
                  <li
                    key={p.id}
                    className="flex flex-wrap items-center gap-4 rounded-[18px] border border-line bg-white p-4"
                  >
                    <img src={p.images[0]} alt="" className="h-16 w-14 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] font-semibold text-ink">{productText(p, lang).name}</p>
                      <p className="text-[11px] text-ink-muted">
                        {sellerText(seller, lang).name} · {t(`cat.${p.category}`)}
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-ink-faint">
                        {p.createdAt} · {t('sellerDash.tableStock')}: {p.stock}
                      </p>
                    </div>

                    {editing === p.id ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          value={draft}
                          onChange={(e) => setDraft(e.target.value)}
                          className="h-9 w-24 rounded-full border border-ink/12 bg-ivory px-3 text-[12px] focus:border-gold focus:outline-none"
                        />
                        <button
                          onClick={() => {
                            setPrice(p.id, Number(draft) || p.priceUSD)
                            setEditing(null)
                            pushToast(`${p.name} · ${t('misc.saved')}`)
                          }}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-ivory"
                          aria-label={t('common.save')}
                        >
                          <Check size={13} />
                        </button>
                      </div>
                    ) : (
                      <Price usd={p.priceUSD} className="text-[14px]" />
                    )}

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setEditing(p.id)
                          setDraft(String(p.priceUSD))
                        }}
                        aria-label={t('admin.edit')}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/12 text-ink-muted transition-colors hover:border-ink/30 hover:text-ink"
                      >
                        <Pencil size={13} />
                      </button>
                      <button
                        onClick={() => {
                          setStatus(p.id, 'approved')
                          pushToast(`${p.name} · ${t('status.approved')}`)
                        }}
                        className="flex h-9 items-center gap-1.5 rounded-full bg-emerald-600 px-3.5 text-[11.5px] font-semibold text-white transition-colors hover:bg-emerald-700"
                      >
                        <Check size={12} /> {t('admin.approve')}
                      </button>
                      <button
                        onClick={() => {
                          setStatus(p.id, 'rejected')
                          pushToast(`${p.name} · ${t('status.rejected')}`)
                        }}
                        className="flex h-9 items-center gap-1.5 rounded-full border border-red-200 px-3.5 text-[11.5px] font-semibold text-red-600 transition-colors hover:bg-red-50"
                      >
                        <X size={12} /> {t('admin.reject')}
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="rounded-[22px] border border-line bg-white p-5">
          <h2 className="font-display text-[20px] font-semibold text-ink">{t('admin.live')}</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[520px]">
              <thead>
                <tr className="border-b border-line text-[9.5px] uppercase tracking-[0.14em] text-ink-faint">
                  <th className="pb-2 text-start font-semibold">{t('sellerDash.tableProduct')}</th>
                  <th className="pb-2 text-start font-semibold">{t('common.soldBy')}</th>
                  <th className="pb-2 text-start font-semibold">{t('sellerDash.tablePrice')}</th>
                  <th className="pb-2 text-start font-semibold">{t('common.status')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {live.slice(0, 8).map((p) => (
                  <tr key={p.id} className="text-[12px]">
                    <td className="py-2.5">
                      <span className="line-clamp-1 max-w-[220px] font-medium text-ink">
                        {productText(p, lang).name}
                      </span>
                    </td>
                    <td className="py-2.5 text-ink-muted">{sellerText(sellerById(p.sellerId), lang).name}</td>
                    <td className="py-2.5">
                      <Price usd={p.priceUSD} className="text-[12px]" />
                    </td>
                    <td className="py-2.5">
                      <span
                        className={clsx(
                          'rounded-full px-2.5 py-1 text-[9.5px] font-semibold',
                          'bg-emerald-100 text-emerald-800',
                        )}
                      >
                        {t('status.approved')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
