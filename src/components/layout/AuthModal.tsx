import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Lock, Mail, UserRound, X } from 'lucide-react'
import { clsx } from 'clsx'
import { useAppStore, useT } from '../../store/useStore'

interface AuthModalProps {
  open: boolean
  onClose: () => void
  onSuccess: () => void
}

/** Registration / login pop-up, shared by the account button and the cart guard. */
export default function AuthModal({ open, onClose, onSuccess }: AuthModalProps) {
  const t = useT()
  const signIn = useAppStore((s) => s.signIn)
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const isRegister = mode === 'register'
  const field = 'flex h-11 items-center gap-2.5 rounded-xl border border-gold/25 bg-ivory/80 px-3.5 focus-within:border-gold'

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-label={isRegister ? t('auth.registerTitle') : t('auth.loginTitle')}
    >
      <div className="absolute inset-0 bg-ink/45 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-sm rounded-t-[26px] border border-gold/30 bg-cream p-5 pb-6 shadow-lift sm:rounded-[26px] sm:p-7"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="eyebrow">{t('common.account')}</p>
            <h2 className="h-serif mt-1 text-[26px] leading-tight text-ink">
              {isRegister ? t('auth.registerTitle') : t('auth.loginTitle')}
            </h2>
            <p className="mt-1 text-[11.5px] leading-relaxed text-ink-muted">
              {isRegister ? t('auth.registerSub') : t('auth.loginSub')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('common.close')}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-ivory/70 text-ink transition-colors hover:border-gold"
          >
            <X size={15} strokeWidth={1.9} />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-1 rounded-full border border-gold/25 bg-ivory/70 p-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={clsx(
              'h-8 rounded-full text-[11.5px] font-semibold transition-colors duration-300',
              !isRegister ? 'bg-gold text-ink' : 'text-ink-muted hover:text-ink',
            )}
          >
            {t('common.login')}
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={clsx(
              'h-8 rounded-full text-[11.5px] font-semibold transition-colors duration-300',
              isRegister ? 'bg-gold text-ink' : 'text-ink-muted hover:text-ink',
            )}
          >
            {t('common.register')}
          </button>
        </div>

        <form
          className="mt-4 space-y-2.5"
          onSubmit={(e) => {
            e.preventDefault()
            signIn(
              isRegister ? name || 'Selseleh Member' : email.split('@')[0] || 'Selseleh Member',
              email || 'member@myselseleh.com',
            )
            onSuccess()
          }}
        >
          {isRegister && (
            <label className={field}>
              <UserRound size={15} className="shrink-0 text-ink-faint" />
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('common.name')}
                required
                className="h-full min-w-0 flex-1 bg-transparent text-[13px] focus:outline-none"
              />
            </label>
          )}
          <label className={field}>
            <Mail size={15} className="shrink-0 text-ink-faint" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('common.email')}
              required
              className="h-full min-w-0 flex-1 bg-transparent text-[13px] focus:outline-none"
            />
          </label>
          <label className={field}>
            <Lock size={15} className="shrink-0 text-ink-faint" />
            <input
              type="password"
              placeholder={t('auth.password')}
              required
              minLength={4}
              className="h-full min-w-0 flex-1 bg-transparent text-[13px] focus:outline-none"
            />
          </label>
          {isRegister && (
            <label className={field}>
              <Lock size={15} className="shrink-0 text-ink-faint" />
              <input
                type="password"
                placeholder={t('auth.confirm')}
                required
                minLength={4}
                className="h-full min-w-0 flex-1 bg-transparent text-[13px] focus:outline-none"
              />
            </label>
          )}

          <button type="submit" className="btn-gold h-11 w-full text-[12.5px]">
            {isRegister ? t('auth.create') : t('auth.signIn')}
            <ArrowRight size={14} className="rtl:rotate-180" />
          </button>
        </form>

        <p className="mt-3 text-[10.5px] text-ink-faint">{t('auth.demo')}</p>
        <p className="mt-3 text-[11.5px] text-ink-muted">
          {isRegister ? t('auth.haveAccount') : t('auth.noAccount')}{' '}
          <button
            type="button"
            onClick={() => setMode(isRegister ? 'login' : 'register')}
            className="font-semibold text-gold-deep transition-colors hover:text-ink"
          >
            {isRegister ? t('common.login') : t('common.register')}
          </button>
        </p>
      </motion.div>
    </div>
  )
}
