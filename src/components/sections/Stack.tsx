import { motion } from 'framer-motion'
import { techStack } from '@/data/portfolio'
import type { Tech } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EASE, fadeUp, stagger, viewportOnce } from '@/utils/animations'

function TechLabel({ tech }: { tech: Tech }) {
  const Icon = tech.icon
  return (
    <motion.li
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className="group/t relative"
      style={{ '--c': tech.color } as React.CSSProperties}
    >
      <span className="relative flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-white/[0.02] py-2 pl-2 pr-4 transition-[border-color,background,box-shadow] duration-300 group-hover/t:border-[color:var(--c)] group-hover/t:bg-white/[0.05] group-hover/t:shadow-[0_0_30px_-8px_var(--c)]">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.05]">
          <Icon className="h-4 w-4 text-zinc-400 transition-colors duration-300 group-hover/t:text-[color:var(--c)]" aria-hidden />
        </span>
        <span className="whitespace-nowrap text-[14px] text-zinc-300 transition-colors group-hover/t:text-zinc-50">{tech.name}</span>
      </span>
    </motion.li>
  )
}

const all = techStack.flatMap((g) => g.items).filter((t, i, a) => a.findIndex((x) => x.name === t.name) === i)
const half = Math.ceil(all.length / 2)
const rows = [all.slice(0, half), all.slice(half)]

export function Stack() {
  return (
    <section id="stack" className="section" aria-label="Tech stack">
      <div className="container-site">
        <SectionHeading
          index="02"
          eyebrow="Tech stack"
          title="A full-stack toolkit, centred on .NET."
          highlight={['.NET.']}
          description="The languages, frameworks and platforms I use to design, build, ship and operate production software."
        />

        <div className="group/list border-t border-white/[0.07]">
          {techStack.map((group, gi) => (
            <motion.div
              key={group.title}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="relative grid gap-6 border-b border-white/[0.07] py-8 transition-opacity duration-500 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-12 md:py-10 lg:group-hover/list:opacity-40 lg:hover:!opacity-100"
            >
              <motion.div variants={fadeUp} className="flex items-baseline gap-5">
                <span className="font-mono text-xs text-zinc-600">{String(gi + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-display text-3xl font-medium tracking-tight text-zinc-50 md:text-[2.6rem] md:leading-none">{group.title}</h3>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-600">
                    {group.caption} · {group.items.length}
                  </p>
                </div>
              </motion.div>
              <motion.ul variants={stagger(0.04, 0.1)} className="flex flex-wrap content-start gap-2.5" aria-label={`${group.title} technologies`}>
                {group.items.map((t) => (
                  <TechLabel key={t.name} tech={t} />
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </div>

      {/* counter-scrolling marquees */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 1.2, ease: EASE }}
        className="relative mt-20 space-y-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
        aria-hidden
      >
        {rows.map((row, ri) => (
          <div
            key={ri}
            className="flex w-max animate-marquee gap-12 motion-reduce:animate-none"
            style={{ animationDirection: ri === 1 ? 'reverse' : 'normal', animationDuration: ri === 1 ? '55s' : '45s' }}
          >
            {[...row, ...row].map((t, i) => {
              const Icon = t.icon
              return (
                <span key={i} className={`flex items-center gap-3 whitespace-nowrap font-display text-3xl font-medium md:text-5xl ${ri === 1 ? 'text-outline' : 'text-zinc-800'}`}>
                  <Icon className={`h-6 w-6 md:h-9 md:w-9 ${ri === 1 ? 'text-zinc-800' : ''}`} />
                  {t.name}
                </span>
              )
            })}
          </div>
        ))}
      </motion.div>
    </section>
  )
}
