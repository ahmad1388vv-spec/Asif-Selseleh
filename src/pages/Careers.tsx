import { ArrowRight, MapPin } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { useT } from '../store/useStore'
import { CAREERS } from '../data/content'
import { img, PHOTOS } from '../data/images'

export default function Careers() {
  const t = useT()
  return (
    <div className="pb-12">
      <div className="shell pt-8 lg:pt-12">
        <div className="grid overflow-hidden rounded-[26px] bg-ink text-ivory lg:grid-cols-2 lg:rounded-[32px]">
          <div className="flex flex-col justify-center gap-4 p-7 sm:p-12 lg:p-16">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">{t('careers.title')}</p>
            <h1 className="h-serif text-[38px] leading-[0.94] sm:text-[52px]">{t('careers.sub')}</h1>
            <p className="max-w-md text-[13px] leading-relaxed text-ivory/60">
              {t('about.value1Sub')} {t('about.value2Sub')}
            </p>
          </div>
          <div className="relative min-h-[240px]">
            <img src={img(PHOTOS.windowsill, 1400)} alt="" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/20 to-transparent" />
          </div>
        </div>
      </div>

      <div className="shell mt-10 max-w-3xl">
        <h2 className="h-serif text-[28px] text-ink sm:text-[34px]">{t('careers.openings')}</h2>
        <ul className="mt-5 divide-y divide-line rounded-[22px] border border-line bg-white">
          {CAREERS.map((role) => (
            <li key={role.title} className="flex flex-wrap items-center gap-4 p-5">
              <div className="min-w-0 flex-1">
                <p className="text-[14px] font-semibold text-ink">{role.title}</p>
                <p className="mt-0.5 text-[11.5px] text-ink-muted">{role.blurb}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-[10.5px] text-ink-faint">
                  <span className="rounded-full bg-sand px-2.5 py-0.5">{role.dept}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin size={10} /> {role.location}
                  </span>
                  <span>· {role.type}</span>
                </div>
              </div>
              <button className="flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-ink/12 px-4 text-[11.5px] font-semibold text-ink transition-colors hover:border-gold hover:bg-gold/10">
                {t('careers.apply')} <ArrowRight size={12} className="rtl:rotate-180" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
