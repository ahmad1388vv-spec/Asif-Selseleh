import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Coins, Heart, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { clsx } from 'clsx'
import Logo from '../brand/Logo'
import CurrencySwitcher from '../shop/CurrencySwitcher'
import HeaderPanel from './HeaderPanel'
import { AccountPanel, CartPanel, CurrencyPanel, SearchPanel } from './HeaderPanels'
import { useAppStore, useT, useUI } from '../../store/useStore'
import { HEADER_NAV } from '../../lib/nav'

type HeaderPanelKind = 'cart' | 'search' | 'currency' | 'account'

export default function Header() {
  const t = useT()
  const currency = useAppStore((s) => s.currency)
  const cart = useAppStore((s) => s.cart)
  const wishlist = useAppStore((s) => s.wishlist)
  const user = useAppStore((s) => s.user)
  const setSidebarOpen = useUI((s) => s.setSidebarOpen)
  const [scrolled, setScrolled] = useState(false)
  const [panel, setPanel] = useState<HeaderPanelKind | null>(null)
  const headerRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()

  const cartCount = cart.reduce((n, l) => n + l.qty, 0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setPanel(null)
  }, [pathname])

  // Dismiss an open panel on Escape or a tap outside the header.
  useEffect(() => {
    if (!panel) return
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setPanel(null)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setPanel(null)
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [panel])

  const closePanel = () => setPanel(null)
  const togglePanel = (kind: HeaderPanelKind) => setPanel((current) => (current === kind ? null : kind))

  return (
    <>
      <div className="hidden bg-ink text-ivory sm:block">
        <div className="shell flex h-9 items-center justify-between text-[10.5px] font-medium uppercase tracking-[0.2em]">
          <span className="flex items-center gap-2 text-ivory/80">
            <span className="h-1 w-1 rounded-full bg-gold" />
            {t('top.announce')}
          </span>
          <span className="hidden text-ivory/55 md:block">{t('top.curated')}</span>
        </div>
      </div>

      <header
        ref={headerRef}
        className={clsx(
          'sticky top-0 z-40 transition-all duration-500 ease-silk',
          scrolled ? 'glass border-b border-line shadow-[0_10px_30px_-24px_rgba(37,37,37,0.5)]' : 'bg-ivory',
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-2 lg:h-[78px] lg:gap-6">
          {/* Mobile left: cart, search, currency. Desktop right: search, currency, wishlist, account, cart. */}
          <div className="order-1 flex items-center gap-1.5 sm:order-3 sm:gap-2">
            <button
              type="button"
              onClick={() => togglePanel('cart')}
              aria-label={t('common.cart')}
              aria-expanded={panel === 'cart'}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gold text-ink shadow-gold transition-colors duration-300 hover:bg-gold-deep sm:hidden"
            >
              <ShoppingBag size={17} strokeWidth={1.8} />
              <span className="tabular absolute -start-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full border border-gold/40 bg-ivory px-1 text-[9px] font-bold text-ink">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => togglePanel('search')}
              aria-label={t('common.search')}
              aria-expanded={panel === 'search'}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-white text-ink transition-colors duration-300 hover:border-gold/60 sm:hidden"
            >
              <Search size={17} strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={() => togglePanel('currency')}
              aria-label={t('common.currency')}
              aria-expanded={panel === 'currency'}
              className="flex h-10 items-center gap-1.5 rounded-full border border-gold/30 bg-white px-3 text-[11.5px] font-semibold text-ink transition-colors duration-300 hover:border-gold/60 sm:hidden"
            >
              <Coins size={14} className="text-gold-deep" strokeWidth={1.8} />
              <span className="tabular tracking-[0.06em]">{currency}</span>
            </button>

            <button
              type="button"
              onClick={() => togglePanel('search')}
              aria-label={t('common.search')}
              aria-expanded={panel === 'search'}
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-white text-ink transition-colors duration-300 hover:border-gold/60 sm:flex"
            >
              {panel === 'search' ? <X size={17} strokeWidth={1.8} /> : <Search size={17} strokeWidth={1.8} />}
            </button>

            <div className="hidden sm:block">
              <CurrencySwitcher />
            </div>

            <Link
              to="/wishlist"
              aria-label={t('common.wishlist')}
              className="relative hidden h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-white text-ink transition-colors duration-300 hover:border-gold/60 sm:flex"
            >
              <Heart size={17} strokeWidth={1.8} />
              {wishlist.length > 0 && (
                <span className="absolute -end-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold text-ink">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to={user ? '/profile' : '/login'}
              aria-label={user ? t('common.profile') : t('common.login')}
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-white text-ink transition-colors duration-300 hover:border-gold/60 sm:flex"
            >
              <UserRound size={17} strokeWidth={1.8} />
            </Link>

            <Link
              to="/cart"
              aria-label={t('common.cart')}
              className="relative hidden h-9 items-center gap-1.5 rounded-full bg-gold px-3.5 text-ink transition-all duration-300 hover:bg-gold-deep sm:flex"
            >
              <ShoppingBag size={16} strokeWidth={1.8} />
              <span className="tabular text-[11.5px] font-semibold">{cartCount}</span>
            </Link>
          </div>

          {/* Mobile right: logo, account, menu. Desktop start: menu + logo. */}
          <div className="order-2 flex items-center gap-1.5 sm:order-1 sm:gap-2">
            <Logo size="md" withWord={false} className="order-1 shrink-0 sm:order-2 sm:hidden" />
            <Logo size="md" className="order-2 hidden shrink-0 sm:order-2 sm:inline-flex" />

            <button
              type="button"
              onClick={() => togglePanel('account')}
              aria-label={t('common.account')}
              aria-expanded={panel === 'account'}
              className="order-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-white text-ink transition-colors duration-300 hover:border-gold/60 sm:hidden"
            >
              {user ? (
                <span className="font-display text-[15px] font-semibold">{user.name.charAt(0)}</span>
              ) : (
                <UserRound size={18} strokeWidth={1.8} />
              )}
            </button>

            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label={t('common.mainMenu')}
              className="order-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-white text-ink transition-colors duration-300 hover:border-gold/60 sm:order-1"
            >
              <Menu size={20} strokeWidth={1.7} />
            </button>
          </div>

          <nav className="order-2 hidden items-center gap-1 lg:flex" aria-label="Primary">
            {HEADER_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  clsx(
                    'relative rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-colors duration-300',
                    isActive ? 'text-ink' : 'text-ink-muted hover:text-ink',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {t(item.labelKey)}
                    {isActive && (
                      <motion.span
                        layoutId="nav-thread"
                        className="absolute inset-x-3 -bottom-0.5 h-px bg-gold"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <HeaderPanel open={panel === 'cart'}>
          <CartPanel onClose={closePanel} />
        </HeaderPanel>

        <HeaderPanel open={panel === 'search'}>
          <SearchPanel onClose={closePanel} />
        </HeaderPanel>

        <HeaderPanel open={panel === 'currency'}>
          <CurrencyPanel onClose={closePanel} />
        </HeaderPanel>

        <HeaderPanel open={panel === 'account'}>
          <AccountPanel onClose={closePanel} />
        </HeaderPanel>
      </header>
    </>
  )
}
