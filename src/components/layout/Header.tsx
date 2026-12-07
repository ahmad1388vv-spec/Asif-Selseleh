import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { clsx } from 'clsx'
import Logo from '../brand/Logo'
import CurrencySwitcher from '../shop/CurrencySwitcher'
import CurrencyPanel from '../shop/CurrencyPanel'
import CartSheet from '../shop/CartSheet'
import AuthModal from './AuthModal'
import { useAppStore, useT, useUI } from '../../store/useStore'
import { HEADER_NAV } from '../../lib/nav'
import { dirOf } from '../../lib/i18n'

export default function Header() {
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const cart = useAppStore((s) => s.cart)
  const wishlist = useAppStore((s) => s.wishlist)
  const user = useAppStore((s) => s.user)
  const setSidebarOpen = useUI((s) => s.setSidebarOpen)
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [currencyOpen, setCurrencyOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [pendingPath, setPendingPath] = useState<string | null>(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()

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
    setCurrencyOpen(false)
    setCartOpen(false)
    setAuthOpen(false)
    setPendingPath(null)
  }, [pathname])

  const control =
    'flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-ivory/70 text-ink transition-colors duration-300 hover:border-gold hover:bg-gold-soft/60'

  const openAuth = () => {
    setSearchOpen(false)
    setCurrencyOpen(false)
    setCartOpen(false)
    setAuthOpen(true)
  }

  /** Cart actions require an account: sign in first, then continue to the page. */
  const goProtected = (path: string) => {
    setCartOpen(false)
    if (user) {
      navigate(path)
      return
    }
    setPendingPath(path)
    openAuth()
  }

  const handleSignedIn = () => {
    setAuthOpen(false)
    if (pendingPath) {
      navigate(pendingPath)
      setPendingPath(null)
    }
  }

  return (
    <>
    <header
      className={clsx(
        'sticky top-0 z-40 border-b transition-all duration-500 ease-silk',
        scrolled ? 'glass border-gold/30 shadow-[0_10px_30px_-24px_rgba(37,37,37,0.5)]' : 'border-gold/20 bg-cream',
      )}
    >
      <div className="shell flex h-14 items-center justify-between gap-2 lg:h-16 lg:gap-6">
          {/* Brand: menu button in the corner, logo beside it. */}
          <div className="order-1 flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label={t('common.mainMenu')}
              className={control}
            >
              <Menu size={20} strokeWidth={1.7} />
            </button>

            <button
              type="button"
              onClick={() => (user ? navigate('/profile') : openAuth())}
              aria-label={user ? t('common.profile') : t('common.login')}
              className={clsx(control, 'sm:hidden')}
            >
              <UserRound size={17} strokeWidth={1.8} />
            </button>

            <Logo size="md" className="shrink-0" wordClassName="hidden sm:inline" />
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

          {/* Mobile: cart, search, currency on the left. Desktop: search, currency, wishlist, account, cart. */}
          <div className="order-2 flex items-center gap-1.5 sm:order-3 sm:gap-2">
            <Link
              to="/cart"
              onClick={(e) => {
                if (window.matchMedia('(max-width: 639px)').matches) {
                  e.preventDefault()
                  setAuthOpen(false)
                  setCartOpen(true)
                }
              }}
              aria-label={t('common.cart')}
              className="relative order-3 flex h-9 w-9 shrink-0 items-center justify-center gap-1.5 rounded-full border border-gold bg-gold text-ink transition-colors duration-300 hover:border-gold-deep hover:bg-gold-deep sm:order-5 sm:w-auto sm:px-3.5"
            >
              <ShoppingBag size={16} strokeWidth={1.8} />
              <span className="tabular text-[11px] font-semibold sm:text-[12px]">{cartCount}</span>
            </Link>

            <button
              type="button"
              onClick={() => {
                setSearchOpen((v) => !v)
                setCurrencyOpen(false)
              }}
              aria-label={t('common.search')}
              className={clsx(control, 'order-2 sm:order-1')}
            >
              {searchOpen ? <X size={17} strokeWidth={1.8} /> : <Search size={17} strokeWidth={1.8} />}
            </button>

            <div className="order-1 sm:order-2">
              <CurrencySwitcher
                open={currencyOpen}
                onToggle={() => {
                  setCurrencyOpen((v) => !v)
                  setSearchOpen(false)
                }}
              />
            </div>

            <Link
              to="/wishlist"
              aria-label={t('common.wishlist')}
              className={clsx(control, 'relative order-4 hidden sm:flex')}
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
              className={clsx(control, 'order-5 hidden sm:flex')}
            >
              <UserRound size={17} strokeWidth={1.8} />
            </Link>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-gold/20 bg-ivory"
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

        <AnimatePresence>
          {currencyOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-gold/20 bg-ivory"
            >
              <CurrencyPanel onClose={() => setCurrencyOpen(false)} />
            </motion.div>
          )}
        </AnimatePresence>
    </header>

    <CartSheet open={cartOpen} onClose={() => setCartOpen(false)} onGo={goProtected} />
    <AuthModal
      open={authOpen}
      onClose={() => {
        setAuthOpen(false)
        setPendingPath(null)
      }}
      onSuccess={handleSignedIn}
    />
    </>
  )
}
