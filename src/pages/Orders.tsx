import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Check, MapPin, Package } from 'lucide-react'
import { clsx } from 'clsx'
import PageHeader from '../components/ui/PageHeader'
import Price from '../components/ui/Price'
import { useAppStore, useT } from '../store/useStore'
import type { OrderStatus } from '../lib/types'

const STATUS_STYLES: Record<OrderStatus, string> = {
  processing: 'bg-gold/15 text-gold-deep',
  shipped: 'bg-sky-100 text-sky-800',
  delivered: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-700',
}

export default function Orders() {
  const t = useT()
  const orders = useAppStore((s) => s.orders)
  const [params] = useSearchParams()
  const placed = params.get('placed')

  return (
    <div className="pb-10">
      <PageHeader eyebrow={t('top.curated')} title={t('orders.title')} subtitle={t('orders.sub')} />

      <div className="shell mt-8">
        {placed && (
          <div className="mb-6 flex flex-col gap-4 rounded-[22px] border border-gold/40 bg-gold/10 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-ink">
                <Check size={16} strokeWidth={3} />
              </span>
              <div>
                <p className="font-display text-[20px] font-semibold text-ink">{t('checkout.success')}</p>
                <p className="text-[12px] text-ink-muted">
                  {t('checkout.orderNo')}: <span className="font-semibold text-ink">{placed}</span> ·{' '}
                  {t('checkout.successSub')}
                </p>
              </div>
            </div>
            <Link to={`/order-tracking?code=${placed}`} className="btn-ink h-10 shrink-0 px-5 text-[12px]">
              {t('checkout.track')}
            </Link>
          </div>
        )}

        {orders.length === 0 ? (
          <div className="rounded-[22px] border border-dashed border-ink/15 bg-white/60 px-6 py-16 text-center">
            <Package size={26} className="mx-auto text-gold" />
            <p className="mt-3 font-display text-[26px] text-ink">{t('orders.empty')}</p>
            <p className="mt-1 text-[12.5px] text-ink-muted">{t('orders.emptySub')}</p>
            <Link to="/products" className="btn-ink mt-5 h-10 px-5 text-[12px]">
              {t('home.shopNow')} <ArrowRight size={13} className="rtl:rotate-180" />
            </Link>
          </div>
        ) : (
          <ul className="space-y-4">
            {orders.map((order) => (
              <li key={order.id} className="overflow-hidden rounded-[22px] border border-line bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                        {t('checkout.orderNo')}
                      </p>
                      <p className="text-[13px] font-semibold text-ink">{order.code}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                        {t('common.date')}
                      </p>
                      <p className="text-[12.5px] text-ink-muted">{order.placedAt.slice(0, 10)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-ink-faint">
                        {t('common.total')}
                      </p>
                      <Price usd={order.totalUSD} className="text-[13px]" />
                    </div>
                  </div>
                  <span
                    className={clsx(
                      'rounded-full px-3 py-1 text-[10.5px] font-semibold',
                      STATUS_STYLES[order.status],
                    )}
                  >
                    {t(`orders.status.${order.status}`)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 px-5 py-4">
                  <div className="flex flex-1 flex-wrap gap-2.5">
                    {order.items.map((item) => (
                      <div key={item.productId} className="flex items-center gap-2.5">
                        <img src={item.image} alt="" className="h-12 w-10 rounded-lg object-cover" />
                        <div className="min-w-0">
                          <p className="line-clamp-1 max-w-[180px] text-[12px] font-medium text-ink">
                            {item.name}
                          </p>
                          <p className="text-[10.5px] text-ink-faint">
                            × {item.qty} {[item.size, item.color].filter(Boolean).join(' · ')}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/order-tracking?code=${order.code}`}
                      className="flex h-9 items-center gap-1.5 rounded-full border border-ink/12 px-4 text-[11.5px] font-medium text-ink transition-colors hover:border-gold"
                    >
                      <MapPin size={12} /> {t('checkout.track')}
                    </Link>
                    <Link
                      to="/products"
                      className="flex h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-[11.5px] font-medium text-ivory transition-colors hover:bg-ink-soft"
                    >
                      {t('orders.reorder')}
                    </Link>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
