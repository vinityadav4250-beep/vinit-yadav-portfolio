import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { HiOutlineEnvelope, HiArrowUp } from 'react-icons/hi2'
import { navLinks, personalInfo } from '@/data/portfolio'
import { scrollToSection } from '@/utils/scrollTo'

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const wordY = useTransform(scrollYProgress, [0, 1], ['40%', '0%'])

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-white/[0.06]">
      <div className="container-site grid gap-10 pb-10 pt-16 md:grid-cols-[1.2fr_1fr_auto] md:items-start">
        <div>
          <p className="font-display text-xl font-semibold text-zinc-100">
            vinit<span className="text-gradient">.</span>dev
          </p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-500">
            {personalInfo.title} · {personalInfo.tagline}
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(l.href)
                  }}
                  className="link-u text-zinc-400 transition-colors hover:text-zinc-100"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {[
            { href: personalInfo.linkedin, label: 'LinkedIn', Icon: FaLinkedinIn },
            { href: personalInfo.github, label: 'GitHub', Icon: FaGithub },
            { href: `mailto:${personalInfo.email}`, label: 'Email', Icon: HiOutlineEnvelope },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.08] text-zinc-400 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:text-zinc-50"
            >
              <Icon className="h-4 w-4" aria-hidden />
            </a>
          ))}
          <button
            type="button"
            onClick={() => scrollToSection('#home')}
            aria-label="Back to top"
            className="ml-2 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-50 text-ink-950 transition-transform duration-300 hover:-translate-y-0.5"
          >
            <HiArrowUp className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>

      {/* oversized wordmark rising into view */}
      <motion.p
        style={{
          y: wordY,
          backgroundImage: 'linear-gradient(180deg, rgba(255,255,255,0.09), rgba(255,255,255,0) 85%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextStroke: '1px rgba(255,255,255,0.10)',
        }}
        className="pointer-events-none select-none whitespace-nowrap px-2 text-center font-display text-[18.5vw] font-semibold leading-[0.8] tracking-tightest text-transparent"
        aria-hidden
      >
        VINIT YADAV
      </motion.p>

      <div className="container-site flex flex-col items-start justify-between gap-2 border-t border-white/[0.06] py-6 font-mono text-[11px] text-zinc-600 sm:flex-row sm:items-center">
        <p>
          © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>
        <p>Designed & built with React, TypeScript and Framer Motion.</p>
      </div>
    </footer>
  )
}
