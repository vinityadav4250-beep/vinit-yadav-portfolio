import type { PointerEvent } from 'react'
import type { IconType } from 'react-icons'
import { Code2, Database, Cloud, Server } from 'lucide-react'
import { SiCss, SiDotnet, SiGit, SiHtml5, SiJavascript, SiMongodb, SiMysql, SiPostgresql, SiPostman, SiReact, SiTailwindcss } from 'react-icons/si'
import { TbApi, TbBrandAzure, TbBrandCSharp, TbDatabase, TbInfinity } from 'react-icons/tb'
import type { SkillGroup } from '@/data/portfolio'
import { accents } from './accents'

const icons: Record<string, IconType> = {
  'C#': TbBrandCSharp,
  '.NET Core': SiDotnet,
  'ASP.NET Core': SiDotnet,
  'Web API': TbApi,
  'Entity Framework': TbDatabase,
  LINQ: TbBrandCSharp,
  'React.js': SiReact,
  JavaScript: SiJavascript,
  HTML5: SiHtml5,
  CSS3: SiCss,
  'Tailwind CSS': SiTailwindcss,
  'SQL Server': TbDatabase,
  MySQL: SiMysql,
  MongoDB: SiMongodb,
  PostgreSQL: SiPostgresql,
  Azure: TbBrandAzure,
  Git: SiGit,
  Postman: SiPostman,
  DevOps: TbInfinity,
}

const groupIcon = { backend: Server, frontend: Code2, database: Database, cloud: Cloud } as const

/** Mouse-only 3D tilt. Touch devices simply get the static card. */
function tilt(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width - 0.5
  const py = (e.clientY - r.top) / r.height - 0.5
  el.style.transform = `perspective(900px) rotateX(${-py * 7}deg) rotateY(${px * 7}deg) translateY(-4px)`
}
const reset = (e: PointerEvent<HTMLElement>) => (e.currentTarget.style.transform = '')

export function SkillCard({ group }: { group: SkillGroup }) {
  const a = accents[group.accent]
  const Icon = groupIcon[group.id as keyof typeof groupIcon] ?? Code2
  return (
    <div data-reveal-item className="h-full">
      <article
        onPointerMove={tilt}
        onPointerLeave={reset}
        className="card group h-full overflow-hidden p-6 transition-[transform,border-color] duration-200 ease-out hover:border-white/25"
      >
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-70 blur-2xl transition-opacity group-hover:opacity-100"
          style={{ background: a.glow }}
          aria-hidden
        />
        <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] ${a.text}`}>
          <Icon size={22} aria-hidden />
        </div>
        <h3 className="mb-5 text-xl font-semibold">{group.title}</h3>
        <ul className="space-y-2.5">
          {group.skills.map((s) => {
            const Tech = icons[s] ?? Code2
            return (
              <li key={s} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-sm text-slate-200">
                <Tech className={`h-4 w-4 shrink-0 ${a.text}`} aria-hidden />
                {s}
              </li>
            )
          })}
        </ul>
      </article>
    </div>
  )
}
