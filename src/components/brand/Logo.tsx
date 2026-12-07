import { Link } from 'react-router-dom'
import { clsx } from 'clsx'
import mark from '../../assets/selseleh-mark.webp'

interface LogoProps {
  variant?: 'ink' | 'ivory'
  size?: 'sm' | 'md' | 'lg'
  withWord?: boolean
  className?: string
  wordClassName?: string
  to?: string
}

const SIZES = { sm: 'text-[14px] sm:text-[15px]', md: 'text-[16px] sm:text-[19px]', lg: 'text-[22px] sm:text-[26px]' }
const MARKS = { sm: 22, md: 30, lg: 40 }

/** Selseleh identity: the gold interwoven “S” mark from the brand asset. */
export function LogoMark({ size = 30, variant = 'ink' }: { size?: number; variant?: 'ink' | 'ivory' }) {
  return (
    <img
      src={mark}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={clsx('object-contain', variant === 'ivory' && 'brightness-110')}
    />
  )
}

export default function Logo({
  variant = 'ink',
  size = 'md',
  withWord = true,
  className,
  wordClassName,
  to = '/',
}: LogoProps) {
  return (
    <Link
      to={to}
      aria-label="Selseleh — home"
      className={clsx('group inline-flex items-center gap-2', className)}
    >
      <span className="transition-transform duration-500 ease-silk group-hover:rotate-[-6deg]">
        <LogoMark size={MARKS[size]} variant={variant} />
      </span>
      {withWord && (
        <span
          className={clsx(
            'font-display font-semibold uppercase leading-none tracking-[0.2em]',
            SIZES[size],
            variant === 'ivory' ? 'text-ivory' : 'text-ink',
            wordClassName,
          )}
        >
          Selseleh
        </span>
      )}
    </Link>
  )
}
