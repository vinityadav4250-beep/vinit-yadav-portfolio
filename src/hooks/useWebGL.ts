import { useState } from 'react'

function detect() {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(gl)
  } catch {
    return false
  }
}

let cached: boolean | null = null

export function useWebGL() {
  const [ok] = useState(() => (cached ??= detect()))
  return ok
}
