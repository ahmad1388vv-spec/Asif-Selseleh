import { Star } from 'lucide-react'
import { clsx } from 'clsx'

export default function Stars({
  rating,
  count,
  className,
  size = 12,
}: {
  rating: number
  count?: number
  className?: string
  size?: number
}) {
  return (
    <span className={clsx('inline-flex items-center gap-1.5', className)}>
      <span className="flex items-center gap-0.5" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={size}
            className={i < Math.round(rating) ? 'fill-gold text-gold' : 'fill-none text-ink/20'}
            strokeWidth={1.6}
          />
        ))}
      </span>
      <span className="text-[11px] font-medium text-ink-muted tabular">
        {rating.toFixed(1)}
        {count !== undefined && <span className="text-ink-faint"> ({count})</span>}
      </span>
    </span>
  )
}
