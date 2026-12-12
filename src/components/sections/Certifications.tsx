import { useRef } from 'react'
import { ArrowUpRight, Award } from 'lucide-react'
import { certifications } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useReveal } from '@/hooks/useReveal'

export function Certifications() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)
  return (
    <section ref={root} id="certifications" aria-label="Certifications" className="section !py-16">
      <div className="container-site">
        <SectionHeading eyebrow="Certifications" title="Learning with Microsoft." />
        <ul data-reveal-group className="grid gap-4 md:grid-cols-2">
          {certifications.map((c) => (
            <li key={c.title} data-reveal-item>
              <a
                href={c.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card group flex h-full gap-4 p-5 transition duration-300 hover:-translate-y-1 hover:border-white/25"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-sunset-300">
                  <Award size={20} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-violet-300">
                    {c.kind} · <time dateTime={c.isoDate}>{c.date}</time>
                  </span>
                  <span className="mt-1.5 block font-display text-lg font-semibold leading-snug text-white">{c.title}</span>
                  <span className="mt-1 block text-xs text-slate-400">
                    {c.issuer} · {c.platform}
                  </span>
                  <span className="mt-3 flex flex-wrap gap-1.5">
                    {c.skills.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </span>
                </span>
                <ArrowUpRight size={18} className="shrink-0 text-slate-500 transition group-hover:text-white" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
