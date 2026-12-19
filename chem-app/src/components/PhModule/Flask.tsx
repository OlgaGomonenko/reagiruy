import { motion } from 'framer-motion'

interface FlaskProps {
  liquidColor: string
  colorLabel: string
  /** Компактная колба для заданий урока */
  compact?: boolean
}

/** Анимированная колба с жидкостью, цвет которой плавно меняется при смене вещества/индикатора */
export default function Flask({ liquidColor, colorLabel, compact = false }: FlaskProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <svg
        viewBox="0 0 200 240"
        className={compact ? 'h-36 w-28 sm:h-44 sm:w-36' : 'h-56 w-44 sm:h-64 sm:w-52'}
        role="img"
        aria-label={`Колба с раствором ${colorLabel} цвета`}
      >
        {/* Горлышко колбы */}
        <rect x="85" y="10" width="30" height="55" rx="4" fill="none" stroke="#2c2745" strokeWidth="4" />
        {/* Обод горлышка */}
        <rect x="78" y="8" width="44" height="12" rx="4" fill="#1c1930" stroke="#2c2745" strokeWidth="3" />

        {/* Колба (коническая форма) */}
        <path
          d="M 85 62 L 85 110 L 30 210 Q 25 228 45 228 L 155 228 Q 175 228 170 210 L 115 110 L 115 62 Z"
          fill="rgba(28,25,48,0.5)"
          stroke="#2c2745"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Жидкость внутри колбы, обрезанная по форме сосуда */}
        <clipPath id="flask-clip">
          <path d="M 85 62 L 85 110 L 30 210 Q 25 228 45 228 L 155 228 Q 175 228 170 210 L 115 110 L 115 62 Z" />
        </clipPath>
        <g clipPath="url(#flask-clip)">
          <motion.rect
            x="20"
            y="120"
            width="160"
            height="120"
            initial={false}
            animate={{ fill: liquidColor }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          />
          {/* Блик на поверхности жидкости */}
          <motion.ellipse
            cx="100"
            cy="118"
            rx="80"
            ry="6"
            initial={false}
            animate={{ fill: liquidColor }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            opacity={0.85}
          />
        </g>

        {/* Блик стекла */}
        <path d="M 95 70 L 60 150" stroke="rgba(255,255,255,0.08)" strokeWidth="6" strokeLinecap="round" />
      </svg>

      <span className="text-sm text-lab-text-muted">
        Цвет раствора: <span className="font-medium text-lab-text">{colorLabel}</span>
      </span>
    </div>
  )
}
