import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as RPointerEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import { HiOutlineArrowDownTray, HiArrowRight } from 'react-icons/hi2'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { hero, personalInfo } from '@/data/portfolio'
import { Button } from '@/components/ui/Button'
import { SplitText } from '@/components/ui/SplitText'
import { ParticleField } from '@/components/ui/ParticleField'
import { ScrambleText } from '@/components/ui/ScrambleText'
import { EASE, fadeUp, stagger } from '@/utils/animations'
import { scrollToSection } from '@/utils/scrollTo'

function RotatingRole() {
  const [i, setI] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setI((n) => (n + 1) % hero.roles.length), 2600)
    return () => clearInterval(id)
  }, [reduce])

  return (
    <span className="relative inline-flex h-[1.5em] overflow-hidden align-bottom" aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={hero.roles[i]}
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="inline-block whitespace-nowrap text-zinc-100"
        >
          {hero.roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

const code: { t: string; c?: string }[][] = [
  [{ t: '[ApiController]', c: 'text-aqua-300' }],
  [{ t: '[Authorize', c: 'text-aqua-300' }, { t: '(Roles = ' }, { t: '"Admin,Agent"', c: 'text-amber-200' }, { t: ')]', c: 'text-aqua-300' }],
  [{ t: 'public class ', c: 'text-violet-400' }, { t: 'PolicyController', c: 'text-azure-400' }, { t: ' : ControllerBase' }],
  [{ t: '{' }],
  [{ t: '  [HttpGet', c: 'text-aqua-300' }, { t: '(' }, { t: '"{id}"', c: 'text-amber-200' }, { t: ')]', c: 'text-aqua-300' }],
  [{ t: '  public async ', c: 'text-violet-400' }, { t: 'Task<IActionResult> ', c: 'text-azure-400' }, { t: 'Get(int id)' }],
  [{ t: '  {' }],
  [{ t: '    var ', c: 'text-violet-400' }, { t: 'policy = ' }, { t: 'await ', c: 'text-violet-400' }, { t: '_service.GetAsync(id);' }],
  [{ t: '    return ', c: 'text-violet-400' }, { t: 'policy ' }, { t: 'is null', c: 'text-violet-400' }, { t: ' ? NotFound() : Ok(policy);' }],
  [{ t: '  }' }],
  [{ t: '}' }],
]

function CodeWindow({ ready }: { ready: boolean }) {
  return (
    <div className="panel-glass overflow-hidden shadow-[0_50px_140px_-30px_rgba(124,58,237,0.5)]">
      {/* profile strip */}
      <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-4">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 via-azure-500 to-aqua-400 p-[1.5px]">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-ink-900 font-display text-sm font-semibold text-zinc-50">
            {personalInfo.initials}
          </div>
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-zinc-100">{personalInfo.name}</p>
          <p className="truncate text-xs text-zinc-500">
            {personalInfo.title} · {personalInfo.company}
          </p>
        </div>
        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Open to work
        </span>
      </div>

      {/* editor chrome */}
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.015] px-5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        <span className="ml-3 font-mono text-[11px] text-zinc-500">PolicyController.cs</span>
      </div>

      <pre className="overflow-x-auto px-5 py-5 font-mono text-[11.5px] leading-[1.8] text-zinc-300 sm:text-[12.5px] lg:text-[11.5px] xl:text-[12px]" aria-label="Sample ASP.NET Core controller">
        <code>
          {code.map((line, i) => (
            <motion.span
              key={i}
              className="block"
              initial={{ opacity: 0, x: -6 }}
              animate={ready ? { opacity: 1, x: 0 } : undefined}
              transition={{ delay: 0.9 + i * 0.07, duration: 0.4, ease: EASE }}
            >
              <span className="mr-4 inline-block w-4 select-none text-right text-zinc-700">{i + 1}</span>
              {line.map((tok, j) => (
                <span key={j} className={tok.c}>
                  {tok.t}
                </span>
              ))}
            </motion.span>
          ))}
        </code>
      </pre>

      <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.06] px-5 py-3 font-mono text-[11px] text-zinc-500">
        <span className="text-emerald-300">● build passed</span>
        <span className="text-zinc-700">/</span>
        <span>C# · ASP.NET Core · EF Core</span>
      </div>
    </div>
  )
}

