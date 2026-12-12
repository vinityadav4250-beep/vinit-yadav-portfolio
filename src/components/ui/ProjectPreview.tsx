import type { Project } from '@/data/portfolio'

/** Drawn request-flow preview for projects without a photo. */
function FlowDiagram() {
  const steps = ['Quotation', 'Proposal', 'KYC', 'Payment', 'Policy PDF']
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950 p-5">
      <svg viewBox="0 0 420 240" className="h-full w-full" aria-hidden>
        <defs>
          <linearGradient id="flow-g" x1="0" x2="1">
            <stop offset="0" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#ff66ae" />
          </linearGradient>
        </defs>
        <g fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#e2e8f0">
          <rect x="10" y="98" width="86" height="44" rx="12" fill="#181d48" stroke="#3b82f6" />
          <text x="53" y="124" textAnchor="middle">CRM</text>
          <rect x="132" y="92" width="96" height="56" rx="14" fill="#181d48" stroke="url(#flow-g)" strokeWidth="2" />
          <text x="180" y="116" textAnchor="middle">.NET API</text>
          <text x="180" y="134" textAnchor="middle" fontSize="9" fill="#94a3b8">encrypt · map</text>
          <path d="M96 120H132" stroke="url(#flow-g)" strokeWidth="2" strokeDasharray="5 4" />
          {steps.map((s, i) => {
            const y = 14 + i * 45
            return (
              <g key={s}>
                <path d={`M228 120C262 120 262 ${y + 16} 296 ${y + 16}`} stroke="url(#flow-g)" strokeWidth="1.5" fill="none" strokeDasharray="5 4" />
                <rect x="296" y={y} width="112" height="32" rx="10" fill="#0e1233" stroke="#ffffff22" />
                <text x="352" y={y + 20} textAnchor="middle">{s}</text>
              </g>
            )
          })}
        </g>
      </svg>
    </div>
  )
}

export function ProjectPreview({ project, eager = false }: { project: Project; eager?: boolean }) {
  if (!project.image) return <FlowDiagram />
  return (
    <img
      src={`${import.meta.env.BASE_URL}${project.image}`}
      alt={project.imageAlt ?? ''}
      width={1400}
      height={962}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
    />
  )
}
