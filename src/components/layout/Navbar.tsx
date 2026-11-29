import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HiOutlineArrowDownTray, HiArrowUpRight } from 'react-icons/hi2'
import { navLinks, personalInfo } from '@/data/portfolio'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { scrollToSection } from '@/utils/scrollTo'
import { EASE } from '@/utils/animations'

const sectionIds = navLinks.map((l) => l.href.slice(1))

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const lastY = useRef(0)
  const active = useScrollSpy(sectionIds)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      // hide while scrolling down past the hero, reveal on any upward scroll
      setHidden(y > 600 && y > lastY.current + 4)
      if (y < lastY.current - 4 || y <= 600) setHidden(false)
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    // let the menu's body-scroll lock release before scrolling
    requestAnimationFrame(() => scrollToSection(href))
  }

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-4 sm:pt-4"
        animate={{ y: hidden && !open ? '-120%' : '0%' }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <motion.nav
          aria-label="Primary"
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          className={`mx-auto flex h-14 max-w-site items-center justify-between rounded-full border px-3 pl-5 transition-[background,border-color,box-shadow] duration-500 ${
            scrolled || open
              ? 'border-white/[0.08] bg-ink-900/70 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.7)] backdrop-blur-xl'
              : 'border-transparent bg-transparent'
          }`}
        >
          <a href="#home" onClick={go('#home')} className="group flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight text-zinc-50" aria-label="Vinit Yadav — back to top">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>
              vinit<span className="text-gradient">.</span>dev
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => {
              const isActive = active === link.href.slice(1)
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={go(link.href)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`group relative block rounded-full px-3.5 py-1.5 text-[13px] transition-colors duration-300 ${
                      isActive ? 'text-zinc-50' : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white/[0.07] ring-1 ring-white/10"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative">
                      {link.label}
                      {!isActive && (
                        <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-zinc-400 transition-transform duration-500 ease-out group-hover:origin-left group-hover:scale-x-100" aria-hidden />
                      )}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={personalInfo.resumeUrl}
              download={personalInfo.resumeFileName}
              className="group hidden items-center gap-1.5 overflow-hidden rounded-full bg-zinc-50 px-4 py-1.5 text-[13px] font-medium text-ink-950 transition-colors hover:bg-white sm:inline-flex"
            >
              <HiOutlineArrowDownTray className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] lg:hidden"
            >
              <span className={`absolute h-px w-4 bg-zinc-100 transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-[3px]'}`} />
              <span className={`absolute h-px w-4 bg-zinc-100 transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-[3px]'}`} />
            </button>
          </div>
        </motion.nav>
      </motion.header>

      {/* full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            transition={{ duration: 0.7, ease: EASE }}
            className="fixed inset-0 z-40 flex flex-col bg-ink-950/95 px-6 pb-10 pt-28 backdrop-blur-2xl lg:hidden"
          >
            <div className="pointer-events-none absolute right-[-20%] top-[10%] h-[50vh] w-[80vw] rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.25),transparent)] blur-3xl" aria-hidden />
            <ul className="relative flex-1 space-y-1">
              {navLinks.map((link, i) => (
                <li key={link.href} className="overflow-hidden">
                  <motion.a
                    href={link.href}
                    onClick={go(link.href)}
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: EASE }}
                    className={`flex items-baseline gap-4 py-1.5 font-display text-[2.6rem] font-semibold leading-tight tracking-tightest ${
                      active === link.href.slice(1) ? 'text-gradient' : 'text-zinc-100'
                    }`}
                  >
                    <span className="font-mono text-xs font-normal tracking-normal text-zinc-600">0{i + 1}</span>
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5, ease: EASE }}
              className="relative space-y-4"
            >
              <a
                href={personalInfo.resumeUrl}
                download={personalInfo.resumeFileName}
                className="flex items-center justify-center gap-2 rounded-full bg-zinc-50 px-4 py-3.5 text-sm font-medium text-ink-950"
              >
                <HiOutlineArrowDownTray aria-hidden /> Download Resume
              </a>
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-zinc-100">
                  LinkedIn <HiArrowUpRight aria-hidden />
                </a>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-zinc-100">
                  GitHub <HiArrowUpRight aria-hidden />
                </a>
                <a href={`mailto:${personalInfo.email}`} className="inline-flex items-center gap-1 hover:text-zinc-100">
                  Email <HiArrowUpRight aria-hidden />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