/** Tech labels from the stack that float around the code window at different depths. */
const floaters = [
  { label: 'C#', className: '-left-10 top-[38%]', depth: 38 },
  { label: '.NET Core', className: '-right-6 top-28', depth: -30 },
  { label: 'React', className: '-left-6 -bottom-4', depth: -44 },
  { label: 'SQL Server', className: '-right-10 bottom-12', depth: 52 },
  { label: 'Azure', className: 'left-1/3 -top-5', depth: 24 },
]

interface FloaterProps {
  label: string
  className: string
  depth: number
  mx: MotionValue<number>
  my: MotionValue<number>
  ready: boolean
  i: number
}

function Floater({ label, className, depth, mx, my, ready, i }: FloaterProps) {
  const x = useTransform(mx, (v) => v * depth)
  const y = useTransform(my, (v) => v * depth)
  return (
    <motion.span style={{ x, y }} className={`absolute z-20 hidden md:block ${className}`} aria-hidden>
      <motion.span
        initial={{ opacity: 0, scale: 0.8 }}
        animate={ready ? { opacity: 1, scale: 1 } : undefined}
        transition={{ delay: 1.3 + i * 0.1, duration: 0.7, ease: EASE }}
        className="block"
      >
        <span
          className="block animate-float rounded-full border border-white/10 bg-ink-850/80 px-3.5 py-1.5 font-mono text-[11px] text-zinc-300 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl"
          style={{ animationDelay: `${i * 0.7}s` }}
        >
          <span className="mr-1.5 text-violet-400">◆</span>
          {label}
        </span>
      </motion.span>
    </motion.span>
  )
}

