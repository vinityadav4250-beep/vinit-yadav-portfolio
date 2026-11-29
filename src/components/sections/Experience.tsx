import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { HiOutlineMapPin } from 'react-icons/hi2'
import { experience } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EASE, fadeUp, stagger, viewportOnce } from '@/utils/animations'

function Duty({ text, i }: { text: string; i: number }) {
  // each item lights up as its own top crosses the lower part of the viewport,
  // in step with the progress line (which tracks the same 75% line)
  const ref = useRef<HTMLLIElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 82%', 'start 68%'] })
  const dotScale = useTransform(scrollYProgress, [0, 1], [0.6, 1])
  const textOpacity = useTransform(scrollYProgress, [0, 1], [0.4, 1])

  return (
    <li ref={ref} className="relative grid grid-cols-[2.5rem_1fr] gap-3 py-5 md:py-6">
      <motion.span style={{ scale: dotScale }} className="relative z-10 mt-[0.4rem] flex h-[11px] w-[11px] items-center justify-center justify-self-start rounded-full border border-white/20 bg-ink-950" aria-hidden>
        <motion.span style={{ opacity: scrollYProgress }} className="h-[5px] w-[5px] rounded-full bg-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
      </motion.span>
      <motion.div style={{ opacity: textOpacity }}>
        <span className="font-mono text-[11px] text-zinc-600">{String(i + 1).padStart(2, '0')}</span>
        <p className="mt-1 text-[16px] leading-relaxed text-zinc-200 md:text-[17px]">{text}</p>
      </motion.div>
    </li>
  )
}

export function Experience() {
  const trackRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress: trackProgress } = useScroll({ target: trackRef, offset: ['start 85%', 'end 55%'] })
  const trackScale = useSpring(trackProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress: listProgressRaw } = useScroll({ target: listRef, offset: ['start 75%', 'end 75%'] })
  const listProgress = useSpring(listProgressRaw, { stiffness: 120, damping: 30, mass: 0.3 })

  const total = experience.responsibilities.length

  return (
    <section id="experience" className="section" aria-label="Experience">
      <div className="container-site">
        <SectionHeading
          index="03"
          eyebrow="Experience"
          title="Four years shipping production systems."
          highlight={['production']}
          description="One company, three platforms, steadily growing scope — from feature work to API design and cross-team contracts."
        />

        {/* career track */}
        <ol ref={trackRef} className="relative mb-24 grid gap-10 md:mb-32 md:grid-cols-3 md:gap-8" aria-label="Career progression">
          <span className="absolute left-0 right-0 top-[5.625rem] hidden h-px bg-white/[0.07] md:block" aria-hidden />
          <motion.span
            className="absolute left-0 right-0 top-[5.625rem] hidden h-px origin-left md:block"
            style={{ scaleX: trackScale, background: 'linear-gradient(90deg,#a78bfa,#60a5fa,#67e8f9)' }}
            aria-hidden
          />
          {experience.progression.map((step, i) => {
            const last = i === experience.progression.length - 1
            return (
              <motion.li
                key={step.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.15 }}
                className="relative"
              >
                <p className={`font-display text-6xl font-semibold leading-none tracking-tightest md:text-7xl ${last ? 'text-gradient' : 'text-outline'}`}>{step.year}</p>
                <span
                  className={`relative z-10 mt-3 hidden h-3 w-3 rounded-full border-2 md:block ${
                    last ? 'border-aqua-300 bg-aqua-300 shadow-[0_0_16px_rgba(103,232,249,0.8)]' : 'border-violet-400 bg-ink-950'
                  }`}
                  aria-hidden
                />
                <h3 className="mt-5 font-display text-2xl font-medium text-zinc-50">{step.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-500">{step.text}</p>
                {last && <span className="mt-4 inline-block rounded-full border border-aqua-300/30 bg-aqua-300/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-aqua-300">Current</span>}
              </motion.li>
            )
          })}
        </ol>

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 [&>*]:min-w-0">
          {/* role meta, pinned */}
          <motion.div variants={stagger(0.08)} initial="hidden" whileInView="visible" viewport={viewportOnce} className="lg:sticky lg:top-28 lg:self-start">
            <motion.p variants={fadeUp} className="font-mono text-xs uppercase tracking-[0.2em] text-violet-400">
              {experience.period}
            </motion.p>
            <motion.h3 variants={fadeUp} className="mt-4 font-display text-5xl font-semibold tracking-tightest text-zinc-50 md:text-7xl">
              {experience.company}
            </motion.h3>
            <motion.p variants={fadeUp} className="mt-4 text-lg text-zinc-300">
              {experience.role}
            </motion.p>
            <motion.p variants={fadeUp} className="mt-3 flex items-center gap-1.5 text-sm text-zinc-500">
              <HiOutlineMapPin aria-hidden /> {experience.location}
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 hidden h-px w-24 lg:block" style={{ background: 'var(--grad)' }} aria-hidden />
            <motion.p variants={fadeUp} className="mt-6 hidden max-w-xs font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-zinc-600 lg:block">
              Key responsibilities · {total} areas of ownership
            </motion.p>
          </motion.div>

          {/* responsibilities with scroll-linked progress line */}
          <ol ref={listRef} className="relative" aria-label="Key responsibilities">
            <span className="absolute bottom-6 left-[5px] top-6 w-px bg-white/[0.07]" aria-hidden />
            <motion.span
              className="absolute left-[5px] top-6 w-px origin-top"
              style={{ scaleY: listProgress, bottom: '1.5rem', background: 'linear-gradient(#a78bfa,#60a5fa,#67e8f9)' }}
              aria-hidden
            />
            {experience.responsibilities.map((r, i) => (
              <Duty key={i} text={r} i={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
