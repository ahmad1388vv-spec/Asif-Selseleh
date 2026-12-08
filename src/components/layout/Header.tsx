import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Coins, Heart, Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react'
import { clsx } from 'clsx'
import Logo, { LogoMark } from '../brand/Logo'
import CurrencyPanel from '../shop/CurrencyPanel'
import { useAppStore, useT, useUI } from '../../store/useStore'
import { HEADER_NAV } from '../../lib/nav'
import { dirOf } from '../../lib/i18n'

/** Soft circular control shared by every icon button in the header. */
const circleBtn =
  'flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sand text-ink transition-colors duration-300 hover:bg-sanddeep'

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
  const [currencyOpen, setCurrencyOpen] = useState(false)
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
    setCurrencyOpen(false)
  }, [pathname])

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
          {/* Start of the bar: menu, account shortcut, brand mark. In RTL the
              whole group mirrors to the right, so the drawer opens from the
              same side as the button that triggers it. */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label={t('common.mainMenu')}
              className={circleBtn}
            >
              <Menu size={19} strokeWidth={1.7} />
            </button>

            <Link
              to={user ? '/profile' : '/login'}
              aria-label={user ? t('common.profile') : t('common.login')}
              className={clsx(circleBtn, 'sm:hidden')}
            >
              <UserRound size={18} strokeWidth={1.8} />
            </Link>

            <Link
              to="/"
              aria-label="Selseleh — home"
              className="flex h-10 w-10 shrink-0 items-center justify-center sm:hidden"
            >
              <LogoMark size={28} />
            </Link>

            <Logo size="md" className="hidden sm:inline-flex" />
          </div>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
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

          {/* End of the bar: currency, search, wishlist, account, cart. */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => {
                setCurrencyOpen((v) => !v)
                setSearchOpen(false)
              }}
              aria-haspopup="listbox"
              aria-expanded={currencyOpen}
              aria-label={t('common.currency')}
              className={clsx(
                'flex h-10 items-center gap-1.5 rounded-full border px-2.5 text-[11.5px] font-semibold text-ink transition-colors duration-300 sm:px-3 sm:text-[12px]',
                currencyOpen
                  ? 'border-gold bg-white'
                  : 'border-ink/10 bg-sand hover:bg-sanddeep',
              )}
            >
              <span className="tabular tracking-[0.06em]">{currency}</span>
              <Coins size={14} className="text-gold-deep" strokeWidth={1.8} />
            </button>

            <button
              type="button"
              onClick={() => {
                setSearchOpen((v) => !v)
                setCurrencyOpen(false)
              }}
              aria-label={t('common.search')}
              className={circleBtn}
            >
              {searchOpen ? <X size={17} strokeWidth={1.8} /> : <Search size={17} strokeWidth={1.8} />}
            </button>

            <Link
              to="/wishlist"
              aria-label={t('common.wishlist')}
              className={clsx(circleBtn, 'relative hidden sm:flex')}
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
              className={clsx(circleBtn, 'hidden sm:flex')}
            >
              <UserRound size={17} strokeWidth={1.8} />
            </Link>

            <Link
              to="/cart"
              aria-label={t('common.cart')}
              className="relative flex h-10 w-10 shrink-0 items-center justify-center gap-0.5 rounded-full bg-gold text-ink transition-colors duration-300 hover:bg-gold-deep"
            >
              <ShoppingBag size={15} strokeWidth={1.9} />
              <span className="tabular text-[10.5px] font-bold">{cartCount}</span>
            </Link>
          </div>
        </div>

        <AnimatePresence>
          {currencyOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-line bg-ivory"
            >
              <CurrencyPanel onSelect={() => setCurrencyOpen(false)} />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-line bg-white/70"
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
    </>
  )
}
