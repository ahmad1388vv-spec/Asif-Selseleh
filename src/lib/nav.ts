import {
  Briefcase,
  Crown,
  Flame,
  Home,
  Info,
  LayoutGrid,
  MapPin,
  Newspaper,
  PackagePlus,
  Store,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  to: string
  labelKey: string
  icon: LucideIcon
  badge?: 'hot'
}

export const MAIN_NAV: NavItem[] = [
  { to: '/', labelKey: 'nav.home', icon: Home },
  { to: '/products', labelKey: 'nav.products', icon: LayoutGrid },
  { to: '/premium', labelKey: 'nav.premium', icon: Crown },
  { to: '/deals', labelKey: 'nav.deals', icon: Flame, badge: 'hot' },
  { to: '/order-tracking', labelKey: 'nav.tracking', icon: MapPin },
  { to: '/careers', labelKey: 'nav.careers', icon: Briefcase },
  { to: '/blog', labelKey: 'nav.blog', icon: Newspaper },
  { to: '/about', labelKey: 'nav.about', icon: Info },
  { to: '/become-a-seller', labelKey: 'nav.seller', icon: Store },
  { to: '/request-product', labelKey: 'nav.request', icon: PackagePlus },
]

export const HEADER_NAV: NavItem[] = [
  { to: '/', labelKey: 'nav.home', icon: Home },
  { to: '/products', labelKey: 'nav.products', icon: LayoutGrid },
  { to: '/deals', labelKey: 'nav.deals', icon: Flame },
  { to: '/premium', labelKey: 'nav.premium', icon: Crown },
  { to: '/blog', labelKey: 'nav.blog', icon: Newspaper },
  { to: '/become-a-seller', labelKey: 'nav.seller', icon: Store },
]
