import { useState } from 'react'
import { ArrowRight, BadgeCheck, CalendarClock, Globe2, HandCoins } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { useT } from '../store/useStore'
import { img, PHOTOS } from '../data/images'

export default function BecomeSeller() {
  const t = useT()
  const [sent, setSent] = useState(false)
  const [store, setStore] = useState('')

  const benefits = [
    { icon: Globe2, title: t('become.why1'), sub: t('become.why1Sub') },
    { icon: HandCoins, title: t('become.why2'), sub: t('become.why2Sub') },
    { icon: CalendarClock, title: t('become.why3'), sub: t('become.why3Sub') },
  ]

  return (
    <div className="pb-12">
      <div className="shell pt-8 lg:pt-12">
        <div className="grid overflow-hidden rounded-[26px] border border-line bg-white lg:grid-cols-[1.05fr_1fr] lg:rounded-[32px]">
          <div className="flex flex-col justify-center gap-4 p-7 sm:p-12 lg:p-16">
            <p className="eyebrow">{t('nav.seller')}</p>
            <h1 className="h-serif text-[38px] leading-[0.94] text-ink sm:text-[52px]">{t('become.title')}</h1>
            <p className="max-w-md text-[13.5px] leading-relaxed text-ink-muted">{t('become.sub')}</p>
            <div className="mt-2 flex items-center gap-2 text-[11.5px] text-ink-muted">
              <BadgeCheck size={14} className="text-gold-deep" /> 10–15% · published · paid weekly
            </div>
          </div>
          <div className="relative min-h-[260px]">
            <img src={img(PHOTOS.tiles, 1400)} alt="" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </div>

      <div className="shell mt-6 grid gap-3 sm:grid-cols-3">
        {benefits.map(({ icon: Icon, title, sub }) => (
          <div key={title} className="rounded-[20px] border border-line bg-white p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold-deep">
              <Icon size={18} strokeWidth={1.7} />
            </span>
            <p className="mt-3 text-[13px] font-semibold text-ink">{title}</p>
            <p className="mt-1 text-[11.5px] leading-relaxed text-ink-muted">{sub}</p>
          </div>
        ))}
      </div>

      <div className="shell mt-8 max-w-2xl">
        <div className="rounded-[24px] border border-line bg-white p-6 sm:p-8">
          {sent ? (
            <div className="text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold text-ink">
                <BadgeCheck size={22} />
              </span>
              <h2 className="mt-4 font-display text-[26px] font-semibold text-ink">{t('become.submitted')}</h2>
              <p className="mt-1 text-[12.5px] text-ink-muted">{t('become.submittedSub')}</p>
            </div>
          ) : (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
            >
              <h2 className="font-display text-[24px] font-semibold text-ink">{t('become.formTitle')}</h2>
              <label className="block">
                <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                  {t('become.storeName')}
                </span>
                <input
                  value={store}
                  onChange={(e) => setStore(e.target.value)}
                  required
                  className="h-11 w-full rounded-xl border border-ink/12 bg-ivory px-3.5 text-[13px] focus:border-gold focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                  {t('common.email')}
                </span>
                <input
                  type="email"
                  required
                  className="h-11 w-full rounded-xl border border-ink/12 bg-ivory px-3.5 text-[13px] focus:border-gold focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                  {t('become.about')}
                </span>
                <textarea
                  rows={4}
                  required
                  className="w-full rounded-xl border border-ink/12 bg-ivory px-3.5 py-3 text-[13px] focus:border-gold focus:outline-none"
                />
              </label>
              <button type="submit" className="btn-gold h-11 w-full text-[12.5px]">
                {t('become.submit')}
                <ArrowRight size={14} className="rtl:rotate-180" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
