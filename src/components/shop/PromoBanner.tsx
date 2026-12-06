import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { img, PHOTOS } from '../../data/images'
import { useT } from '../../store/useStore'

export default function PromoBanner() {
  const t = useT()
  return (
    <section className="shell">
      <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-cream via-cream to-gold-soft/70 sm:rounded-[32px]">
        <div className="grid grid-cols-[1.15fr_1fr] items-stretch sm:grid-cols-1 md:grid-cols-[1.05fr_1fr]">
          <div className="relative z-10 flex flex-col justify-center gap-2 p-4 sm:gap-4 sm:p-12 lg:p-16">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-orange/30 bg-orange/10 px-2.5 py-1 text-[8px] font-semibold uppercase tracking-[0.18em] text-orange-deep sm:gap-2 sm:px-3 sm:py-1.5 sm:text-[9.5px] sm:tracking-[0.22em]">
              <Sparkles size={9} strokeWidth={2} className="sm:h-[11px] sm:w-[11px]" />
              {t('home.promo.kicker')}
            </span>
            <h2 className="h-serif text-[26px] leading-[0.95] text-ink sm:text-[54px] sm:leading-[0.92] lg:text-[62px]">
              {t('home.promo.title')}
            </h2>
            <p className="max-w-xs text-[10.5px] leading-snug text-ink-muted sm:text-[13px] sm:leading-relaxed">
              {t('home.promo.sub')}
            </p>
            <Link
              to="/deals"
              className="mt-1 inline-flex h-9 w-fit items-center gap-1.5 rounded-full bg-orange px-4 text-[11px] font-semibold text-white transition-colors duration-300 hover:bg-orange-deep sm:mt-2 sm:h-11 sm:gap-2 sm:px-6 sm:text-[12.5px]"
            >
              {t('home.promo.cta')}
              <ArrowRight size={12} className="rtl:rotate-180 sm:h-[14px] sm:w-[14px]" />
            </Link>
          </div>

          <div className="relative min-h-[168px] sm:min-h-[220px] md:min-h-[320px]">
            <img
              src={img(PHOTOS.makeup, 1200)}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/25 to-transparent rtl:bg-gradient-to-l" />
            <div className="absolute bottom-3 end-3 flex h-[58px] w-[58px] flex-col items-center justify-center rounded-full bg-orange text-white shadow-[0_18px_40px_-18px_rgba(240,120,36,0.8)] sm:bottom-5 sm:end-5 sm:h-[86px] sm:w-[86px] md:h-[104px] md:w-[104px]">
              <span className="font-display text-[22px] font-semibold leading-none sm:text-[30px] md:text-[38px]">30</span>
              <span className="text-[7px] font-bold uppercase tracking-[0.14em] sm:text-[9px] sm:tracking-[0.18em]">% {t('common.off')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
