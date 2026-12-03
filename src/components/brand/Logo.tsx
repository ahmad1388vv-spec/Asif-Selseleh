import { Link } from 'react-router-dom'
import { clsx } from 'clsx'

interface LogoProps {
  variant?: 'ink' | 'ivory'
  size?: 'sm' | 'md' | 'lg'
  withWord?: boolean
  className?: string
  to?: string
}

const SIZES = { sm: 'text-[14px] sm:text-[15px]', md: 'text-[16px] sm:text-[19px]', lg: 'text-[22px] sm:text-[26px]' }
const MARKS = { sm: 20, md: 26, lg: 34 }

/** Selseleh identity: two interlocking rings — a chain — in gold. */
export function LogoMark({ size = 28, variant = 'ink' }: { size?: number; variant?: 'ink' | 'ivory' }) {
  const secondary = variant === 'ivory' ? '#FFF9F3' : '#1A1A1A'
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" fill="none" aria-hidden="true">
      <circle cx="17" cy="22" r="9.4" stroke="#EAB533" strokeWidth="2.4" />
      <circle cx="27" cy="22" r="9.4" stroke={secondary} strokeOpacity="0.82" strokeWidth="2.4" />
      <circle cx="22" cy="22" r="1.5" fill="#EAB533" />
    </svg>
  )
}

export default function Logo({ variant = 'ink', size = 'md', withWord = true, className, to = '/' }: LogoProps) {
  return (
    <Link
      to={to}
      aria-label="Selseleh — home"
      className={clsx('group inline-flex items-center gap-2.5', className)}
    >
      <span className="transition-transform duration-500 ease-silk group-hover:rotate-[-8deg]">
        <LogoMark size={MARKS[size]} variant={variant} />
      </span>
      {withWord && (
        <span
          className={clsx(
            'font-display font-semibold uppercase leading-none tracking-[0.22em]',
            SIZES[size],
            variant === 'ivory' ? 'text-ivory' : 'text-ink',
          )}
        >
          Selseleh
        </span>
      )}
    </Link>
  )
}
