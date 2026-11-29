import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE, fadeUp, stagger, viewportOnce } from '@/utils/animations'
import { SplitText } from './SplitText'

interface SectionHeadingProps {
  index: string
  eyebrow: string
  title: string
  description?: ReactNode
  /** words in the title that get the gradient treatment */
  highlight?: string[]
}

/**
 * Editorial section opener: an index rule that draws across the page, then a large
 * title with the description set off to the side on wide screens.
 */
export function SectionHeading({ index, eyebrow, title, description, highlight = [] }: SectionHeadingProps) {
  return (
    <motion.header variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportOnce} className="mb-16 md:mb-24">
      <div className="mb-10 flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500 md:mb-14">
        <motion.span variants={fadeUp} className="text-violet-400">
          {index}
        </motion.span>
        <motion.span variants={fadeUp}>{eyebrow}</motion.span>
        <span className="relative h-px flex-1 overflow-hidden bg-white/[0.06]" aria-hidden>
          <motion.span
            className="absolute inset-0 origin-left"
            style={{ background: 'linear-gradient(90deg, rgba(167,139,250,0.7), rgba(96,165,250,0.3), transparent)' }}
            variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 1.4, ease: EASE } } }}
          />
        </span>
        <motion.span variants={fadeUp} className="hidden text-zinc-600 sm:inline">
          Vinit Yadav
        </motion.span>
      </div>

      <div className="grid items-end gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
        <h2 className="text-[2.4rem] font-semibold leading-[1.02] tracking-tightest sm:text-6xl lg:text-[4.6rem]">
          <SplitText text={title} highlight={highlight} />
        </h2>
        {description && (
          <motion.p variants={fadeUp} className="max-w-md text-base leading-relaxed text-zinc-400 lg:pb-3">
            {description}
          </motion.p>
        )}
      </div>
    </motion.header>
  )
}
