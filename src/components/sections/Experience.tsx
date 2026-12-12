import { useLayoutEffect, useRef } from 'react'
import { Briefcase, MapPin } from 'lucide-react'
import { experience, profile } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { useReveal } from '@/hooks/useReveal'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

export function Experience() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-progress]',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-timeline]', start: 'top 75%', end: 'bottom 60%', scrub: 0.4 } },
      )
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="experience" aria-label="Experience" className="section">
      <div className="container-site">
        <SectionHeading eyebrow="Experience" title="Four years of growing scope." />

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div data-reveal className="card h-fit p-7 lg:sticky lg:top-28">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-blush-500 text-white">
              <Briefcase size={20} aria-hidden />
            </span>
            <p className="mt-6 font-mono text-xs text-sunset-300">{experience.period}</p>
            <h3 className="mt-2 text-3xl font-semibold tracking-tight">{experience.company}</h3>
            <p className="mt-1 text-slate-200">{experience.role}</p>
            <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
              <MapPin size={14} aria-hidden /> {experience.location} · {profile.experience}
            </p>
            <p className="eyebrow mb-3 mt-7">Technologies</p>
            <ul className="flex flex-wrap gap-2">
              {experience.technologies.map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div data-timeline className="relative">
              <span className="absolute bottom-2 left-[9px] top-2 w-0.5 bg-white/10" aria-hidden />
              <span
                data-progress
                className="absolute bottom-2 left-[9px] top-2 w-0.5 origin-top"
                style={{ background: 'linear-gradient(#8b5cf6,#3b82f6,#ff66ae,#ff9a4d)' }}
                aria-hidden
              />
              <ol className="space-y-9 pl-10" aria-label="Career progression">
                {experience.milestones.map((m) => (
                  <li key={m.year} data-reveal className="relative">
                    <span className="absolute -left-10 top-2 h-5 w-5 rounded-full border-4 border-navy-950 bg-gradient-to-br from-violet-400 to-blush-400" aria-hidden />
                    <p className="text-gradient w-fit font-display text-4xl font-semibold tracking-tightest">{m.year}</p>
                    <h3 className="mt-1 text-xl font-semibold">{m.title}</h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-400">{m.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div data-reveal-group className="mt-14">
              <h3 data-reveal-item className="eyebrow mb-4">
                Responsibilities and engineering contributions
              </h3>
              <ul>
                {experience.responsibilities.map((r, i) => (
                  <li key={r} data-reveal-item className="flex gap-4 border-t border-white/10 py-4 text-[15px] leading-relaxed text-slate-300">
                    <span className="font-mono text-xs text-violet-300">{String(i + 1).padStart(2, '0')}</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
