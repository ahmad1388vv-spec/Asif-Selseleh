import { NavLink, useLocation } from 'react-router-dom'
import { Heart, Home, LayoutGrid, Package, PackageSearch } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { clsx } from 'clsx'
import { useAppStore, useT } from '../../store/useStore'

interface TabItem {
  to: string
  label: string
  icon: LucideIcon
  badge: number
  raised?: boolean
  match: (path: string) => boolean
}

/**
 * Mobile tab bar: a full-width white strip with four quiet tabs and the
 * order-tracking shortcut raised on a gold disc in the middle.
 */
export default function BottomNav() {
  const t = useT()
  const wishlist = useAppStore((s) => s.wishlist)
  const orders = useAppStore((s) => s.orders)
  const { pathname } = useLocation()

  const items: TabItem[] = [
    { to: '/', label: t('nav.home'), icon: Home, badge: 0, match: (p) => p === '/' },
    {
      to: '/products',
      label: t('common.categories'),
      icon: LayoutGrid,
      badge: 0,
      match: (p) => p.startsWith('/products') || p.startsWith('/deals'),
    },
    {
      to: '/order-tracking',
      label: t('nav.tracking'),
      icon: PackageSearch,
      badge: 0,
      raised: true,
      match: (p) => p.startsWith('/order-tracking'),
    },
    {
      to: '/wishlist',
      label: t('common.wishlist'),
      icon: Heart,
      badge: wishlist.length,
      match: (p) => p.startsWith('/wishlist'),
    },
    {
      to: '/orders',
      label: t('common.orders'),
      icon: Package,
      badge: orders.length,
      match: (p) => p.startsWith('/orders'),
    },
  ]

  return (
    <nav
      aria-label="Mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white lg:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="mx-auto flex max-w-md items-end justify-between px-1">
        {items.map((item) => {
          const active = item.match(pathname)
          const Icon = item.icon
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={clsx(
                'flex flex-1 flex-col items-center gap-1 pb-2 text-[9px] font-medium leading-none transition-colors duration-300',
                item.raised ? 'pt-0' : 'pt-2.5',
                active ? 'text-ink' : 'text-ink-faint',
              )}
            >
              <span className="relative">
                {item.raised ? (
                  <span className="-mt-5 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-ink shadow-gold">
                    <Icon size={21} strokeWidth={1.8} />
                  </span>
                ) : (
                  <Icon size={20} strokeWidth={active ? 2 : 1.6} />
                )}
                {item.badge > 0 && (
                  <span className="absolute -end-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold text-ink">
                    {item.badge}
                  </span>
                )}
              </span>
              <span className="max-w-full truncate px-0.5">{item.label}</span>
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
