import { useRef, useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Check, Copy, Download, Github, Linkedin, Mail, Send } from 'lucide-react'
import { profile } from '@/data/portfolio'
import { Button } from '@/components/ui/Button'
import { useReveal } from '@/hooks/useReveal'
import { emailConfigured, mailtoLink, sendWithEmailJs } from '@/lib/contact'
import type { ContactPayload } from '@/lib/contact'

type Status = 'idle' | 'sending' | 'sent' | 'draft' | 'error'
type Errors = Partial<Record<keyof ContactPayload, string>>

const EMPTY: ContactPayload = { name: '', email: '', subject: '', message: '' }

function validate(f: ContactPayload): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.subject.trim().length < 3) e.subject = 'Please add a short subject.'
  if (f.message.trim().length < 10) e.message = 'Message should be at least 10 characters.'
  return e
}

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, Icon: Mail, download: undefined },
  { label: 'LinkedIn', value: 'vinit-yadav-21ba641a5', href: profile.linkedin, Icon: Linkedin, download: undefined },
  { label: 'GitHub', value: 'vinityadav4250-beep', href: profile.github, Icon: Github, download: undefined },
  { label: 'Resume', value: 'Download PDF', href: profile.resumeUrl, Icon: Download, download: profile.resumeFileName },
]

export function Contact() {
  const root = useRef<HTMLElement>(null)
  const [fields, setFields] = useState(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [copied, setCopied] = useState(false)
  useReveal(root)

  const set = (key: keyof ContactPayload) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [key]: e.target.value }))
    setErrors((er) => ({ ...er, [key]: undefined }))
    setStatus((s) => (s === 'sending' ? s : 'idle'))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) {
      document.getElementById(`contact-${first}`)?.focus()
      return
    }
    if (!emailConfigured) {
      window.location.href = mailtoLink(fields)
      setStatus('draft')
      return
    }
    setStatus('sending')
    try {
      await sendWithEmailJs(fields)
      setFields(EMPTY)
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const field = (key: keyof ContactPayload, label: string, extra: Record<string, string> = {}, area = false) => {
    const id = `contact-${key}`
    const err = errors[key]
    const props = {
      id,
      name: key,
      value: fields[key],
      onChange: set(key),
      required: true,
      'aria-invalid': Boolean(err),
      'aria-describedby': err ? `${id}-error` : undefined,
      ...extra,
    }
    const cls = `field ${err ? '!border-blush-400/70' : ''}`
    return (
      <div>
        <label htmlFor={id} className="mb-2 block text-sm text-slate-300">
          {label}
        </label>
        {area ? <textarea rows={5} {...props} className={`${cls} resize-none`} /> : <input {...props} className={cls} />}
        {err && (
          <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-blush-300">
            {err}
          </p>
        )}
      </div>
    )
  }

  const statusText =
    status === 'sent'
      ? 'Thanks, your message was sent.'
      : status === 'draft'
        ? `Your email app should open with a draft. Nothing is sent until you press send there. If it did not open, write to ${profile.email}.`
        : status === 'error'
          ? `The message could not be sent. Please email ${profile.email} directly.`
          : ''

  return (
    <section ref={root} id="contact" aria-label="Contact" className="section overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[60%] bg-[radial-gradient(ellipse_50%_55%_at_50%_30%,rgba(139,92,246,0.22),transparent)]" aria-hidden />
      <div className="container-site relative">
        <header data-reveal-group className="mx-auto mb-14 max-w-3xl text-center">
          <p data-reveal-item className="eyebrow mb-4">
            Contact
          </p>
          <h2 data-reveal-item className="text-4xl font-semibold leading-[1.05] tracking-tightest sm:text-6xl">
            Let's Build Something <span className="text-gradient">Amazing.</span>
          </h2>
          <p data-reveal-item className="mt-5 text-lg text-slate-400">
            Hiring, a project, or a question about my work: send a message.
          </p>
        </header>

        <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] [&>*]:min-w-0">
          <div data-reveal-group className="flex flex-col gap-3">
            {links.map(({ label, value, href, Icon, download }) => (
              <a
                key={label}
                data-reveal-item
                href={href}
                download={download}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="card group flex items-center gap-4 p-4 transition-colors duration-300 hover:border-white/25"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-violet-300 transition-colors group-hover:text-white">
                  <Icon size={19} aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-slate-500">{label}</span>
                  <span className="block truncate text-sm text-white">{value}</span>
                </span>
              </a>
            ))}
            <Button type="button" variant="secondary" onClick={copy}>
              {copied ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />}
              {copied ? 'Copied!' : 'Copy email address'}
            </Button>
            <span className="sr-only" aria-live="polite">
              {copied ? 'Email address copied' : ''}
            </span>
          </div>

          <form data-reveal onSubmit={submit} noValidate aria-label="Contact form" className="card space-y-5 p-6 md:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              {field('name', 'Name', { autoComplete: 'name', placeholder: 'Your name' })}
              {field('email', 'Email', { type: 'email', autoComplete: 'email', placeholder: 'you@company.com' })}
            </div>
            {field('subject', 'Subject', { placeholder: 'Role or project' })}
            {field('message', 'Message', { placeholder: 'Tell me about it…' }, true)}
            <div className="flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500">{emailConfigured ? 'Sent through EmailJS.' : 'Opens your email app with the message filled in.'}</p>
              <Button type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : emailConfigured ? 'Send message' : 'Compose email'} <Send size={16} aria-hidden />
              </Button>
            </div>
            <p role="status" aria-live="polite" className={`text-sm ${status === 'error' ? 'text-blush-300' : 'text-emerald-300'}`}>
              {statusText}
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}
