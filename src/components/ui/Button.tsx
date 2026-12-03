import { clsx } from 'clsx'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'gold' | 'ink' | 'ghost' | 'outline' | 'quiet'
type Size = 'sm' | 'md' | 'lg'

const VARIANTS: Record<Variant, string> = {
  gold: 'bg-gold text-ink hover:bg-gold-deep hover:shadow-gold',
  ink: 'bg-ink text-ivory hover:bg-ink-soft hover:shadow-soft',
  ghost: 'bg-white/70 text-ink border border-ink/10 hover:border-ink/25 hover:bg-white',
  outline: 'bg-transparent text-ink border border-ink/25 hover:border-ink hover:bg-ink hover:text-ivory',
  quiet: 'bg-sand/70 text-ink hover:bg-sand',
}

const SIZES: Record<Size, string> = {
  sm: 'h-9 px-4 text-[12.5px]',
  md: 'h-11 px-6 text-[13.5px]',
  lg: 'h-[52px] px-8 text-sm',
}

export function btnClass(variant: Variant = 'gold', size: Size = 'md', className?: string) {
  return clsx(
    'btn disabled:cursor-not-allowed disabled:opacity-50',
    VARIANTS[variant],
    SIZES[size],
    className,
  )
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  children: ReactNode
}

export default function Button({ variant = 'gold', size = 'md', className, children, ...rest }: ButtonProps) {
  return (
    <button className={btnClass(variant, size, className)} {...rest}>
      {children}
    </button>
  )
}
