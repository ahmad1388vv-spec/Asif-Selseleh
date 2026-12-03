import { Link } from 'react-router-dom'
import { Check, Crown } from 'lucide-react'
import { clsx } from 'clsx'
import PageHeader from '../components/ui/PageHeader'
import Price from '../components/ui/Price'
import { useAppStore, useT } from '../store/useStore'
import { PREMIUM_TIERS } from '../data/content'

export default function Premium() {
  const t = useT()
  const lang = useAppStore((s) => s.lang)

  return (
    <div className="pb-12">
      <PageHeader
        eyebrow={t('premium.popular')}
        title={t('premium.title')}
        subtitle={t('premium.sub')}
        align="center"
      />

      <div className="shell mt-10 grid gap-4 lg:grid-cols-3">
        {PREMIUM_TIERS.map((tier) => (
          <div
            key={tier.id}
            className={clsx(
              'relative flex flex-col rounded-[26px] border p-6 sm:p-7',
              tier.popular
                ? 'border-gold bg-ink text-ivory shadow-lift'
                : 'border-line bg-white text-ink',
            )}
          >
            {tier.popular && (
              <span className="absolute -top-3 start-6 rounded-full bg-gold px-3 py-1 text-[9.5px] font-bold uppercase tracking-[0.16em] text-ink">
                {t('premium.popular')}
              </span>
            )}
            <Crown size={20} className={tier.popular ? 'text-gold' : 'text-gold-deep'} />
            <h2 className="mt-4 font-display text-[26px] font-semibold">
              {lang === 'fa' ? tier.nameFa : lang === 'ps' ? tier.namePs : tier.name}
            </h2>
            <div className="mt-2 flex items-end gap-1.5">
              <Price usd={tier.priceUSD} className={clsx('text-[32px]', tier.popular && 'text-ivory')} />
              <span className={clsx('pb-1 text-[11px]', tier.popular ? 'text-ivory/50' : 'text-ink-faint')}>
                / {t('premium.perYear')}
              </span>
            </div>

            <ul className="mt-6 flex-1 space-y-2.5">
              {tier.perks.map((p) => (
                <li key={p} className="flex items-start gap-2 text-[12.5px]">
                  <span
                    className={clsx(
                      'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
                      tier.popular ? 'bg-gold text-ink' : 'bg-gold/20 text-gold-deep',
                    )}
                  >
                    <Check size={9} strokeWidth={4} />
                  </span>
                  <span className={tier.popular ? 'text-ivory/85' : 'text-ink-muted'}>{t(p)}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/register"
              className={clsx(
                'mt-7 flex h-11 items-center justify-center rounded-full text-[12.5px] font-semibold transition-colors',
                tier.popular
                  ? 'bg-gold text-ink hover:bg-gold-deep'
                  : 'bg-ink text-ivory hover:bg-ink-soft',
              )}
            >
              {t('premium.cta')}
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
