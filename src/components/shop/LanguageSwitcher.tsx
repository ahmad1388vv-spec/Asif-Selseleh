import { clsx } from 'clsx'
import { useAppStore, useUI } from '../../store/useStore'
import { LANGS, dirOf } from '../../lib/i18n'
import type { Lang } from '../../lib/types'

export default function LanguageSwitcher({ layout = 'pills' }: { layout?: 'pills' | 'inline' }) {
  const lang = useAppStore((s) => s.lang)
  const setLang = useAppStore((s) => s.setLang)
  const triggerFold = useUI((s) => s.triggerFold)

  const pick = (next: Lang) => {
    if (next === lang) return
    triggerFold(dirOf(next))
    setLang(next)
  }

  return (
    <div
      className={clsx('flex items-center gap-2', layout === 'pills' ? 'w-full' : 'gap-1')}
      role="group"
      aria-label="Language"
    >
      {LANGS.map((l) => {
        const active = l.code === lang
        return (
          <button
            key={l.code}
            type="button"
            onClick={() => pick(l.code)}
            aria-pressed={active}
            className={clsx(
              'flex flex-1 items-center justify-center gap-1.5 rounded-xl border text-[12px] font-semibold backdrop-blur-md transition-all duration-300',
              layout === 'pills' ? 'h-10 px-2' : 'h-8 px-2',
              active
                ? 'border-gold bg-white/40 text-ink ring-1 ring-gold shadow-[0_2px_14px_-4px_rgba(234,181,51,0.9)]'
                : 'border-white/60 bg-white/25 text-ink-muted hover:border-gold/50 hover:bg-white/45 hover:text-ink',
            )}
            title={l.label}
          >
            <span aria-hidden="true" className="text-[13px] leading-none">
              {l.flag}
            </span>
            <span className="uppercase tracking-[0.08em]">{l.code}</span>
          </button>
        )
      })}
    </div>
  )
}
