import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { clsx } from 'clsx'
import { useT } from '../../store/useStore'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  subtitle?: string
  viewAllTo?: string
  align?: 'start' | 'center'
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  viewAllTo,
  align = 'start',
  className,
}: SectionHeadingProps) {
  const t = useT()
  return (
    <div
      className={clsx(
        'flex items-center justify-between gap-3 sm:items-end',
        align === 'center' && 'sm:flex-col sm:items-center sm:text-center',
        className,
      )}
    >
      <div className={clsx('min-w-0 max-w-2xl', align === 'center' && 'sm:mx-auto')}>
        {eyebrow && <p className="eyebrow hidden sm:block">{eyebrow}</p>}
        <h2 className="h-serif text-[19px] leading-tight text-ink sm:mt-2 sm:text-[40px] sm:leading-[1.02] lg:text-[46px]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-0.5 hidden max-w-lg text-[11px] leading-relaxed text-ink-muted sm:mt-2.5 sm:block sm:text-[13.5px]">
            {subtitle}
          </p>
        )}
      </div>
      {viewAllTo && (
        <Link
          to={viewAllTo}
          className="group inline-flex shrink-0 items-center gap-1.5 text-[11.5px] font-semibold text-ink-muted transition-all duration-300 hover:text-ink sm:gap-2 sm:rounded-full sm:border sm:border-ink/12 sm:bg-white/60 sm:px-4 sm:py-2 sm:text-[12px] sm:text-ink sm:hover:border-gold sm:hover:bg-gold/10"
        >
          {t('common.viewAll')}
          <ArrowRight
            size={13}
            className="transition-transform duration-300 group-hover:translate-x-0.5 rtl:rotate-180"
          />
        </Link>
      )}
    </div>
  )
}

export function GoldThread() {
  return <div className="thread h-px w-full" aria-hidden="true" />
}

export function TextLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink transition-colors hover:text-gold-deep"
    >
      {children}
      <ArrowUpRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  )
}
