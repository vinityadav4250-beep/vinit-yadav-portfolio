import { useRef, useState } from 'react'
import type { MouseEvent } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import type { Project } from '@/data/portfolio'

/**
 * Project preview: an illustrative stock photo (the real systems are confidential),
 * tinted with the project's accent, with in-frame parallax and a subtle 3D tilt.
 */

const tints: Record<Project['accent'], string> = {
  violet: 'rgba(124,58,237,0.38)',
  cyan: 'rgba(34,211,238,0.28)',
  blue: 'rgba(59,130,246,0.34)',
  emerald: 'rgba(16,185,129,0.30)',
}

export function ProjectVisual({ project, featured = false }: { project: Project; featured?: boolean }) {
  const [loaded, setLoaded] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const tint = tints[project.accent]

  // parallax: the photo drifts inside its frame while the section scrolls
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-7%', '7%'])

  // tilt toward the pointer
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })
  const ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 })
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 6)
    rx.set(((e.clientY - r.top) / r.height - 0.5) * -6)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <div ref={ref} className="[perspective:1600px]" onMouseMove={onMove} onMouseLeave={onLeave}>
      <motion.figure
        style={{ rotateX: rx, rotateY: ry }}
        className={`relative w-full overflow-hidden rounded-[1.4rem] border border-white/[0.08] bg-ink-900 shadow-[0_50px_120px_-40px_rgba(0,0,0,0.95)] will-change-transform ${
          featured ? 'aspect-[16/10] md:aspect-[21/10]' : 'aspect-[16/11]'
        }`}
      >
        <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]">
        <motion.img
          src={`${import.meta.env.BASE_URL}${project.image}`}
          alt={project.imageAlt}
          width={1400}
          height={962}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          style={{ y: imgY }}
          className={`absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover transition-[opacity,filter] duration-[1200ms] ease-out ${
            loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'
          }`}
        />
        </div>

        {/* accent tint + vignette so photos sit inside the dark palette */}
        <div
          className="pointer-events-none absolute inset-0 mix-blend-color transition-opacity duration-700 group-hover:opacity-50"
          style={{ background: `linear-gradient(135deg, ${tint}, transparent 70%)` }}
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(5,5,7,0)_40%,rgba(5,5,7,0.55)_72%,rgba(5,5,7,0.92)_100%)]" aria-hidden />
        {/* light sweep on hover */}
        <div
          className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(105deg,transparent_40%,rgba(255,255,255,0.08)_50%,transparent_60%)] transition-transform duration-[1400ms] ease-out group-hover:translate-x-full"
          aria-hidden
        />
        <div className="pointer-events-none absolute inset-0 rounded-[1.4rem] ring-1 ring-inset ring-white/[0.06]" aria-hidden />

        <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-7">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300">
            <span className="text-zinc-500">{project.index}</span>
            <span className="hidden sm:inline"> / {project.title}</span>
          </span>
          <span className="shrink-0 rounded-full border border-white/15 bg-ink-950/60 px-2.5 py-1 font-mono text-[10px] text-zinc-400 backdrop-blur">
            Illustrative photo
          </span>
        </figcaption>
      </motion.figure>
    </div>
  )
}
