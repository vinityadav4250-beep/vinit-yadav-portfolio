import { useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import {
  HiOutlineMapPin,
  HiOutlineClipboardDocument,
  HiOutlineCheck,
  HiArrowUpRight,
  HiOutlinePaperAirplane,
} from 'react-icons/hi2'
import { personalInfo } from '@/data/portfolio'
import { Button } from '@/components/ui/Button'
import { SplitText } from '@/components/ui/SplitText'
import { fadeUp, stagger, viewportOnce } from '@/utils/animations'

type Fields = { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}

const inputCls =
  'w-full rounded-xl border bg-white/[0.02] px-4 py-3 text-[15px] text-zinc-100 placeholder:text-zinc-600 transition-colors focus:outline-none focus:ring-0'

export function Contact() {
  const [fields, setFields] = useState<Fields>({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = personalInfo.email
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      document.getElementById(`contact-${first}`)?.focus()
      return
    }
    const subject = fields.subject.trim() || `Portfolio enquiry from ${fields.name.trim()}`
    const body = `${fields.message.trim()}\n\n— ${fields.name.trim()}\n${fields.email.trim()}`
    window.location.href = `mailto:${personalInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const field = (k: keyof Fields, label: string, props: Record<string, unknown> = {}, textarea = false) => {
    const id = `contact-${k}`
    const err = errors[k]
    const common = {
      id,
      name: k,
      value: fields[k],
      onChange: set(k),
      'aria-invalid': !!err,
      'aria-describedby': err ? `${id}-error` : undefined,
      className: `${inputCls} ${err ? 'border-rose-400/50 focus:border-rose-400' : 'border-white/[0.08] focus:border-violet-400/60'}`,
      ...props,
    }
    return (
      <div>
        <label htmlFor={id} className="mb-2 block text-[13px] text-zinc-400">
          {label}
        </label>
        {textarea ? <textarea rows={5} {...common} className={`${common.className} resize-none`} /> : <input {...common} />}
        <AnimatePresence>
          {err && (
            <motion.p
              id={`${id}-error`}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-1.5 text-xs text-rose-300"
              role="alert"
            >
              {err}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    )
  }

  return (
    <section id="contact" className="section overflow-hidden" aria-label="Contact">
      {/* backdrop: grid, breathing glow, horizon line */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_60%_55%_at_50%_35%,#000_20%,transparent_75%)]" />
        <motion.div
          className="absolute left-1/2 top-[18%] h-[55vh] w-[70vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.22),transparent)] blur-3xl"
          animate={{ opacity: [0.6, 1, 0.6], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="absolute inset-x-0 bottom-[10%] h-[45%] bg-[radial-gradient(ellipse_55%_50%_at_50%_60%,rgba(34,211,238,0.08),transparent)]" />
      </div>

      <div className="container-site">
        <motion.div variants={stagger(0.1)} initial="hidden" whileInView="visible" viewport={viewportOnce} className="mb-16 text-center md:mb-24">
          <motion.p variants={fadeUp} className="eyebrow mb-8 justify-center">
            <span className="text-violet-400">06</span>
            <span className="h-px w-6 bg-white/15" aria-hidden />
            Contact
          </motion.p>
          <h2 className="mx-auto max-w-5xl text-[2.7rem] font-semibold leading-[0.98] tracking-tightest sm:text-7xl lg:text-[6.2rem]">
            <SplitText text="Have an Interesting Project in Mind?" highlight={['Interesting', 'Project']} />
          </h2>
          <motion.p variants={fadeUp} className="mt-6 text-lg text-zinc-400 md:text-xl">
            Let&apos;s build something impactful together.
          </motion.p>

          {/* oversized email CTA */}
          <motion.div variants={fadeUp} className="mt-12 flex flex-col items-center gap-6">
            <a
              href={`mailto:${personalInfo.email}`}
              data-cursor="Write"
              className="group relative inline-block break-all font-display text-2xl font-medium tracking-tight text-zinc-50 sm:text-4xl md:text-5xl"
            >
              {personalInfo.email}
              <span className="absolute -bottom-2 left-0 h-px w-full bg-white/20" aria-hidden />
              <span className="absolute -bottom-2 left-0 h-[2px] w-full origin-right scale-x-0 transition-transform duration-700 ease-out group-hover:origin-left group-hover:scale-x-100" style={{ background: "var(--grad)" }} aria-hidden />
            </a>
            <div className="flex flex-wrap justify-center gap-2">
              <Button href={`mailto:${personalInfo.email}`} external={false} magnetic={0.25} className="!px-6 !py-3">
                <HiOutlinePaperAirplane className="h-4 w-4" aria-hidden /> Email me
              </Button>
              <Button variant="secondary" onClick={copyEmail} magnetic={0.25} ariaLabel="Copy email address" className="!px-6 !py-3">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={copied ? 'ok' : 'copy'}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="inline-flex items-center gap-2"
                  >
                    {copied ? <HiOutlineCheck className="h-4 w-4 text-emerald-300" aria-hidden /> : <HiOutlineClipboardDocument className="h-4 w-4" aria-hidden />}
                    {copied ? 'Copied!' : 'Copy email'}
                  </motion.span>
                </AnimatePresence>
              </Button>
            </div>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied to clipboard' : ''}
            </span>
          </motion.div>
        </motion.div>

        <div className="grid gap-12 [&>*]:min-w-0 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
          <motion.div variants={stagger(0.08)} initial="hidden" whileInView="visible" viewport={viewportOnce} className="flex flex-col lg:pr-8">
            <motion.p variants={fadeUp} className="eyebrow mb-4">
              Elsewhere
            </motion.p>
            {[
              { label: 'LinkedIn', value: personalInfo.linkedinLabel, href: personalInfo.linkedin, Icon: FaLinkedinIn, external: true },
              { label: 'GitHub', value: personalInfo.githubLabel, href: personalInfo.github, Icon: FaGithub, external: true },
            ].map(({ label, value, href, Icon, external }) => (
              <motion.a
                key={label}
                variants={fadeUp}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="group relative flex items-center gap-4 border-t border-white/[0.07] py-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-zinc-400 transition-colors duration-300 group-hover:border-white/25 group-hover:text-zinc-50">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">{label}</span>
                  <span className="link-u block truncate text-zinc-100">{value}</span>
                </span>
                <HiArrowUpRight className="ml-auto h-5 w-5 shrink-0 text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-100" aria-hidden />
              </motion.a>
            ))}
            <motion.div variants={fadeUp} className="flex items-center gap-4 border-y border-white/[0.07] py-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-violet-300">
                <HiOutlineMapPin className="h-4 w-4" aria-hidden />
              </span>
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-600">Location</span>
                <span className="block text-zinc-100">{personalInfo.location} · open to remote</span>
              </span>
            </motion.div>
            <motion.p variants={fadeUp} className="mt-8 hidden max-w-sm text-sm leading-relaxed text-zinc-500 lg:block">
              Open to full-time and remote roles — senior .NET, backend and full-stack positions especially. I usually reply within a day.
            </motion.p>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={viewportOnce} className="panel-glass p-6 md:p-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="sent" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex h-full min-h-[380px] flex-col items-center justify-center text-center" role="status">
                  <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300">
                    <HiOutlineCheck className="h-7 w-7" aria-hidden />
                  </span>
                  <h3 className="text-2xl font-semibold text-zinc-50">Your email app should be open.</h3>
                  <p className="mt-3 max-w-sm text-zinc-400">
                    Your message is pre-filled — just hit send. If nothing opened, email me directly at{' '}
                    <a className="text-zinc-100 underline decoration-white/30 underline-offset-4 hover:decoration-white" href={`mailto:${personalInfo.email}`}>
                      {personalInfo.email}
                    </a>
                    .
                  </p>
                  <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm text-zinc-500 underline underline-offset-4 hover:text-zinc-200">
                    Write another message
                  </button>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Contact form">
                  <div className="grid gap-5 sm:grid-cols-2">
                    {field('name', 'Your name', { autoComplete: 'name', placeholder: 'Jane Doe' })}
                    {field('email', 'Email', { type: 'email', autoComplete: 'email', placeholder: 'jane@company.com' })}
                  </div>
                  {field('subject', 'Subject (optional)', { placeholder: 'Senior .NET role / project idea' })}
                  {field('message', 'Message', { placeholder: 'Tell me about the role or project…' }, true)}
                  <div className="flex flex-col-reverse items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                    <p className="text-xs text-zinc-600">Opens your email app with the message pre-filled.</p>
                    <Button type="submit" magnetic={0.15}>
                      Send message <HiOutlinePaperAirplane className="h-4 w-4" aria-hidden />
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
