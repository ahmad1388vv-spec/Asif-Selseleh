import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Copy, Heart, LogOut, Package, UserRound } from 'lucide-react'
import { clsx } from 'clsx'
import PageHeader from '../components/ui/PageHeader'
import Price from '../components/ui/Price'
import { useAppStore, useT } from '../store/useStore'
import { img, PHOTOS } from '../data/images'

const TABS = ['profile.tab.profile', 'profile.tab.addresses', 'profile.tab.referral']

export default function Profile() {
  const t = useT()
  const user = useAppStore((s) => s.user)
  const orders = useAppStore((s) => s.orders)
  const wishlist = useAppStore((s) => s.wishlist)
  const signOut = useAppStore((s) => s.signOut)
  const navigate = useNavigate()
  const [tab, setTab] = useState(0)
  const [copied, setCopied] = useState(false)

  const code = user ? `SEL-${user.name.replace(/\s/g, '').slice(0, 4).toUpperCase()}-26` : 'SEL-2026'
  const link = `https://myselseleh.com/?ref=${code}`

  if (!user) {
    return (
      <div>
        <PageHeader title={t('profile.title')} subtitle={t('auth.loginSub')} />
        <div className="shell mt-8">
          <div className="grid overflow-hidden rounded-[26px] border border-line bg-white lg:grid-cols-2">
            <div className="flex flex-col justify-center gap-4 p-8 sm:p-14">
              <UserRound size={26} className="text-gold" />
              <h2 className="h-serif text-[30px] text-ink sm:text-[38px]">{t('auth.loginTitle')}</h2>
              <p className="max-w-sm text-[13px] leading-relaxed text-ink-muted">{t('auth.loginSub')}</p>
              <div className="mt-2 flex gap-2">
                <Link to="/login" className="btn-ink h-11 px-6 text-[12.5px]">
                  {t('common.login')}
                </Link>
                <Link to="/register" className="btn-ghost h-11 px-6 text-[12.5px]">
                  {t('common.register')}
                </Link>
              </div>
            </div>
            <div className="relative min-h-[220px]">
              <img src={img(PHOTOS.earrings, 1200)} alt="" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-10">
      <PageHeader eyebrow={t('common.memberSince', { y: user.since })} title={t('profile.title')} />

      <div className="shell mt-8 grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12">
        <aside>
          <div className="rounded-[22px] border border-line bg-white p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold font-display text-xl font-semibold text-ink">
                {user.name.charAt(0)}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[14px] font-semibold text-ink">{user.name}</p>
                <p className="truncate text-[11px] text-ink-muted">{user.email}</p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-sand/70 px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-[0.14em] text-ink-faint">{t('profile.ordersCount')}</p>
                <p className="tabular mt-0.5 text-[16px] font-semibold text-ink">{orders.length}</p>
              </div>
              <div className="rounded-xl bg-sand/70 px-3 py-2.5">
                <p className="text-[10px] uppercase tracking-[0.14em] text-ink-faint">{t('profile.wishlistCount')}</p>
                <p className="tabular mt-0.5 text-[16px] font-semibold text-ink">{wishlist.length}</p>
              </div>
            </div>

            <nav className="mt-4 space-y-1">
              {TABS.map((key, i) => (
                <button
                  key={key}
                  onClick={() => setTab(i)}
                  className={clsx(
                    'flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-[12.5px] font-medium transition-colors',
                    tab === i ? 'bg-ink text-ivory' : 'text-ink-muted hover:bg-sand/70 hover:text-ink',
                  )}
                >
                  {t(key)}
                </button>
              ))}
            </nav>

            <button
              onClick={() => {
                signOut()
                navigate('/')
              }}
              className="mt-4 flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-[12px] font-medium text-ink-muted transition-colors hover:bg-sand hover:text-ink"
            >
              <LogOut size={14} /> {t('common.logout')}
            </button>
          </div>
        </aside>

        <div>
          {tab === 0 && (
            <div className="rounded-[22px] border border-line bg-white p-5 sm:p-7">
              <h2 className="font-display text-[22px] font-semibold text-ink">{t('profile.personal')}</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  { label: t('common.name'), value: user.name },
                  { label: t('common.email'), value: user.email },
                  { label: t('common.phone'), value: '+93 70 000 0000' },
                  { label: t('common.city'), value: 'Kabul' },
                ].map((f) => (
                  <label key={f.label} className="block">
                    <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                      {f.label}
                    </span>
                    <input
                      defaultValue={f.value}
                      className="h-11 w-full rounded-xl border border-ink/12 bg-ivory px-3.5 text-[13px] focus:border-gold focus:outline-none"
                    />
                  </label>
                ))}
              </div>
              <button className="btn-gold mt-5 h-11 px-6 text-[12.5px]">{t('common.save')}</button>
            </div>
          )}

          {tab === 1 && (
            <div className="rounded-[22px] border border-line bg-white p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-[22px] font-semibold text-ink">{t('profile.addresses')}</h2>
                <button className="btn-ghost h-9 px-4 text-[11.5px]">{t('profile.add')}</button>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  { city: 'Kabul', address: 'Shahr-e Naw, Street 4, House 12', tag: 'Home' },
                  { city: 'Dubai', address: 'Al Quoz 1, Warehouse 8', tag: 'Studio' },
                ].map((a) => (
                  <div key={a.city} className="rounded-xl border border-ink/10 p-4">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-gold-deep">{a.tag}</p>
                    <p className="mt-1 text-[12.5px] font-semibold text-ink">{a.city}</p>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-ink-muted">{a.address}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 2 && (
            <div className="rounded-[22px] border border-line bg-white p-5 sm:p-7">
              <h2 className="font-display text-[22px] font-semibold text-ink">{t('profile.referral')}</h2>
              <p className="mt-1 text-[12.5px] text-ink-muted">{t('profile.referralSub')}</p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <div className="flex-1 rounded-xl bg-sand/70 px-4 py-3">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-ink-faint">{t('profile.code')}</p>
                  <p className="mt-1 font-display text-[20px] font-semibold tracking-[0.08em] text-ink">{code}</p>
                </div>
                <button
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(link)
                    } catch {
                      /* clipboard unavailable */
                    }
                    setCopied(true)
                    window.setTimeout(() => setCopied(false), 1800)
                  }}
                  className="btn-ink h-auto items-center px-5 text-[12px]"
                >
                  <Copy size={14} /> {copied ? t('common.copied') : t('common.copy')}
                </button>
              </div>

              <p className="mt-3 break-all rounded-xl border border-dashed border-ink/15 px-4 py-3 text-[11.5px] text-ink-muted">
                {link}
              </p>

              <Link to="/affiliate" className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-gold-deep hover:text-ink">
                {t('affiliate.title')} <ArrowRight size={13} className="rtl:rotate-180" />
              </Link>
            </div>
          )}

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Link to="/orders" className="flex items-center gap-3 rounded-[18px] border border-line bg-white p-4 transition-colors hover:border-gold/50">
              <Package size={17} className="text-gold-deep" />
              <span className="flex-1 text-[12.5px] font-medium text-ink">{t('orders.title')}</span>
              <ArrowRight size={14} className="text-ink-faint rtl:rotate-180" />
            </Link>
            <Link to="/wishlist" className="flex items-center gap-3 rounded-[18px] border border-line bg-white p-4 transition-colors hover:border-gold/50">
              <Heart size={17} className="text-gold-deep" />
              <span className="flex-1 text-[12.5px] font-medium text-ink">{t('common.wishlist')}</span>
              <ArrowRight size={14} className="text-ink-faint rtl:rotate-180" />
            </Link>
          </div>

          {orders.length > 0 && (
            <div className="mt-4 rounded-[18px] border border-line bg-white p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-faint">
                {t('orders.title')}
              </p>
              <ul className="mt-3 space-y-2.5">
                {orders.slice(0, 3).map((o) => (
                  <li key={o.id} className="flex items-center justify-between text-[12px]">
                    <span className="font-medium text-ink">{o.code}</span>
                    <Price usd={o.totalUSD} className="text-[12px] text-ink-muted" />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
