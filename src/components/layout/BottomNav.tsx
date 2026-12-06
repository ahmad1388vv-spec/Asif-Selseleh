import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, LayoutGrid, Home, ShoppingBag, UserRound } from 'lucide-react'
import { clsx } from 'clsx'
import { useAppStore, useT } from '../../store/useStore'

export default function BottomNav() {
  const t = useT()
  const wishlist = useAppStore((s) => s.wishlist)
  const orders = useAppStore((s) => s.orders)
  const user = useAppStore((s) => s.user)
  const { pathname } = useLocation()

  const items = [
    { to: '/', label: t('nav.home'), icon: Home, badge: 0, match: (p: string) => p === '/' },
    {
      to: '/products',
      label: t('common.categories'),
      icon: LayoutGrid,
      badge: 0,
      match: (p: string) => p.startsWith('/products') || p.startsWith('/deals'),
    },
    {
      to: '/wishlist',
      label: t('common.wishlist'),
      icon: Heart,
      badge: wishlist.length,
      match: (p: string) => p.startsWith('/wishlist'),
    },
    {
      to: '/orders',
      label: t('common.orders'),
      icon: ShoppingBag,
      badge: orders.length,
      match: (p: string) => p.startsWith('/orders'),
    },
    {
      to: user ? '/profile' : '/login',
      label: t('common.profile'),
      icon: UserRound,
      badge: 0,
      match: (p: string) => p.startsWith('/profile') || p.startsWith('/login'),
    },
  ]

  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-3 bottom-3 z-40 lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="glass mx-auto flex max-w-md items-stretch justify-between gap-1 rounded-[26px] border border-white/70 px-2 py-2 shadow-island">
        {items.map((item) => {
          const active = item.match(pathname)
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={clsx(
                'relative flex flex-1 flex-col items-center gap-1 rounded-[18px] px-1 py-1.5 transition-colors duration-300',
                active ? 'text-ink' : 'text-ink-faint',
              )}
            >
              <span className="relative">
                {active && (
                  <motion.span
                    layoutId="bottom-nav-glow"
                    className="absolute inset-0 -m-2 rounded-full bg-gold/25 blur-[6px]"
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                  />
                )}
                <Icon
                  size={19}
                  strokeWidth={active ? 2.1 : 1.7}
                  className={clsx('relative', active && 'text-gold-deep')}
                />
                {item.badge > 0 && (
                  <span className="absolute -end-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold text-ink">
                    {item.badge}
                  </span>
                )}
              </span>
              <span className={clsx('text-[9.5px] font-medium leading-none', active && 'text-ink')}>
                {item.label}
              </span>
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
