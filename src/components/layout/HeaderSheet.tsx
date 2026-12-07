import { useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { X, type LucideIcon } from 'lucide-react'
import { useT } from '../../store/useStore'

interface HeaderSheetProps {
  open: boolean
  onClose: () => void
  title: string
  icon: LucideIcon
  children: ReactNode
}

/**
 * Mobile header pop-up: a cream bottom sheet with a gold accent header.
 * Rendered through a portal so the sticky header's stacking context can't
 * trap it below the mobile nav.
 */
export default function HeaderSheet({ open, onClose, title, icon: Icon, children }: HeaderSheetProps) {
  const t = useT()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label={title}>
          <motion.button
            aria-label={t('common.close')}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-ink/40 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 34 }}
            className="absolute inset-x-0 bottom-0 rounded-t-[28px] border-t border-gold/30 bg-ivory shadow-lift"
          >
            <div className="mx-auto flex max-h-[80vh] w-full max-w-lg flex-col">
              <div className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-ink/15" />

              <div className="flex shrink-0 items-center justify-between px-5 pb-3 pt-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-deep">
                    <Icon size={16} strokeWidth={1.8} />
                  </span>
                  <h2 className="truncate font-display text-[19px] font-semibold text-ink">{title}</h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t('common.close')}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-cream text-ink transition-colors hover:bg-sand"
                >
                  <X size={16} strokeWidth={2} />
                </button>
              </div>

              <div className="overflow-y-auto px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">{children}</div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
