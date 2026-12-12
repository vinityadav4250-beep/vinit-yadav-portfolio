import { useRef, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { featuredProjects, moreProjects } from '@/data/portfolio'
import type { Project } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProjectCard } from '@/components/ui/ProjectCard'
import { ProjectModal } from '@/components/ui/ProjectModal'
import { ProjectPreview } from '@/components/ui/ProjectPreview'
import { useReveal } from '@/hooks/useReveal'

export function Projects() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState<Project | null>(null)
  useReveal(root)

  return (
    <section ref={root} id="projects" aria-label="Featured projects" className="section">
      <div className="container-site">
        <SectionHeading
          eyebrow="Featured projects"
          title="Work that solves real problems."
          description="Insurance and integration engineering, plus a product concept of my own. Open any project for details."
        />
        <div data-reveal-group className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={setOpen} />
          ))}
        </div>

        <p data-reveal className="eyebrow mb-4 mt-16">
          More platforms
        </p>
        <div data-reveal-group className="grid gap-4 md:grid-cols-2">
          {moreProjects.map((p) => (
            <button
              key={p.id}
              type="button"
              data-reveal-item
              onClick={() => setOpen(p)}
              className="card group flex items-center gap-4 overflow-hidden p-3 text-left transition duration-300 hover:-translate-y-1 hover:border-white/25"
            >
              <span className="h-20 w-24 shrink-0 overflow-hidden rounded-2xl sm:w-28">
                <ProjectPreview project={p} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-semibold leading-snug text-white">{p.title}</span>
                <span className="mt-1 block text-xs text-slate-400">{p.kind}</span>
              </span>
              <ArrowUpRight size={18} className="mr-2 shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </button>
          ))}
        </div>
      </div>
      <ProjectModal project={open} onClose={() => setOpen(null)} />
    </section>
  )
}
