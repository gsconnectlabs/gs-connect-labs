import { motion } from 'framer-motion'

// Keep initial={false} so prerendered SSR HTML is always immediately visible (opacity: 1)
// for search crawlers and slow connections, with smooth subtle motion on client view.
export default function Reveal({
  children,
  delay = 0,
  className = '',
  duration = 0.45,
}) {
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
