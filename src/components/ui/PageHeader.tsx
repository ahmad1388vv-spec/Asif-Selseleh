import type { ReactNode } from 'react'
import { clsx } from 'clsx'

export default function PageHeader({
  eyebrow,
  title,
  subtitle,
  children,
  className,
  align = 'start',
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  children?: ReactNode
  className?: string
  align?: 'start' | 'center'
}) {
  return (
    <div
      className={clsx(
        'shell pt-8 lg:pt-12',
        align === 'center' && 'text-center',
        className,
      )}
    >
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1
        className={clsx(
          'h-serif mt-2 text-balance text-[36px] leading-[0.95] text-ink sm:text-[48px] lg:text-[60px]',
          align === 'center' && 'mx-auto max-w-3xl',
        )}
      >
        {title}
      </h1>
      {subtitle && (
        <p
          className={clsx(
            'mt-3 max-w-xl text-[13.5px] leading-relaxed text-ink-muted',
            align === 'center' && 'mx-auto',
          )}
        >
          {subtitle}
        </p>
      )}
      {children}
    </div>
  )
}
