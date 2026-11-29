import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin gradient bar at the very top showing how far the page has been read. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left"
      style={{ scaleX, background: 'var(--grad)' }}
    />
  )
}
