import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { navLinks, profile } from '@/data/portfolio'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { scrollToSection } from '@/lib/scroll'

const ids = navLinks.map((l) => l.href.slice(1))

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(ids)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (href: string) => (e: MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    scrollToSection(href)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Primary"
        className={`mx-auto flex h-14 max-w-site items-center justify-between rounded-full px-3 pl-5 transition-all duration-500 ${
          scrolled || open ? 'glass bg-navy-950/70 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.9)]' : 'border border-transparent'
        }`}
      >
        <a href="#home" onClick={go('#home')} className="font-display text-lg font-semibold text-white">
          {profile.brand.split('.')[0]}
          <span className="text-gradient">.</span>
          {profile.brand.split('.')[1]}
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => {
            const on = active === l.href.slice(1)
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={go(l.href)}
                  aria-current={on ? 'true' : undefined}
                  className={`relative block rounded-full px-4 py-1.5 text-sm transition-colors ${on ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'}`}
                >
                  {l.label}
                  <span
                    className={`absolute inset-x-4 -bottom-px h-px transition-transform duration-300 ${on ? 'scale-x-100' : 'scale-x-0'}`}
                    style={{ background: 'var(--grad)' }}
                    aria-hidden
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="hidden items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-navy-950 transition hover:-translate-y-0.5 sm:inline-flex"
          >
            <Download size={14} aria-hidden /> Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="glass flex h-10 w-10 items-center justify-center rounded-full text-white lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="glass mx-auto mt-2 max-w-site rounded-3xl bg-navy-950/95 p-3 lg:hidden">
          <ul>
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={go(l.href)}
                  className={`block rounded-2xl px-4 py-3.5 font-display text-lg ${active === l.href.slice(1) ? 'bg-white/10 text-white' : 'text-slate-300'}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3.5 text-sm font-semibold text-navy-950"
          >
            <Download size={15} aria-hidden /> Download Resume
          </a>
        </div>
      )}
    </header>
  )
}
