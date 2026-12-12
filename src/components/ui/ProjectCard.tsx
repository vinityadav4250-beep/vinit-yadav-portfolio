import { ArrowUpRight, Lock } from 'lucide-react'
import type { Project } from '@/data/portfolio'
import { accents } from './accents'
import { ProjectPreview } from './ProjectPreview'

export function ProjectCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  const a = accents[project.accent]
  return (
    <article data-reveal-item className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-white/25">
      <div className="relative aspect-[16/10] overflow-hidden">
        <ProjectPreview project={project} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-transparent" />
        {project.status && (
          <span className="absolute left-4 top-4 rounded-full bg-sunset-400 px-3 py-1 text-[11px] font-semibold text-navy-950">{project.status}</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className={`font-mono text-[11px] uppercase tracking-[0.18em] ${a.text}`}>{project.kind}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {project.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-auto pt-6">
          {/* the ::after overlay makes the whole card tappable */}
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="flex w-full items-center justify-between border-t border-white/10 pt-4 text-sm font-semibold text-white after:absolute after:inset-0 after:rounded-3xl"
          >
            View details<span className="sr-only">: {project.title}</span>
            <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </button>
          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
            <Lock size={11} aria-hidden /> No public code or demo
          </p>
        </div>
      </div>
    </article>
  )
}
