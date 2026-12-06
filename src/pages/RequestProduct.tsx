import { useState } from 'react'
import { Send } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { useT } from '../store/useStore'
import { img, PHOTOS } from '../data/images'

export default function RequestProduct() {
  const t = useT()
  const [sent, setSent] = useState(false)

  return (
    <div className="pb-12">
      <PageHeader eyebrow={t('nav.request')} title={t('request.title')} subtitle={t('request.sub')} />

      <div className="shell mt-8 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="rounded-[24px] border border-line bg-white p-6 sm:p-8">
          {sent ? (
            <div className="py-10 text-center">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold text-ink">
                <Send size={20} />
              </span>
              <h2 className="mt-4 font-display text-[26px] font-semibold text-ink">{t('request.submitted')}</h2>
              <p className="mt-1 text-[12.5px] text-ink-muted">{t('request.submittedSub')}</p>
            </div>
          ) : (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault()
                setSent(true)
              }}
            >
              <label className="block">
                <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                  {t('request.product')}
                </span>
                <input
                  required
                  className="h-11 w-full rounded-xl border border-ink/12 bg-ivory px-3.5 text-[13px] focus:border-gold focus:outline-none"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                    {t('request.budget')}
                  </span>
                  <input
                    type="number"
                    min={1}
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
              </div>
              <label className="block">
                <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
                  {t('request.note')}
                </span>
                <textarea
                  rows={5}
                  className="w-full rounded-xl border border-ink/12 bg-ivory px-3.5 py-3 text-[13px] focus:border-gold focus:outline-none"
                />
              </label>
              <button type="submit" className="btn-gold h-11 w-full text-[12.5px]">
                {t('request.submit')}
              </button>
            </form>
          )}
        </div>

        <div className="relative overflow-hidden rounded-[24px]">
          <img src={img(PHOTOS.shelf, 1200)} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
          <p className="absolute inset-x-0 bottom-0 p-6 font-display text-[24px] leading-tight text-ivory">
            {t('about.sub')}
          </p>
        </div>
      </div>
    </div>
  )
}
