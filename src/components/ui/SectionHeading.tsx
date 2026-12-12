interface Props {
  eyebrow: string
  title: string
  description?: string
  center?: boolean
}

export function SectionHeading({ eyebrow, title, description, center = false }: Props) {
  return (
    <header data-reveal-group className={`mb-14 md:mb-16 ${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}>
      <p data-reveal-item className={`eyebrow mb-4 flex items-center gap-3 ${center ? 'justify-center' : ''}`}>
        <span className="h-px w-8" style={{ background: 'var(--grad)' }} aria-hidden />
        {eyebrow}
      </p>
      <h2 data-reveal-item className="text-4xl font-semibold leading-[1.05] tracking-tightest sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p data-reveal-item className="mt-5 text-base leading-relaxed text-slate-400 md:text-lg">
          {description}
        </p>
      )}
    </header>
  )
}
