import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Coins, Heart, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { clsx } from 'clsx'
import Logo from '../brand/Logo'
import CurrencySwitcher from '../shop/CurrencySwitcher'
import HeaderSheet from './HeaderSheet'
import { AccountPanel, CartPanel, CurrencyPanel, SearchPanel } from './HeaderPanels'
import { useAppStore, useT, useUI } from '../../store/useStore'
import { HEADER_NAV } from '../../lib/nav'
import { dirOf } from '../../lib/i18n'
import { CURRENCIES } from '../../lib/currency'

type HeaderPanel = 'cart' | 'search' | 'currency' | 'account'

export default function Header() {
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const currency = useAppStore((s) => s.currency)
  const cart = useAppStore((s) => s.cart)
  const wishlist = useAppStore((s) => s.wishlist)
  const user = useAppStore((s) => s.user)
  const setSidebarOpen = useUI((s) => s.setSidebarOpen)
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [panel, setPanel] = useState<HeaderPanel | null>(null)
  const { pathname } = useLocation()

  const cartCount = cart.reduce((n, l) => n + l.qty, 0)
  const dir = dirOf(lang)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setSearchOpen(false)
    setPanel(null)
  }, [pathname])

  const closePanel = () => setPanel(null)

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
        className={clsx(
          'sticky top-0 z-40 transition-all duration-500 ease-silk',
          scrolled ? 'glass border-b border-line shadow-[0_10px_30px_-24px_rgba(37,37,37,0.5)]' : 'bg-ivory',
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-2 lg:h-[78px] lg:gap-6">
          {/* Mobile left: cart, search, currency. Desktop right: search, currency, wishlist, account, cart. */}
          <div className="order-1 flex items-center gap-1.5 sm:order-3 sm:gap-2">
            {/* Cart — pop-up on mobile, link on desktop */}
            <button
              type="button"
              onClick={() => setPanel('cart')}
              aria-label={t('common.cart')}
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gold text-ink shadow-gold transition-colors duration-300 hover:bg-gold-deep sm:hidden"
            >
              <ShoppingBag size={17} strokeWidth={1.8} />
              <span className="tabular absolute -end-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-ink px-1 text-[9px] font-bold text-ivory">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPanel('search')}
              aria-label={t('common.search')}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-cream text-gold-deep transition-colors duration-300 hover:bg-cream-deep sm:hidden"
            >
              <Search size={17} strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={() => setPanel('currency')}
              aria-label={t('common.currency')}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-cream text-[13px] font-semibold text-gold-deep transition-colors duration-300 hover:bg-cream-deep sm:hidden"
            >
              <span className="tabular">{CURRENCIES[currency].symbol}</span>
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label={t('common.search')}
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-gold/25 bg-cream text-gold-deep transition-colors duration-300 hover:bg-cream-deep sm:flex"
            >
              {searchOpen ? <X size={17} strokeWidth={1.8} /> : <Search size={17} strokeWidth={1.8} />}
            </button>

            <div className="hidden sm:block">
              <CurrencySwitcher />
            </div>

            <Link
              to="/wishlist"
              aria-label={t('common.wishlist')}
              className="relative hidden h-9 w-9 items-center justify-center rounded-full border border-gold/25 bg-cream text-gold-deep transition-colors duration-300 hover:bg-cream-deep sm:flex"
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
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-gold/25 bg-cream text-gold-deep transition-colors duration-300 hover:bg-cream-deep sm:flex"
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

          {/* Mobile right: menu, logo, account. Desktop start: menu + logo. */}
          <div className="order-2 flex items-center gap-1 sm:order-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label={t('common.mainMenu')}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-cream text-gold-deep transition-colors duration-300 hover:bg-cream-deep"
            >
              <Menu size={20} strokeWidth={1.7} />
            </button>

            <Logo size="md" withWord={false} className="shrink-0 sm:hidden" />
            <Logo size="md" className="hidden shrink-0 sm:inline-flex" />

            <button
              type="button"
              onClick={() => setPanel('account')}
              aria-label={t('common.account')}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-cream text-gold-deep transition-colors duration-300 hover:bg-cream-deep sm:hidden"
            >
              {user ? (
                <span className="font-display text-[15px] font-semibold text-ink">{user.name.charAt(0)}</span>
              ) : (
                <UserRound size={18} strokeWidth={1.8} />
              )}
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

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="hidden overflow-hidden border-t border-line bg-cream/40 sm:block"
            >
              <form
                action="/products"
                className="shell flex items-center gap-3 py-4"
                onSubmit={(e) => {
                  e.preventDefault()
                  const value = (new FormData(e.currentTarget).get('q') as string) ?? ''
                  window.location.assign(`/products?q=${encodeURIComponent(value)}`)
                }}
              >
                <Search size={18} className="text-gold-deep" />
                <input
                  name="q"
                  autoFocus
                  placeholder={t('common.searchPh')}
                  className="h-10 flex-1 bg-transparent text-[15px] text-ink placeholder:text-ink-faint focus:outline-none"
                  dir={dir}
                />
                <button type="submit" className="btn-gold h-9 px-5 text-[12px]">
                  {t('common.search')}
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <HeaderSheet open={panel === 'cart'} onClose={closePanel} title={t('cart.title')} icon={ShoppingBag}>
        <CartPanel onClose={closePanel} />
      </HeaderSheet>

      <HeaderSheet open={panel === 'search'} onClose={closePanel} title={t('common.search')} icon={Search}>
        <SearchPanel onClose={closePanel} />
      </HeaderSheet>

      <HeaderSheet open={panel === 'currency'} onClose={closePanel} title={t('common.currency')} icon={Coins}>
        <CurrencyPanel onClose={closePanel} />
      </HeaderSheet>

      <HeaderSheet open={panel === 'account'} onClose={closePanel} title={t('common.account')} icon={UserRound}>
        <AccountPanel onClose={closePanel} />
      </HeaderSheet>
    </>
  )
}
