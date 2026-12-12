import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/data/portfolio'
import { scrollToSection } from '@/lib/scroll'

export function Footer() {
  return (
    <footer className="relative border-t border-white/10">
      <div className="container-site flex flex-col items-center justify-between gap-6 py-10 sm:flex-row">
        <div className="text-center sm:text-left">
          <p className="font-display text-lg font-semibold text-white">{profile.name}</p>
          <p className="mt-1 text-sm text-slate-500">
            © {new Date().getFullYear()} {profile.name} · {profile.designation}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a href="#certifications" onClick={(e) => (e.preventDefault(), scrollToSection('#certifications'))} className="mr-2 text-sm text-slate-400 hover:text-white">
            Certifications
          </a>
          {[
            { href: profile.github, label: 'GitHub', Icon: Github },
            { href: profile.linkedin, label: 'LinkedIn', Icon: Linkedin },
            { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
          ].map(({ href, label, Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="glass flex h-11 w-11 items-center justify-center rounded-full text-slate-300 transition hover:-translate-y-0.5 hover:text-white"
            >
              <Icon size={18} aria-hidden />
            </a>
          ))}
          <button
            type="button"
            onClick={() => scrollToSection('#home')}
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-blush-500 text-white transition hover:-translate-y-0.5"
          >
            <ArrowUp size={18} aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  )
}
