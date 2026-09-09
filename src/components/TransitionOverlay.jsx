import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function TransitionOverlay() {
  const [active, setActive] = useState(false)

  const trigger = useCallback(() => {
    if (active) return
    setActive(true)
    setTimeout(() => setActive(false), 500)
  }, [active])

  useEffect(() => {
    window.addEventListener('section-transition', trigger)
    return () => window.removeEventListener('section-transition', trigger)
  }, [trigger])

  return (
    <AnimatePresence>
      {active && (
        <>
          <motion.div
            key="bar-top"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 0 }}
            className="fixed inset-x-0 top-0 z-[70] h-1 bg-emerald-400/80"
          />
          <motion.div
            key="bar-bottom"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            exit={{ scaleX: 0 }}
            transition={{ duration: 0.25, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            style={{ originX: 1 }}
            className="fixed inset-x-0 bottom-0 z-[70] h-1 bg-emerald-400/80"
          />
          <motion.div
            key="flash"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.15, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 z-[69] bg-emerald-400"
          />
          <motion.div
            key="scanline-sweep"
            initial={{ top: '-2px' }}
            animate={{ top: '100%' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="fixed inset-x-0 z-[70] h-[2px] bg-gradient-to-r from-transparent via-emerald-300 to-transparent shadow-[0_0_20px_4px_rgba(52,211,153,0.6)]"
          />
        </>
      )}
    </AnimatePresence>
  )
}
