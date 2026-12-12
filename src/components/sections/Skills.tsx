import { useRef } from 'react'
import { otherTools, skillGroups } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SkillCard } from '@/components/ui/SkillCard'
import { useReveal } from '@/hooks/useReveal'

export function Skills() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)
  return (
    <section ref={root} id="skills" aria-label="Technical skills" className="section">
      <div className="container-site">
        <SectionHeading
          eyebrow="Technical skills"
          title="The toolkit behind the work."
          description="Backend first, with the front end, data and cloud skills to ship complete features."
        />
        <div data-reveal-group className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((g) => (
            <SkillCard key={g.id} group={g} />
          ))}
        </div>
        <div data-reveal className="mt-10">
          <p className="eyebrow mb-4">Also worked with</p>
          <ul className="flex flex-wrap gap-2">
            {otherTools.map((t) => (
              <li key={t} className="chip">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
