import { motion } from 'framer-motion'
import { HiArrowUpRight, HiOutlineCheckBadge, HiOutlineAcademicCap } from 'react-icons/hi2'
import { FaLinkedinIn, FaMicrosoft } from 'react-icons/fa6'
import { certifications } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EASE, viewportOnce } from '@/utils/animations'

export function Certifications() {
  return (
    <section id="certifications" className="section" aria-label="Certifications">
      <div className="container-site">
        <SectionHeading
          index="05"
          eyebrow="Certifications"
          title="Investing in AI, the Microsoft way."
          highlight={['AI,']}
          description="Certificates and course badges from Microsoft, LinkedIn Learning and Microsoft Learn — covering generative AI, AI agents, Azure AI services and cloud architecture."
        />

        <div className="mb-4 hidden grid-cols-[3rem_1.6fr_1fr_8rem_2.5rem] gap-6 px-2 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600 md:grid">
          <span>#</span>
          <span>Credential</span>
          <span>Issuer</span>
          <span>Issued</span>
          <span />
        </div>

        <ul className="border-t border-white/[0.07]">
          {certifications.map((cert, i) => (
            <motion.li
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
              className="border-b border-white/[0.07]"
            >
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Open"
                aria-label={`View ${cert.kind === 'Course badge' ? 'badge' : 'certificate'}: ${cert.title} by ${cert.issuer} (opens in a new tab)`}
                className="group relative grid grid-cols-[2.5rem_1fr_2.5rem] items-start gap-x-4 gap-y-2 px-2 py-7 md:grid-cols-[3rem_1.6fr_1fr_8rem_2.5rem] md:items-center md:gap-6 md:py-9"
              >
                {/* hover wash */}
                <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-gradient-to-r from-violet-500/[0.08] via-azure-500/[0.04] to-transparent transition-transform duration-500 ease-out group-hover:scale-y-100" aria-hidden />

                <span className="pt-1 font-mono text-xs text-zinc-600 transition-colors group-hover:text-violet-400 md:pt-0">{String(i + 1).padStart(2, '0')}</span>

                <div className="min-w-0">
                  <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-violet-400">
                    <HiOutlineCheckBadge className="h-3.5 w-3.5 text-emerald-300" aria-hidden />
                    {cert.kind}
                  </p>
                  <h3 className="font-display text-xl font-medium leading-snug tracking-tight text-zinc-100 transition-transform duration-500 group-hover:translate-x-1.5 md:text-[1.7rem]">
                    {cert.title}
                  </h3>
                  {/* details slide open on hover (always open on touch) */}
                  <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr] md:group-focus-visible:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <ul className="flex flex-wrap gap-2 pt-4" aria-label="Skills covered">
                        {cert.skills.map((s) => (
                          <li key={s} className="chip">
                            {s}
                          </li>
                        ))}
                      </ul>
                      {(cert.duration || cert.credentialId) && (
                        <p className="mt-3 font-mono text-[10px] text-zinc-600">
                          {cert.duration && <>Duration {cert.duration}</>}
                          {cert.duration && cert.credentialId && ' · '}
                          {cert.credentialId && <>Credential ID {cert.credentialId}</>}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <span className="col-start-3 row-start-1 flex h-10 w-10 items-center justify-center justify-self-end rounded-full border border-white/10 text-zinc-400 transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-zinc-50 group-hover:text-ink-950 md:col-start-5">
                  <HiArrowUpRight className="h-4 w-4" aria-hidden />
                </span>

                <div className="col-start-2 flex items-center gap-2.5 text-sm text-zinc-400 md:col-start-3 md:row-start-1">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03]">
                    {cert.platform === 'LinkedIn Learning' ? (
                      <FaLinkedinIn className="h-3.5 w-3.5 text-[#4ea3e6]" aria-hidden />
                    ) : (
                      <HiOutlineAcademicCap className="h-4 w-4 text-aqua-300" aria-hidden />
                    )}
                  </span>
                  <span className="leading-tight">
                    <span className="flex items-center gap-1.5 text-zinc-200">
                      <FaMicrosoft className="h-3 w-3 text-zinc-500" aria-hidden />
                      {cert.issuer}
                    </span>
                    <span className="text-xs text-zinc-500">{cert.platform}</span>
                  </span>
                </div>

                <time dateTime={cert.isoDate} className="col-start-2 font-mono text-xs text-zinc-500 md:col-start-4 md:row-start-1">
                  {cert.date}
                </time>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
