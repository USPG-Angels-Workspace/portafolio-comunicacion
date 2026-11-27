"use client"

import { useRef } from "react"
import { useAnimationFrame, useReducedMotion, type MotionValue } from "motion/react"
import { cn } from "cn"

const W = 1200
const H = 220
const STEP = 8
const LINES = [
  { color: "var(--terracota)", width: 2.4, opacity: 1, phase: 0 },
  { color: "var(--salvia)", width: 1.6, opacity: 0.8, phase: 1.7 },
  { color: "var(--ink)", width: 1, opacity: 0.35, phase: 3.1 },
]

/**
 * Onda de voz animada. `chaos` va de 1 (voz nerviosa, irregular) a 0 (voz
 * segura, estable): es la metáfora visual del progreso del curso.
 */
export function VoiceWave({
  chaos,
  className,
  amplitude = 1,
}: {
  chaos?: MotionValue<number>
  className?: string
  amplitude?: number
}) {
  const paths = useRef<(SVGPathElement | null)[]>([])
  const reduce = useReducedMotion()

  useAnimationFrame((time) => {
    const t = reduce ? 0 : time
    const c = chaos ? Math.min(1, Math.max(0, chaos.get())) : 0.6
    LINES.forEach((line, i) => {
      const el = paths.current[i]
      if (!el) return
      let d = ""
      for (let x = 0; x <= W; x += STEP) {
        const env = Math.sin((Math.PI * x) / W) ** 1.4
        const calm = Math.sin(x * 0.018 + t * 0.0016 + line.phase) * (0.55 + 0.1 * i)
        const noisy =
          Math.sin(x * 0.131 + t * 0.011 + line.phase) * 0.55 +
          Math.sin(x * 0.067 - t * 0.0073 + i) * 0.7 +
          Math.sin(x * 0.293 + t * 0.017) * 0.35
        const y = H / 2 + env * (H * 0.38) * amplitude * (calm * (1 - c * 0.6) + noisy * c * 0.85)
        d += `${x === 0 ? "M" : "L"}${x},${y.toFixed(1)}`
      }
      el.setAttribute("d", d)
    })
  })

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
      aria-hidden
      className={cn("w-full overflow-visible", className)}
    >
      {LINES.map((line, i) => (
        <path
          key={i}
          ref={(el) => {
            paths.current[i] = el
          }}
          fill="none"
          stroke={line.color}
          strokeWidth={line.width}
          strokeOpacity={line.opacity}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  )
}
