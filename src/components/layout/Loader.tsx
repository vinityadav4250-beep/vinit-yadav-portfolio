/** Brief branded cover while fonts and the first layout settle. */
export function Loader({ done }: { done: boolean }) {
  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-navy-950 transition-[opacity,visibility] duration-500 ${done ? 'invisible opacity-0' : 'visible opacity-100'}`}
    >
      <div className="h-14 w-14 animate-spin rounded-full border-[3px] border-white/10 border-r-blush-400 border-t-violet-400" />
    </div>
  )
}
