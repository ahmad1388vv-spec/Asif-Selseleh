import { AnimatePresence, motion } from 'framer-motion'
import { useUI } from '../../store/useStore'

/** The "page fold": a gold-edged wipe that makes an RTL/LTR switch feel physical. */
export default function PageFold() {
  const fold = useUI((s) => s.fold)
  const dir = useUI((s) => s.foldDir)

  return (
    <AnimatePresence>
      {fold > 0 && (
        <motion.div
          key={fold}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90]"
          initial={{ x: dir === 'rtl' ? '100%' : '-100%' }}
          animate={{ x: dir === 'rtl' ? '-100%' : '100%' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
        >
          <div
            className="h-full w-full"
            style={{
              background:
                'linear-gradient(100deg, rgba(245,233,223,0.96) 0%, rgba(255,249,243,0.94) 55%, rgba(234,181,51,0.35) 100%)',
              boxShadow: '0 0 120px 40px rgba(234,181,51,0.25)',
            }}
          />
          <div className="absolute inset-y-0 end-0 w-[2px] bg-gold/70" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