export function Hero({ ready = true }: { ready?: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60])
  const visualY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120])
  const fadeOut = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0])
  const wordX = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-12%'])

  // pointer-driven depth (mouse only)
  const mxRaw = useMotionValue(0)
  const myRaw = useMotionValue(0)
  const mx = useSpring(mxRaw, { stiffness: 80, damping: 20, mass: 0.6 })
  const my = useSpring(myRaw, { stiffness: 80, damping: 20, mass: 0.6 })
  const rotateY = useTransform(mx, (v) => v * 14)
  const rotateX = useTransform(my, (v) => v * -10)
  const glowX = useTransform(mx, (v) => v * 120)
  const glowY = useTransform(my, (v) => v * 80)
  const glow2X = useTransform(mx, (v) => v * -70)
  const glow2Y = useTransform(my, (v) => v * -50)

  const onPointerMove = (e: RPointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mxRaw.set((e.clientX - r.left) / r.width - 0.5)
    myRaw.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onPointerLeave = () => {
    mxRaw.set(0)
    myRaw.set(0)
  }

  return (
    <section
      ref={ref}
      id="home"
      aria-label="Introduction"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* ── ambient layers ───────────────────────────── */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <ParticleField className="absolute inset-0 h-full w-full opacity-70 [mask-image:radial-gradient(ellipse_80%_70%_at_60%_40%,#000_35%,transparent_85%)]" />
        <motion.div
          style={{ x: glowX, y: glowY }}
          className="absolute right-[-10%] top-[5%] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.28),transparent)] blur-3xl"
        />
        <motion.div
          style={{ x: glow2X, y: glow2Y }}
          className="absolute bottom-[-20%] left-[-10%] h-[60vh] w-[50vw] rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.12),transparent)] blur-3xl"
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
      </div>

      {/* giant outlined wordmark */}
      <motion.p
        style={{ x: wordX, opacity: fadeOut }}
        className="text-outline pointer-events-none absolute -bottom-[2vw] left-0 [mask-image:linear-gradient(180deg,transparent,#000_55%)] select-none whitespace-nowrap font-display text-[22vw] font-semibold leading-none tracking-tightest lg:text-[17vw]"
        aria-hidden
      >
        VINIT YADAV
      </motion.p>

      {/* ── content ───────────────────────────────────── */}
      <div className="container-site relative grid flex-1 items-center gap-14 pb-12 pt-28 md:pt-32 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:pb-12 [&>*]:min-w-0">
        <motion.div style={{ y: contentY, opacity: fadeOut }}>
          <motion.div variants={stagger(0.09, 0.35)} initial="hidden" animate={ready ? 'visible' : 'hidden'}>
            <motion.div variants={fadeUp} className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-3 font-mono text-[11px] uppercase tracking-[0.2em]">
              <ScrambleText text={personalInfo.name} play={ready} className="text-zinc-100" />
              <span className="h-px w-8 bg-white/20" aria-hidden />
              <span className="text-zinc-500">{personalInfo.title}</span>
            </motion.div>

            <h1 className="text-[2.35rem] font-semibold leading-[1] tracking-tightest min-[400px]:text-[2.6rem] sm:text-6xl lg:text-[3.9rem] xl:text-[4.35rem]">
              <SplitText text={hero.heading} highlight={hero.highlight} immediate play={ready} delay={0.2} />
            </h1>

            <motion.p variants={fadeUp} className="mt-8 font-mono text-sm text-zinc-500 sm:text-base">
              <span className="text-violet-400">~/</span> <RotatingRole />
            </motion.p>

            <motion.p variants={fadeUp} className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {hero.subheading}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-3">
              <Button href={personalInfo.resumeUrl} download={personalInfo.resumeFileName} external={false} className="!px-6 !py-3">
                <HiOutlineArrowDownTray className="h-4 w-4" aria-hidden />
                Download Resume
              </Button>
              <Button
                href="#projects"
                variant="secondary"
                external={false}
                className="!px-6 !py-3"
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection('#projects')
                }}
              >
                View Projects
                <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Button>
              <div className="flex items-center gap-1 pl-1">
                <Button href={personalInfo.linkedin} variant="ghost" className="!px-3" ariaLabel="LinkedIn profile" magnetic={0.4}>
                  <FaLinkedinIn className="h-4 w-4" aria-hidden />
                </Button>
                <Button href={personalInfo.github} variant="ghost" className="!px-3" ariaLabel="GitHub profile" magnetic={0.4}>
                  <FaGithub className="h-4 w-4" aria-hidden />
                </Button>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* 3D code window with floating labels */}
        <motion.div style={{ y: visualY, opacity: fadeOut }} className="relative hidden [perspective:1400px] sm:block">
          <motion.div
            initial={{ opacity: 0, y: 60, rotateX: 18, scale: 0.94 }}
            animate={ready ? { opacity: 1, y: 0, rotateX: 0, scale: 1 } : undefined}
            transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
            className="relative"
          >
            <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="relative will-change-transform">
              <div className="absolute -inset-10 -z-10 rounded-[2rem] bg-[radial-gradient(closest-side,rgba(124,58,237,0.3),transparent)] blur-2xl" aria-hidden />
              <div
                className="absolute -inset-px -z-[1] rounded-2xl opacity-70"
                style={{ background: 'linear-gradient(140deg, rgba(167,139,250,0.55), transparent 40%, transparent 60%, rgba(103,232,249,0.4))' }}
                aria-hidden
              />
              <CodeWindow ready={ready} />
            </motion.div>
            {floaters.map((f, i) => (
              <Floater key={f.label} {...f} mx={mx} my={my} ready={ready} i={i} />
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* ── status bar ────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : undefined}
        transition={{ delay: 1.6, duration: 1 }}
        className="relative border-t border-white/[0.06] bg-ink-950/50 backdrop-blur-sm"
      >
        <div className="container-site flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-zinc-500">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {hero.proof.map((p, i) => (
              <li key={p} className="flex items-center gap-2">
                <span className={`h-1 w-1 rounded-full ${i === 0 ? 'bg-emerald-400' : 'bg-white/25'}`} aria-hidden />
                <span className={i === 0 ? 'text-zinc-200' : ''}>{p}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => scrollToSection('#about')}
            className="hidden items-center gap-3 text-zinc-500 transition-colors hover:text-zinc-100 md:flex"
            aria-label="Scroll to About section"
          >
            <span className="relative h-8 w-[18px] rounded-full border border-white/20">
              <motion.span
                className="absolute left-1/2 top-1.5 -ml-[1.5px] h-1.5 w-[3px] rounded-full bg-violet-400"
                animate={reduce ? undefined : { y: [0, 10, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
            Scroll to explore
          </button>
          <span className="hidden lg:inline">{personalInfo.location} · IST (UTC+5:30)</span>
        </div>
      </motion.div>
    </section>
  )
}
