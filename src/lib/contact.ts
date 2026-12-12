import { profile } from '@/data/portfolio'

export interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
}

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

export const emailConfigured = Boolean(serviceId && templateId && publicKey)

/** Sends through EmailJS. Only call when `emailConfigured` is true. */
export async function sendWithEmailJs(p: ContactPayload) {
  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      template_params: { from_name: p.name, reply_to: p.email, subject: p.subject, message: p.message },
    }),
  })
  if (!res.ok) throw new Error(`EmailJS responded ${res.status}`)
}

/** A pre-filled mail draft. Nothing is sent until the visitor presses send. */
export function mailtoLink(p: ContactPayload) {
  const subject = p.subject.trim() || `Portfolio enquiry from ${p.name.trim()}`
  const body = `${p.message.trim()}\n\n${p.name.trim()}\n${p.email.trim()}`
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
