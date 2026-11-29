import { motion } from 'framer-motion'
import { metrics } from '@/data/portfolio'
import { CountUp } from '@/components/ui/CountUp'
import { EASE, viewportOnce } from '@/utils/animations'

export function Impact() {
  return (
    <section id="impact" aria-labelledby="impact-title" className="relative py-16 md:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 h-[60%] -translate-y-1/2 bg-[radial-gradient(ellipse_50%_50%_at_50%_50%,rgba(124,58,237,0.10),transparent)]" aria-hidden />
      <div className="container-site">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 id="impact-title" className="eyebrow">
            <span className="text-violet-400">↳</span> Measured impact at EBIXCASH
          </h2>
          <p className="hidden font-mono text-[11px] text-zinc-600 sm:block">Figures as stated on my resume</p>
        </div>
        <ul className="grid grid-cols-2 border-y border-white/[0.07] md:grid-cols-5">
          {metrics.map((m, i) => (
            <motion.li
              key={m.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.08 }}
              className={`group relative py-8 pr-4 md:py-12 md:pl-6 ${i === 0 ? 'col-span-2 border-b border-white/[0.07] md:col-span-1 md:border-b-0 md:pl-0' : ''} ${
                i > 0 ? 'md:border-l md:border-white/[0.07]' : ''
              } ${i % 2 === 0 && i > 0 ? 'border-l border-white/[0.07] pl-5' : ''} ${i === 3 || i === 4 ? 'border-t border-white/[0.07] md:border-t-0' : ''}`}
            >
              <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-700 ease-out group-hover:scale-x-100" style={{ background: 'var(--grad)' }} aria-hidden />
              <p className="font-display text-[3.4rem] font-semibold leading-none tracking-tightest text-zinc-50 md:text-[4.2rem]">
                <CountUp to={m.value} suffix={m.suffix} suffixClassName="text-gradient" />
              </p>
              <p className="mt-4 text-sm font-medium text-zinc-200">{m.label}</p>
              <p className="mt-1 max-w-[16rem] text-[13px] leading-relaxed text-zinc-500">{m.description}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
