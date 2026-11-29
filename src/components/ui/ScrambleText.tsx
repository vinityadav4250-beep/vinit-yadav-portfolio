import { useEffect, useState } from 'react'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}=+*#01'

/** Text that "decodes" from random glyphs into the final string once `play` is true. */
export function ScrambleText({ text, play = true, className = '' }: { text: string; play?: boolean; className?: string }) {
  const [out, setOut] = useState(text)

  useEffect(() => {
    if (!play || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOut(text)
      return
    }
    let frame = 0
    let tick = 0
    const total = text.length * 2 + 10
    const loop = () => {
      tick++
      const revealed = Math.max(0, Math.floor((tick - 10) / 2))
      setOut(
        text
          .split('')
          .map((ch, i) => (ch === ' ' || i < revealed ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join(''),
      )
      if (tick < total) frame = requestAnimationFrame(loop)
      else setOut(text)
    }
    frame = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frame)
  }, [text, play])

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{out}</span>
    </span>
  )
}
