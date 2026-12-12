import { useEffect, useRef } from 'react'
import { X, Lock } from 'lucide-react'
import type { Project } from '@/data/portfolio'
import { getLenis } from '@/lib/scroll'
import { ProjectPreview } from './ProjectPreview'

/** Native <dialog>: focus trapping, Escape and focus return come from the browser. */
export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog || !project) return
    if (!dialog.open) dialog.showModal()
    getLenis()?.stop()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      getLenis()?.start()
      document.documentElement.style.overflow = ''
    }
  }, [project])

  if (!project) return null

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-labelledby="modal-title"
      data-lenis-prevent
      className="m-auto max-h-[88svh] w-[min(46rem,calc(100%-2rem))] overflow-y-auto rounded-3xl border border-white/15 bg-navy-900 p-0 text-slate-300 shadow-2xl"
    >
      <div className="relative aspect-[16/8] overflow-hidden">
        <ProjectPreview project={project} eager />
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close project details"
          className="glass absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-navy-950/70 text-white"
        >
          <X size={18} />
        </button>
      </div>
      <div className="p-6 sm:p-8">
        <p className="eyebrow">{project.kind}</p>
        <h3 id="modal-title" className="mt-2 text-3xl font-semibold tracking-tight">
          {project.title}
        </h3>
        <p className="mt-4 leading-relaxed">{project.description}</p>
        <div className="mt-8 grid gap-8 sm:grid-cols-2">
          {[
            { title: 'Key features', items: project.features },
            { title: 'Architecture', items: project.architecture },
          ].map((block) => (
            <div key={block.title}>
              <h4 className="eyebrow mb-4">{block.title}</h4>
              <ul className="space-y-2 text-sm">
                {block.items.map((i) => (
                  <li key={i} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blush-400" aria-hidden />
                    {i}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <ul className="mt-8 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <p className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-slate-500">
          <Lock size={13} aria-hidden /> {project.note}
          {project.image && ' Photo is illustrative.'}
        </p>
      </div>
    </dialog>
  )
}
