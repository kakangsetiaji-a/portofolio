import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function SectionReveal({ children }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.1, margin: '0px 0px -5% 0px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60, scale: 0.96, filter: 'blur(8px)' }}
      animate={
        inView
          ? { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
          : { opacity: 0, y: 60, scale: 0.96, filter: 'blur(8px)' }
      }
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
