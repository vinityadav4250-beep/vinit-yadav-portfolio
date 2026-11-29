import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { HiOutlineLockClosed, HiOutlineSparkles } from 'react-icons/hi2'
import { projects } from '@/data/portfolio'
import type { Project } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EASE, fadeUp, stagger } from '@/utils/animations'
import { ProjectVisual } from './ProjectVisual'

const reveal: Variants = {
  hidden: { clipPath: 'inset(14% 10% 14% 10% round 28px)', opacity: 0, scale: 1.04 },
  visible: { clipPath: 'inset(0% 0% 0% 0% round 22px)', opacity: 1, scale: 1, transition: { duration: 1.3, ease: EASE } },
}

function Meta({ project }: { project: Project }) {
  return (
    <motion.div variants={fadeUp} className="mb-5 flex flex-wrap items-center gap-3 font-mono text-xs">
      <span className="text-violet-400">{project.index}</span>
      <span className="h-px w-6 bg-white/15" aria-hidden />
      <span className="text-zinc-500">{project.kind}</span>
      <span className="text-zinc-700">/</span>
      <span className="text-zinc-600">{project.period}</span>
      {project.status && (
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[10px] text-emerald-300">
          <HiOutlineSparkles aria-hidden /> {project.status}
        </span>
      )}
    </motion.div>
  )
}

function Lists({ project }: { project: Project }) {
  return (
    <>
      <motion.div variants={fadeUp}>
        <h4 className="eyebrow mb-4">Key features</h4>
        <ul className="space-y-2.5">
          {project.features.map((f) => (
            <li key={f} className="flex items-start gap-3 text-sm text-zinc-300">
              <span className="mt-[8px] h-px w-3 shrink-0 bg-violet-400" aria-hidden />
              {f}
            </li>
          ))}
        </ul>
      </motion.div>
      <motion.div variants={fadeUp}>
        <h4 className="eyebrow mb-4">Architecture</h4>
        <ul className="space-y-2.5">
          {project.architecture.map((a) => (
            <li key={a} className="flex items-start gap-3 text-sm text-zinc-400">
              <span className="mt-[8px] h-px w-3 shrink-0 bg-aqua-400" aria-hidden />
              {a}
            </li>
          ))}
        </ul>
      </motion.div>
    </>
  )
}

function Tech({ project }: { project: Project }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {project.tech.map((t) => (
        <li key={t} className="chip transition-colors hover:border-white/20 hover:text-zinc-50">
          {t}
        </li>
      ))}
    </ul>
  )
}

function Note({ project }: { project: Project }) {
  return (
    <p className="flex items-center gap-2 text-xs text-zinc-500">
      <HiOutlineLockClosed className="shrink-0" aria-hidden />
      {project.note}
    </p>
  )
}

/** First project: full-bleed visual with an editorial three-column brief below. */
function FeaturedProject({ project }: { project: Project }) {
  return (
    <motion.article className="group" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-120px' }} aria-labelledby={`${project.id}-title`}>
      <motion.div variants={reveal}>
        <ProjectVisual project={project} featured />
      </motion.div>
      <motion.div variants={stagger(0.08, 0.2)} className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-[1.3fr_0.85fr_0.85fr] lg:gap-14 [&>*]:min-w-0">
        <motion.div variants={fadeUp}>
          <Meta project={project} />
          <h3 id={`${project.id}-title`} className="font-display text-4xl font-semibold tracking-tightest text-zinc-50 md:text-6xl">
            {project.title}
          </h3>
          <p className="mt-5 max-w-xl leading-relaxed text-zinc-400">{project.summary}</p>
          <div className="mt-6">
            <Tech project={project} />
          </div>
        </motion.div>
        <Lists project={project} />
        <motion.div variants={fadeUp} className="border-t border-white/[0.06] pt-5 lg:col-span-3">
          <Note project={project} />
        </motion.div>
      </motion.div>
    </motion.article>
  )
}

function ProjectRow({ project, flip }: { project: Project; flip: boolean }) {
  return (
    <motion.article
      className={`group grid items-start gap-10 lg:gap-16 [&>*]:min-w-0 ${flip ? 'lg:grid-cols-[0.85fr_1.15fr]' : 'lg:grid-cols-[1.15fr_0.85fr]'}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-120px' }}
      aria-labelledby={`${project.id}-title`}
    >
      <motion.div className={`lg:sticky lg:top-28 ${flip ? 'lg:order-2' : ''}`} variants={reveal}>
        <ProjectVisual project={project} />
      </motion.div>

      <motion.div variants={stagger(0.07, 0.15)} className={flip ? 'lg:order-1' : ''}>
        <Meta project={project} />
        <motion.h3 variants={fadeUp} id={`${project.id}-title`} className="font-display text-3xl font-semibold tracking-tightest text-zinc-50 md:text-[2.75rem] md:leading-[1.05]">
          {project.title}
        </motion.h3>
        <motion.p variants={fadeUp} className="mt-5 leading-relaxed text-zinc-400">
          {project.summary}
        </motion.p>
        <motion.div variants={fadeUp} className="mt-6">
          <Tech project={project} />
        </motion.div>
        <motion.div variants={fadeUp} className="mt-9 grid gap-8 sm:grid-cols-2">
          <Lists project={project} />
        </motion.div>
        <motion.div variants={fadeUp} className="mt-9 border-t border-white/[0.06] pt-5">
          <Note project={project} />
        </motion.div>
      </motion.div>
    </motion.article>
  )
}

export function Projects() {
  const [featured, ...rest] = projects
  return (
    <section id="projects" className="section" aria-label="Featured projects">
      <div className="container-site">
        <SectionHeading
          index="04"
          eyebrow="Featured work"
          title="Platforms I've helped build and scale."
          highlight={['build', 'scale.']}
          description="Enterprise systems from my work at EBIXCASH, plus an independent product I'm building. Previews are illustrative — the production systems are confidential."
        />
        <FeaturedProject project={featured} />
        <div className="mt-32 space-y-32 md:mt-44 md:space-y-44">
          {rest.map((p, i) => (
            <ProjectRow key={p.id} project={p} flip={i % 2 === 0} />
          ))}
        </div>
      </div>
    </section>
  )
}
