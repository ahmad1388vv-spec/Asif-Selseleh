import { AnimatePresence, motion } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * Header pop-up: a full-width panel that drops open directly below the
 * sticky header (no dimming backdrop), so the page stays visible beneath.
 */
export default function HeaderPanel({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-full z-50 overflow-hidden border-b border-gold/20 bg-ivory shadow-lift"
        >
          <div className="max-h-[calc(100vh-5rem)] overflow-y-auto">{children}</div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
