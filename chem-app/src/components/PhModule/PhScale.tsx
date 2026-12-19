import { motion } from 'framer-motion'

interface PhScaleProps {
  ph: number
}

/** Градиентная шкала pH от 0 до 14 с анимированным маркером текущего значения */
export default function PhScale({ ph }: PhScaleProps) {
  const clamped = Math.min(14, Math.max(0, ph))
  const percent = (clamped / 14) * 100

  return (
    <div className="flex flex-col gap-2">
      <div className="relative pt-8">
        {/* Маркер-указатель, плавно перемещающийся вдоль шкалы */}
        <motion.div
          className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
          initial={false}
          animate={{ left: `${percent}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 16 }}
        >
          <span className="rounded-md bg-lab-surface-2 px-2 py-0.5 text-xs font-semibold text-lab-text shadow">
            {ph}
          </span>
          <span className="mt-0.5 h-0 w-0 border-x-8 border-t-8 border-x-transparent border-t-lab-text-muted" />
        </motion.div>

        {/* Сама градиентная полоса шкалы: красный (кислая) -> зелёный (нейтральная) -> синий (щелочная) */}
        <div
          className="h-4 w-full rounded-full"
          style={{
            background:
              'linear-gradient(to right, #e03131 0%, #ff922b 20%, #ffd43b 35%, #82c91e 50%, #22b8cf 65%, #1971c2 82%, #364fc7 100%)',
          }}
        />
      </div>

      <div className="flex justify-between text-xs text-lab-text-muted">
        <span>0</span>
        <span>7</span>
        <span>14</span>
      </div>
    </div>
  )
}
