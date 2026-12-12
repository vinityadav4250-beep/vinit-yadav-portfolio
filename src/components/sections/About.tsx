import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { about, profile, stats } from '@/data/portfolio'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SceneBoundary } from '@/components/three/SceneBoundary'
import { useInViewport } from '@/hooks/useInViewport'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useReveal } from '@/hooks/useReveal'
import { useWebGL } from '@/hooks/useWebGL'
import { gsap, prefersReducedMotion } from '@/lib/gsap'

const FloatingObjects = lazy(() => import('@/components/three/FloatingObjects'))

export function About() {
  const root = useRef<HTMLElement>(null)
  const visual = useRef<HTMLDivElement>(null)
  const webgl = useWebGL()
  const desktop = useMediaQuery('(min-width: 1024px)')
  const near = useInViewport(visual, '300px')
  const [load3d, setLoad3d] = useState(false)
  useReveal(root)

  // fetch the second canvas only when the section is close, and keep it mounted after that
  useEffect(() => {
    if (near) setLoad3d(true)
  }, [near])

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count)
        const n = { v: 0 }
        gsap.to(n, {
          v: end,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = String(Math.round(n.v))
          },
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="about" aria-label="About" className="section">
      <div className="container-site">
        <SectionHeading eyebrow="About me" title={about.heading} />

        <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div data-reveal-group className="space-y-5 text-[17px] leading-[1.8] text-slate-300">
            {about.paragraphs.map((p) => (
              <p key={p} data-reveal-item>
                {p}
              </p>
            ))}
            <ul data-reveal-item className="grid gap-3 pt-4 sm:grid-cols-2">
              {about.strengths.map((s) => (
                <li key={s} className="flex items-center gap-3 text-sm text-slate-200">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blush-500">
                    <Check size={13} className="text-white" aria-hidden />
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div ref={visual} className="relative hidden min-h-[24rem] lg:block">
            <div className="absolute inset-6 rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.28),transparent)]" aria-hidden />
            {desktop && webgl && load3d && (
              <SceneBoundary>
                <Suspense fallback={null}>
                  <FloatingObjects />
                </Suspense>
              </SceneBoundary>
            )}
          </div>
        </div>

        <ul data-reveal-group className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-5">
          {stats.map((s, i) => (
            <li key={s.label} data-reveal-item className={`card p-5 ${i === 0 ? 'col-span-2 md:col-span-1' : ''}`}>
              <span className="font-display text-5xl font-semibold tracking-tightest text-white">
                <span data-count={s.value}>{s.value}</span>
                <span className="text-gradient">{s.suffix}</span>
              </span>
              <span className="mt-3 block text-[13px] leading-relaxed text-slate-400">{s.label}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-center font-mono text-[11px] text-slate-600">Figures from my resume, {profile.company}</p>
      </div>
    </section>
  )
}
