import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Lock, Mail, UserRound } from 'lucide-react'
import Logo from '../components/brand/Logo'
import { useAppStore, useT } from '../store/useStore'
import { img, PHOTOS } from '../data/images'

export default function Auth({ mode }: { mode: 'login' | 'register' }) {
  const t = useT()
  const signIn = useAppStore((s) => s.signIn)
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const isRegister = mode === 'register'

  return (
    <div className="shell py-8 lg:py-12">
      <div className="grid overflow-hidden rounded-[26px] border border-line bg-white lg:grid-cols-[1fr_1.05fr] lg:rounded-[32px]">
        <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-16">
          <Logo size="md" />
          <h1 className="h-serif mt-8 text-[34px] leading-[0.95] text-ink sm:text-[44px]">
            {isRegister ? t('auth.registerTitle') : t('auth.loginTitle')}
          </h1>
          <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-ink-muted">
            {isRegister ? t('auth.registerSub') : t('auth.loginSub')}
          </p>

          <form
            className="mt-7 space-y-3.5"
            onSubmit={(e) => {
              e.preventDefault()
              signIn(
                isRegister ? name || 'Selseleh Member' : email.split('@')[0] || 'Selseleh Member',
                email || 'member@myselseleh.com',
              )
              navigate('/profile')
            }}
          >
            {isRegister && (
              <label className="flex h-11 items-center gap-2.5 rounded-xl border border-ink/12 bg-ivory px-3.5 focus-within:border-gold">
                <UserRound size={15} className="text-ink-faint" />
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('common.name')}
                  required
                  className="h-full flex-1 bg-transparent text-[13px] focus:outline-none"
                />
              </label>
            )}
            <label className="flex h-11 items-center gap-2.5 rounded-xl border border-ink/12 bg-ivory px-3.5 focus-within:border-gold">
              <Mail size={15} className="text-ink-faint" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('common.email')}
                required
                className="h-full flex-1 bg-transparent text-[13px] focus:outline-none"
              />
            </label>
            <label className="flex h-11 items-center gap-2.5 rounded-xl border border-ink/12 bg-ivory px-3.5 focus-within:border-gold">
              <Lock size={15} className="text-ink-faint" />
              <input
                type="password"
                placeholder={t('auth.password')}
                required
                minLength={4}
                className="h-full flex-1 bg-transparent text-[13px] focus:outline-none"
              />
            </label>
            {isRegister && (
              <label className="flex h-11 items-center gap-2.5 rounded-xl border border-ink/12 bg-ivory px-3.5 focus-within:border-gold">
                <Lock size={15} className="text-ink-faint" />
                <input
                  type="password"
                  placeholder={t('auth.confirm')}
                  required
                  minLength={4}
                  className="h-full flex-1 bg-transparent text-[13px] focus:outline-none"
                />
              </label>
            )}

            <button type="submit" className="btn-gold h-11 w-full text-[12.5px]">
              {isRegister ? t('auth.create') : t('auth.signIn')}
              <ArrowRight size={14} className="rtl:rotate-180" />
            </button>
          </form>

          <p className="mt-4 text-[11.5px] text-ink-faint">{t('auth.demo')}</p>

          <p className="mt-6 text-[12px] text-ink-muted">
            {isRegister ? t('auth.haveAccount') : t('auth.noAccount')}{' '}
            <Link
              to={isRegister ? '/login' : '/register'}
              className="font-semibold text-gold-deep hover:text-ink"
            >
              {isRegister ? t('common.login') : t('common.register')}
            </Link>
          </p>
        </div>

        <div className="relative hidden min-h-[560px] lg:block">
          <img
            src={img(isRegister ? PHOTOS.knitBrown : PHOTOS.noirGold, 1400)}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-10">
            <p className="font-display text-[28px] leading-tight text-ivory">{t('footer.tagline')}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
