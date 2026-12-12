import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary'

const styles: Record<Variant, string> = {
  primary:
    'bg-gradient-to-r from-violet-600 via-electric-500 to-blush-500 text-white shadow-[0_14px_40px_-14px_rgba(139,92,246,0.9)] hover:shadow-[0_18px_50px_-14px_rgba(255,102,174,0.8)] hover:-translate-y-0.5',
  secondary: 'glass text-white hover:bg-white/10 hover:-translate-y-0.5',
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-300 disabled:cursor-wait disabled:opacity-60'

interface Shared {
  variant?: Variant
  className?: string
  children: ReactNode
}

export function ButtonLink({ variant = 'primary', className = '', children, ...rest }: Shared & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </a>
  )
}

export function Button({ variant = 'primary', className = '', children, ...rest }: Shared & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </button>
  )
}
