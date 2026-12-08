import { AnimatePresence, motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useUI } from '../../store/useStore'

export default function Toaster() {
  const toast = useUI((s) => s.toast)
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4 lg:bottom-8">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-w-full items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-[12.5px] font-medium text-ivory shadow-lift"
            role="status"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold text-ink">
              <Check size={12} strokeWidth={3} />
            </span>
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
