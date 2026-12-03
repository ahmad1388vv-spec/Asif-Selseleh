import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { img, PHOTOS } from '../../data/images'
import { useT } from '../../store/useStore'

export default function PromoBanner() {
  const t = useT()
  return (
    <section className="shell">
      <div className="relative overflow-hidden rounded-[26px] bg-sand sm:rounded-[32px]">
        <div className="grid items-stretch md:grid-cols-[1.05fr_1fr]">
          <div className="relative z-10 flex flex-col justify-center gap-4 p-7 sm:p-12 lg:p-16">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3 py-1.5 text-[9.5px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
              <Sparkles size={11} strokeWidth={2} />
              {t('home.promo.kicker')}
            </span>
            <h2 className="h-serif text-[38px] leading-[0.92] text-ink sm:text-[54px] lg:text-[62px]">
              {t('home.promo.title')}
            </h2>
            <p className="max-w-xs text-[13px] leading-relaxed text-ink-muted">{t('home.promo.sub')}</p>
            <Link to="/deals" className="btn-ink mt-2 h-11 w-fit px-6 text-[12.5px]">
              {t('home.promo.cta')}
              <ArrowRight size={14} className="rtl:rotate-180" />
            </Link>
          </div>

          <div className="relative min-h-[220px] md:min-h-[320px]">
            <img
              src={img(PHOTOS.makeup, 1200)}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-sand via-sand/20 to-transparent" />
            <div className="absolute bottom-5 end-5 flex h-[86px] w-[86px] flex-col items-center justify-center rounded-full bg-gold text-ink shadow-gold sm:h-[104px] sm:w-[104px]">
              <span className="font-display text-[30px] font-semibold leading-none sm:text-[38px]">30</span>
              <span className="text-[9px] font-bold uppercase tracking-[0.18em]">% {t('common.off')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
