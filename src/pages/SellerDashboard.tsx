import { useState } from 'react'
import { BadgeCheck, Boxes, Coins, PackagePlus, ShoppingBag, TrendingUp } from 'lucide-react'
import { clsx } from 'clsx'
import PageHeader from '../components/ui/PageHeader'
import Price from '../components/ui/Price'
import { useAppStore, useCatalog, useT, useUI } from '../store/useStore'
import { SELLERS } from '../data/sellers'
import { productText } from '../lib/i18n'
import { img, PHOTOS } from '../data/images'
import type { CategoryId, Product } from '../lib/types'

const CATS: CategoryId[] = ['fashion', 'beauty', 'home', 'rugs', 'baby', 'electronics', 'accessories']

const STATUS_STYLE = {
  approved: 'bg-emerald-100 text-emerald-800',
  pending: 'bg-gold/20 text-gold-deep',
  rejected: 'bg-red-100 text-red-700',
} as const

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

export default function SellerDashboard() {
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const submitProduct = useAppStore((s) => s.submitProduct)
  const catalog = useCatalog()
  const pushToast = useUI((s) => s.pushToast)
  const seller = SELLERS[0]

  const mine = catalog.filter((p) => p.sellerId === seller.id)
  const live = mine.filter((p) => p.status === 'approved')
  const revenue = live.reduce((sum, p) => sum + p.priceUSD * Math.max(1, Math.round(p.reviews / 8)), 0)

  const [form, setForm] = useState({
    name: '',
    price: '',
    stock: '10',
    category: 'home' as CategoryId,
    blurb: '',
    image: '',
  })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const id = `sub-${Date.now()}`
    const product: Product = {
      id,
      slug: `${slugify(form.name) || 'submission'}-${Date.now().toString().slice(-4)}`,
      name: form.name,
      nameFa: form.name,
      namePs: form.name,
      blurb: form.blurb || form.name,
      blurbFa: form.blurb || form.name,
      blurbPs: form.blurb || form.name,
      description: form.blurb || form.name,
      descriptionFa: form.blurb || form.name,
      descriptionPs: form.blurb || form.name,
      priceUSD: Number(form.price) || 0,
      images: [form.image || img(PHOTOS.vase, 900)],
      category: form.category,
      sellerId: seller.id,
      rating: 0,
      reviews: 0,
      tags: ['new'],
      stock: Number(form.stock) || 0,
      status: 'pending',
      createdAt: new Date().toISOString().slice(0, 10),
    }
    submitProduct(product)
    pushToast(`${form.name} · ${t('status.pending')}`)
    setForm({ name: '', price: '', stock: '10', category: 'home', blurb: '', image: '' })
  }

  return (
    <div className="pb-10">
      <PageHeader eyebrow={t('nav.seller')} title={t('sellerDash.title')} subtitle={t('sellerDash.sub')}>
        <div className="mt-4 flex items-center gap-2 text-[11.5px] text-ink-muted">
          <img src={seller.logo} alt="" className="h-6 w-6 rounded-full object-cover" />
          {seller.name}
          <BadgeCheck size={13} className="text-gold-deep" />
          <span className="text-ink-faint">· {seller.commission}% {t('sellerDash.commission').toLowerCase()}</span>
        </div>
      </PageHeader>

      <div className="shell mt-8 space-y-5">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: TrendingUp, label: t('sellerDash.revenue'), value: <Price usd={revenue} className="text-[22px]" /> },
            { icon: ShoppingBag, label: t('sellerDash.orders'), value: <span className="text-[22px] font-semibold">84</span> },
            { icon: Boxes, label: t('sellerDash.products'), value: <span className="text-[22px] font-semibold">{live.length}</span> },
            { icon: Coins, label: t('sellerDash.commission'), value: <span className="text-[22px] font-semibold">{seller.commission}%</span> },
          ].map(({ icon: Icon, label, value }, i) => (
            <div key={i} className="rounded-[20px] border border-line bg-white p-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold/15 text-gold-deep">
                <Icon size={15} strokeWidth={1.8} />
              </span>
              <p className="mt-2.5 text-[10px] uppercase tracking-[0.16em] text-ink-faint">{label}</p>
              <div className="mt-1 text-ink">{value}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_1.15fr]">
          <div className="rounded-[22px] border border-line bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <PackagePlus size={17} className="text-gold-deep" />
              <h2 className="font-display text-[20px] font-semibold text-ink">{t('sellerDash.submit')}</h2>
            </div>
            <p className="mt-1 text-[11.5px] leading-relaxed text-ink-muted">{t('sellerDash.submitSub')}</p>

            <form onSubmit={submit} className="mt-4 space-y-3">
              <Input
                name="productName"
                label={t('sellerDash.productName')}
                value={form.name}
                onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                required
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  name="price"
                  label={t('sellerDash.priceUsd')}
                  type="number"
                  value={form.price}
                  onChange={(v) => setForm((f) => ({ ...f, price: v }))}
                  required
                />
                <Input
                  name="stock"
                  label={t('sellerDash.tableStock')}
                  type="number"
                  value={form.stock}
                  onChange={(v) => setForm((f) => ({ ...f, stock: v }))}
                />
              </div>
              <label className="block">
                <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                  {t('sellerDash.category')}
                </span>
                <select
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as CategoryId }))}
                  className="h-11 w-full rounded-xl border border-ink/12 bg-ivory px-3 text-[13px] focus:border-gold focus:outline-none"
                >
                  {CATS.map((c) => (
                    <option key={c} value={c}>
                      {t(`cat.${c}`)}
                    </option>
                  ))}
                </select>
              </label>
              <Input
                name="blurb"
                label={t('sellerDash.blurb')}
                value={form.blurb}
                onChange={(v) => setForm((f) => ({ ...f, blurb: v }))}
              />
              <Input
                name="image"
                label={t('sellerDash.image')}
                value={form.image}
                onChange={(v) => setForm((f) => ({ ...f, image: v }))}
                placeholder="https://…"
              />
              <button type="submit" className="btn-gold h-11 w-full text-[12.5px]">
                {t('sellerDash.submitBtn')}
              </button>
            </form>
          </div>

          <div className="rounded-[22px] border border-line bg-white p-5 sm:p-6">
            <h2 className="font-display text-[20px] font-semibold text-ink">{t('sellerDash.products')}</h2>
            <p className="mt-1 text-[11px] text-ink-faint">{t('sellerDash.pendingNote')}</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[420px] text-start">
                <thead>
                  <tr className="border-b border-line text-[9.5px] uppercase tracking-[0.14em] text-ink-faint">
                    <th className="pb-2 text-start font-semibold">{t('sellerDash.tableProduct')}</th>
                    <th className="pb-2 text-start font-semibold">{t('sellerDash.tablePrice')}</th>
                    <th className="pb-2 text-start font-semibold">{t('sellerDash.tableStatus')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {mine.slice(0, 8).map((p) => (
                    <tr key={p.id} className="text-[12px]">
                      <td className="py-2.5">
                        <div className="flex items-center gap-2">
                          <img src={p.images[0]} alt="" className="h-8 w-7 rounded object-cover" />
                          <span className="line-clamp-1 max-w-[150px] font-medium text-ink">
                            {productText(p, lang).name}
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5">
                        <Price usd={p.priceUSD} className="text-[12px]" />
                      </td>
                      <td className="py-2.5">
                        <span
                          className={clsx(
                            'rounded-full px-2.5 py-1 text-[9.5px] font-semibold',
                            STATUS_STYLE[p.status],
                          )}
                        >
                          {t(`status.${p.status}`)}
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
    </div>
  )
}

function Input({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required,
  placeholder,
}: {
  label: string
  name?: string
  value: string
  onChange: (v: string) => void
  type?: string
  required?: boolean
  placeholder?: string
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
        {label}
      </span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        placeholder={placeholder}
        className="h-11 w-full rounded-xl border border-ink/12 bg-ivory px-3.5 text-[13px] focus:border-gold focus:outline-none"
      />
    </label>
  )
}
