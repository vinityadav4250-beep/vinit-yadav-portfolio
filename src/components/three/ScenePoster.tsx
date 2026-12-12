/** Static stand-in shown while the 3D scene loads, and permanently if WebGL is unavailable. */
export function ScenePoster({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 lg:justify-end lg:pr-[8%] ${hidden ? 'opacity-0' : 'opacity-100'}`}
      aria-hidden
    >
      <svg viewBox="0 0 400 400" className="h-[78%] max-h-[30rem] w-auto">
        <defs>
          <linearGradient id="poster-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7c3aed" />
            <stop offset=".35" stopColor="#3b82f6" />
            <stop offset=".7" stopColor="#ff66ae" />
            <stop offset="1" stopColor="#ff9a4d" />
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#poster-g)" strokeWidth="34" strokeLinecap="round">
          <ellipse cx="200" cy="200" rx="140" ry="62" transform="rotate(15 200 200)" />
          <ellipse cx="200" cy="200" rx="140" ry="62" transform="rotate(75 200 200)" />
          <ellipse cx="200" cy="200" rx="140" ry="62" transform="rotate(135 200 200)" />
        </g>
        <circle cx="62" cy="96" r="20" fill="#ff9a4d" />
        <circle cx="344" cy="316" r="16" fill="#ff66ae" />
        <circle cx="330" cy="78" r="11" fill="#3b82f6" />
      </svg>
    </div>
  )
}
