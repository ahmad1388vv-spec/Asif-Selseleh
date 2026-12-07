import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { LogOut, ShoppingBag, UserRound, X } from 'lucide-react'
import { clsx } from 'clsx'
import { useAppStore, useT, useUI } from '../../store/useStore'
import { MAIN_NAV } from '../../lib/nav'
import { dirOf } from '../../lib/i18n'
import LanguageSwitcher from '../shop/LanguageSwitcher'
import CurrencySwitcher from '../shop/CurrencySwitcher'
import { LogoMark } from '../brand/Logo'

/** The menu button sits at the end of the bar on mobile and at the start from sm up. */
function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia('(min-width: 640px)').matches)

  useEffect(() => {
    const query = window.matchMedia('(min-width: 640px)')
    const onChange = () => setIsDesktop(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return isDesktop
}

export default function Sidebar() {
  const open = useUI((s) => s.sidebarOpen)
  const setOpen = useUI((s) => s.setSidebarOpen)
  const t = useT()
  const lang = useAppStore((s) => s.lang)
  const user = useAppStore((s) => s.user)
  const signOut = useAppStore((s) => s.signOut)
  const orders = useAppStore((s) => s.orders)
  const wishlist = useAppStore((s) => s.wishlist)
  const location = useLocation()
  const dir = dirOf(lang)
  const isDesktop = useIsDesktop()
  // Slide in from the same side as the menu button that opened the drawer.
  const fromStart = isDesktop
  const offscreen = fromStart
    ? dir === 'rtl'
      ? '100%'
      : '-100%'
    : dir === 'rtl'
      ? '-100%'
      : '100%'

  useEffect(() => setOpen(false), [location.pathname, setOpen])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, setOpen])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <motion.button
            aria-label={t('common.close')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 h-full w-full cursor-default bg-ink/35 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: offscreen }}
            animate={{ x: 0 }}
            exit={{ x: offscreen }}
            transition={{ type: 'spring', stiffness: 260, damping: 32 }}
            className={clsx(
              'glass absolute inset-y-0 flex w-[min(89vw,404px)] flex-col border-white/60 shadow-lift',
              fromStart ? 'start-0 rounded-e-[28px] border-e' : 'end-0 rounded-s-[28px] border-s',
            )}
            aria-label={t('common.mainMenu')}
          >
            {/* Account */}
            <div className="relative px-6 pb-5 pt-6">
              <button
                onClick={() => setOpen(false)}
                aria-label={t('common.close')}
                className="absolute end-4 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-ink transition-colors hover:bg-white"
              >
                <X size={16} strokeWidth={2} />
              </button>

              <div className="flex items-center gap-3 pe-8">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-ink shadow-gold">
                  {user ? (
                    <span className="font-display text-xl font-semibold">{user.name.charAt(0)}</span>
                  ) : (
                    <UserRound size={20} strokeWidth={1.8} />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-[19px] font-semibold leading-tight text-ink">
                    {user ? user.name : t('common.guest')}
                  </p>
                  <p className="truncate text-[11.5px] text-ink-muted">
                    {user ? t('common.welcome') : t('common.welcome')}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-faint">
                  {t('common.language')}
                </p>
                <LanguageSwitcher />
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <Link
                  to={user ? '/profile' : '/login'}
                  className="flex h-11 items-center justify-center gap-2 rounded-xl bg-sand text-[12.5px] font-semibold text-ink transition-colors hover:bg-sanddeep"
                >
                  <UserRound size={15} strokeWidth={1.8} className="text-gold-deep" />
                  {t('common.profile')}
                </Link>
                <Link
                  to="/orders"
                  className="relative flex h-11 items-center justify-center gap-2 rounded-xl border border-ink/8 bg-white/70 text-[12.5px] font-semibold text-ink transition-colors hover:bg-white"
                >
                  <ShoppingBag size={15} strokeWidth={1.8} className="text-gold-deep" />
                  {t('common.orders')}
                  {orders.length > 0 && (
                    <span className="absolute -end-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[9px] font-bold text-ink">
                      {orders.length}
                    </span>
                  )}
                </Link>
              </div>
            </div>

            <div className="mx-6 h-px bg-line" />

            {/* Menu */}
            <div className="flex-1 overflow-y-auto px-3 py-5">
              <p className="px-3 pb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-faint">
                {t('common.mainMenu')}
              </p>
              <nav className="space-y-0.5">
                {MAIN_NAV.map((item) => {
                  const Icon = item.icon
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        clsx(
                          'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13.5px] font-medium transition-all duration-300',
                          isActive
                            ? 'bg-white text-ink shadow-[0_2px_10px_-6px_rgba(37,37,37,0.35)]'
                            : 'text-ink-muted hover:bg-white/60 hover:text-ink',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            className={clsx(
                              'flex h-7 w-7 items-center justify-center rounded-lg transition-colors',
                              isActive ? 'bg-gold/20 text-gold-deep' : 'text-ink-faint group-hover:text-gold-deep',
                            )}
                          >
                            <Icon size={15} strokeWidth={1.9} />
                          </span>
                          <span className="flex-1">{t(item.labelKey)}</span>
                          {item.badge === 'hot' && (
                            <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.1em] text-gold-deep">
                              {t('common.hot')}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  )
                })}
              </nav>

              {wishlist.length > 0 && (
                <Link
                  to="/wishlist"
                  className="mt-4 flex items-center justify-between rounded-xl bg-white/60 px-3 py-2.5 text-[12px] text-ink-muted transition-colors hover:bg-white"
                >
                  {t('common.wishlist')}
                  <span className="tabular font-semibold text-ink">{wishlist.length}</span>
                </Link>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-line px-6 py-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-ink-faint">
                  {t('common.currency')}
                </span>
                <CurrencySwitcher compact />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[10.5px] text-ink-faint">
                  <LogoMark size={14} /> myselseleh.com
                </span>
                {user ? (
                  <button
                    onClick={() => {
                      signOut()
                      setOpen(false)
                    }}
                    className="flex items-center gap-1.5 text-[11px] font-medium text-ink-muted transition-colors hover:text-ink"
                  >
                    <LogOut size={13} /> {t('common.logout')}
                  </button>
                ) : (
                  <div className="flex items-center gap-2 text-[11px] font-medium">
                    <Link to="/login" className="text-ink-muted hover:text-ink">
                      {t('common.login')}
                    </Link>
                    <span className="text-ink-faint">/</span>
                    <Link to="/register" className="text-gold-deep hover:text-ink">
                      {t('common.register')}
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
