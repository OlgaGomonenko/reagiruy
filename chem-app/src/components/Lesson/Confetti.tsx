import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const COLORS = ['#a855f7', '#22d3ee', '#34d399', '#fbbf24', '#fb923c', '#f472b6']

/** Конфетти при завершении урока. Отключается, если в системе выбрано «уменьшить движение» */
export default function Confetti({ count = 60 }: { count?: number }) {
  const reduce = useReducedMotion()
  // Случайные параметры считаем один раз при появлении
  const [pieces] = useState(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 900,
      y: -(Math.random() * 500 + 250),
      rotate: Math.random() * 720 - 360,
      delay: Math.random() * 0.25,
      size: 6 + Math.random() * 8,
      color: COLORS[i % COLORS.length],
      round: Math.random() > 0.5,
    })),
  )

  if (reduce) return null

  return (
    <div className="pointer-events-none fixed inset-x-0 top-1/2 z-40 flex justify-center" aria-hidden>
      {pieces.map((p) => (
        <motion.span
          key={p.id}
          className="absolute"
          style={{ width: p.size, height: p.size * (p.round ? 1 : 0.5), background: p.color, borderRadius: p.round ? '50%' : 2 }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 700], opacity: [1, 1, 0], rotate: p.rotate }}
          transition={{ duration: 2.2, delay: p.delay, ease: 'easeOut', times: [0, 0.35, 1] }}
        />
      ))}
    </div>
  )
}
