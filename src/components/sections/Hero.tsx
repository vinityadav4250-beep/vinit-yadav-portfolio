import { Suspense, lazy, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, Download, ChevronDown } from 'lucide-react'
import { hero, profile } from '@/data/portfolio'
import { ButtonLink } from '@/components/ui/Button'
import { ScenePoster } from '@/components/three/ScenePoster'
import { SceneBoundary } from '@/components/three/SceneBoundary'
import { useWebGL } from '@/hooks/useWebGL'
import { gsap, prefersReducedMotion } from '@/lib/gsap'
import { scrollToSection } from '@/lib/scroll'

const Scene = lazy(() => import('@/components/three/Scene'))

export function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null)
  const webgl = useWebGL()
  const [sceneReady, setSceneReady] = useState(false)

  useLayoutEffect(() => {
    if (!ready || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
      tl.from('[data-hero-line]', { yPercent: 115, duration: 1.1, stagger: 0.12 }).from(
        '[data-hero-fade]',
        { y: 26, autoAlpha: 0, duration: 0.8, stagger: 0.09 },
        '-=0.7',
      )
      gsap.to('[data-hero-copy]', {
        y: -70,
        autoAlpha: 0.15,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [ready])

  return (
    <section ref={root} id="home" aria-label="Introduction" className="relative flex min-h-[100svh] flex-col overflow-hidden lg:block">
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-40 right-[-10%] h-[70vh] w-[70vw] rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.38),transparent)]" />
        <div className="absolute bottom-[-20%] left-[-15%] h-[65vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(59,130,246,0.22),transparent)]" />
        <div className="absolute right-[5%] top-[50%] h-[50vh] w-[40vw] rounded-full bg-[radial-gradient(closest-side,rgba(255,122,41,0.14),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-navy-950" />
      </div>

      {/* 3D centrepiece: its own box on small screens, full bleed on desktop */}
      <div className="pointer-events-none relative mt-14 h-[29svh] min-h-[13rem] shrink-0 lg:absolute lg:inset-0 lg:mt-0 lg:h-auto">
        <ScenePoster hidden={sceneReady} />
        {webgl && (
          <SceneBoundary onError={() => setSceneReady(false)}>
            <Suspense fallback={null}>
              <Scene onReady={() => setSceneReady(true)} />
            </Suspense>
          </SceneBoundary>
        )}
      </div>

      <div className="container-site relative pb-16 pt-1 lg:flex lg:min-h-[100svh] lg:items-center lg:pb-16 lg:pt-24">
        <div data-hero-copy className="max-w-[44rem]">
          <div data-hero-fade className="mb-4 flex flex-wrap items-center gap-3">
            {profile.available && (
              <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-slate-200">
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {profile.availableLabel}
              </span>
            )}
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-sunset-300">
              {profile.designation} · {profile.experience}
            </span>
          </div>

          <h1 className="text-[2.45rem] font-semibold leading-[1.02] tracking-tightest min-[400px]:text-[2.8rem] sm:text-6xl xl:text-[4.4rem]">
            {hero.lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.1em]">
                <span data-hero-line className={`block ${i === hero.gradientLine ? 'text-gradient' : ''}`}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero-fade className="mt-4 max-w-lg text-[15px] sm:mt-6 leading-relaxed text-slate-300 sm:text-lg">
            {hero.subtitle}
          </p>

          <div data-hero-fade className="mt-6 flex flex-wrap gap-3 sm:mt-8">
            <ButtonLink
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                scrollToSection('#projects')
              }}
            >
              Explore My Work <ArrowRight size={17} aria-hidden />
            </ButtonLink>
            <ButtonLink variant="secondary" href={profile.resumeUrl} download={profile.resumeFileName}>
              <Download size={17} aria-hidden /> Download Resume
            </ButtonLink>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => scrollToSection('#about')}
        className="absolute bottom-5 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500 transition-colors hover:text-white"
        aria-label="Scroll to About section"
      >
        Scroll
        <ChevronDown size={18} className="animate-bounce" aria-hidden />
      </button>
    </section>
  )
}
