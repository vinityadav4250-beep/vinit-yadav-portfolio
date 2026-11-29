import { motion } from 'framer-motion'
import { about, personalInfo } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ScrollRevealText } from '@/components/ui/ScrollRevealText'
import { EASE, fadeUp, stagger, viewportOnce } from '@/utils/animations'

const facts: [string, string][] = [
  ['Experience', `${personalInfo.yearsOfExperience}+ years`],
  ['Company', personalInfo.company],
  ['Based in', 'Noida, IN'],
  ['Focus', '.NET + React'],
]

export function About() {
  const [lead, ...rest] = about.paragraphs

  return (
    <section id="about" className="section" aria-label="About">
      <div className="container-site">
        <SectionHeading index="01" eyebrow="About" title="Engineer of the systems behind the screens." highlight={['systems']} />

        {/* lead statement — brightens word by word on scroll */}
        <ScrollRevealText
          text={lead}
          className="max-w-5xl font-display text-[1.6rem] font-medium leading-[1.3] tracking-tight text-zinc-50 sm:text-3xl md:text-[2.5rem] md:leading-[1.25]"
        />

        {/* facts rail */}
        <motion.dl
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-16 grid grid-cols-2 border-y border-white/[0.07] md:mt-24 md:grid-cols-4"
        >
          {facts.map(([k, v], i) => (
            <motion.div
              key={k}
              variants={fadeUp}
              className={`py-6 md:px-6 md:py-8 ${i % 2 === 1 ? 'pl-6 md:pl-6' : ''} ${i > 0 ? 'md:border-l md:border-white/[0.07]' : 'md:pl-0'} ${i % 2 === 1 ? 'border-l border-white/[0.07]' : ''} ${i > 1 ? 'border-t border-white/[0.07] md:border-t-0' : ''}`}
            >
              <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">{k}</dt>
              <dd className="mt-2 font-display text-xl text-zinc-100 md:text-2xl">{v}</dd>
            </motion.div>
          ))}
        </motion.dl>

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 [&>*]:min-w-0">
          <motion.div variants={stagger(0.12)} initial="hidden" whileInView="visible" viewport={viewportOnce} className="space-y-6 text-[17px] leading-[1.8] text-zinc-400 lg:sticky lg:top-28 lg:self-start">
            <motion.p variants={fadeUp} className="eyebrow mb-2">
              The journey
            </motion.p>
            {rest.map((p, i) => (
              <motion.p key={i} variants={fadeUp}>
                {p}
              </motion.p>
            ))}
          </motion.div>

          <div>
            <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="eyebrow mb-6">
              What I focus on
            </motion.p>
            <ul aria-label="What I focus on">
              {about.focus.map((f, i) => (
                <motion.li
                  key={f.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.7, ease: EASE, delay: i * 0.04 }}
                  className="group relative grid grid-cols-[3rem_1fr] items-baseline gap-2 border-t border-white/[0.07] py-6 last:border-b"
                >
                  {/* hover wash */}
                  <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-gradient-to-r from-violet-500/[0.07] to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100" aria-hidden />
                  <span className="font-mono text-xs text-zinc-600 transition-colors duration-300 group-hover:text-violet-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium text-zinc-100 transition-transform duration-500 group-hover:translate-x-2 md:text-2xl">
                      {f.title}
                    </h3>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-zinc-500 transition-colors duration-300 group-hover:text-zinc-400">{f.text}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
