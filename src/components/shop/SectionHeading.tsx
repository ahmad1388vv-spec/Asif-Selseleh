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
        'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between',
        align === 'center' && 'sm:flex-col sm:items-center sm:text-center',
        className,
      )}
    >
      <div className={clsx('max-w-2xl', align === 'center' && 'mx-auto')}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="h-serif mt-2 text-[30px] leading-[1.02] text-ink sm:text-[40px] lg:text-[46px]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2.5 max-w-lg text-[13px] leading-relaxed text-ink-muted sm:text-[13.5px]">
            {subtitle}
          </p>
        )}
      </div>
      {viewAllTo && (
        <Link
          to={viewAllTo}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-ink/12 bg-white/60 px-4 py-2 text-[12px] font-semibold text-ink transition-all duration-300 hover:border-gold hover:bg-gold/10 sm:self-auto"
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
