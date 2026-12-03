import { Link } from 'react-router-dom'
import { ArrowRight, Globe2, HandCoins, Sparkles } from 'lucide-react'
import PageHeader from '../components/ui/PageHeader'
import { useT } from '../store/useStore'
import { img, PHOTOS } from '../data/images'

export default function About() {
  const t = useT()
  return (
    <div className="pb-12">
      <PageHeader eyebrow={t('home.eyebrow')} title={t('about.title')} subtitle={t('about.sub')} />

      <div className="shell mt-8 grid gap-6 lg:grid-cols-2 lg:gap-12">
        <div className="overflow-hidden rounded-[26px]">
          <img
            src={img(PHOTOS.rugDetail, 1200)}
            alt=""
            className="h-[300px] w-full object-cover sm:h-[440px]"
          />
        </div>
        <div className="flex flex-col justify-center">
          <h2 className="h-serif text-[30px] leading-tight text-ink sm:text-[38px]">{t('about.storyTitle')}</h2>
          <p className="mt-4 text-[13.5px] leading-[1.85] text-ink-muted">{t('about.story1')}</p>
          <p className="mt-3 text-[13.5px] leading-[1.85] text-ink-muted">{t('about.story2')}</p>
          <Link to="/become-a-seller" className="btn-ghost mt-6 h-11 w-fit px-6 text-[12.5px]">
            {t('nav.seller')} <ArrowRight size={14} className="rtl:rotate-180" />
          </Link>
        </div>
      </div>

      <div className="shell mt-14">
        <h2 className="h-serif text-[28px] text-ink sm:text-[34px]">{t('about.values')}</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            { icon: Sparkles, title: t('about.value1'), sub: t('about.value1Sub') },
            { icon: HandCoins, title: t('about.value2'), sub: t('about.value2Sub') },
            { icon: Globe2, title: t('about.value3'), sub: t('about.value3Sub') },
          ].map(({ icon: Icon, title, sub }) => (
            <div key={title} className="rounded-[20px] border border-line bg-white p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/15 text-gold-deep">
                <Icon size={18} strokeWidth={1.7} />
              </span>
              <p className="mt-3 text-[13px] font-semibold text-ink">{title}</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-ink-muted">{sub}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="shell mt-10">
        <div className="grid gap-4 rounded-[26px] bg-ink px-6 py-9 text-ivory sm:grid-cols-3 sm:px-12">
          {[
            { value: '2016', label: 'Founded in Tehran' },
            { value: '40+', label: t('home.stats.makers') },
            { value: '27', label: t('home.stats.countries') },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-[34px] font-medium leading-none text-gold sm:text-[44px]">{s.value}</p>
              <p className="mt-2 text-[10.5px] uppercase tracking-[0.16em] text-ivory/60">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
