import { useId } from 'react'
import { motion } from 'framer-motion'
import { Check, Crown, Lock } from 'lucide-react'
import type { ACCENTS } from '../ui/accent'
import Chem from '../ui/Chem'

export type NodeState = 'locked' | 'current' | 'done' | 'perfect'

/** Шестиугольник с вершиной вверху — как кольцо бензола на схемах */
const HEX = '38,2 73,22 73,62 38,82 3,62 3,22'
export const HEX_W = 76
export const HEX_H = 90

interface HexNodeProps {
  code: string
  title: string
  index: number
  state: NodeState
  accent: (typeof ACCENTS)[keyof typeof ACCENTS]
  onClick: () => void
}

/** Узел дорожки: объёмный шестиугольник с «символом» урока и кольцом внутри */
export default function HexNode({ code, title, index, state, accent, onClick }: HexNodeProps) {
  const gradId = useId()
  const locked = state === 'locked'
  const current = state === 'current'
  const face = locked ? 'var(--color-lab-surface-2)' : `url(#${gradId})`
  const base = locked ? 'var(--color-lab-border)' : accent.dark

  return (
    <button
      type="button"
      disabled={locked}
      onClick={onClick}
      aria-label={`Урок ${index}: ${title}${locked ? ', закрыт' : ''}`}
      className="group relative block disabled:cursor-not-allowed"
      style={{ width: HEX_W, height: HEX_H }}
    >
      {/* Пульсирующий контур у текущего урока */}
      {current && (
        <motion.svg
          viewBox="0 0 76 90"
          className="pointer-events-none absolute inset-0 overflow-visible"
          animate={{ scale: [1, 1.22], opacity: [0.8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeOut' }}
        >
          <polygon points={HEX} fill="none" stroke={accent.main} strokeWidth="3" />
        </motion.svg>
      )}

      {/* Нижний слой — «толщина» кнопки */}
      <svg viewBox="0 0 76 90" className="absolute inset-0 translate-y-[6px]" aria-hidden>
        <polygon points={HEX} fill={base} strokeLinejoin="round" stroke={base} strokeWidth="4" />
      </svg>

      {/* Верхний слой: при нажатии опускается на толщину */}
      <span className="absolute inset-0 transition-transform duration-100 group-enabled:group-active:translate-y-[6px]">
        <svg viewBox="0 0 76 90" className="absolute inset-0" aria-hidden>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={accent.main} />
              <stop offset="100%" stopColor={accent.dark} />
            </linearGradient>
          </defs>
          <polygon points={HEX} fill={face} stroke={locked ? 'var(--color-lab-border)' : accent.main} strokeLinejoin="round" strokeWidth="4" />
          {/* Кольцо внутри — ароматическая связь */}
          <circle cx="38" cy="42" r="23" fill="none" stroke="white" strokeOpacity={locked ? 0.06 : 0.28} strokeWidth="2" />
        </svg>
        <span
          className={`absolute inset-x-0 top-0 grid place-items-center font-extrabold tracking-tight ${code.length > 3 ? 'text-lg' : code.length > 2 ? 'text-xl' : 'text-[1.6rem]'} ${locked ? 'text-lab-text-muted/60' : 'text-white'}`}
          style={{ height: 84 }}
        >
          {locked ? <Lock size={24} /> : <Chem text={code} />}
        </span>
        {(state === 'done' || state === 'perfect') && (
          <span
            className="absolute -top-1 -right-2 grid h-6 w-6 place-items-center rounded-full border-2 border-lab-bg text-[#0b0a14]"
            style={{ background: state === 'perfect' ? 'var(--color-lab-amber)' : 'var(--color-lab-green)' }}
          >
            {state === 'perfect' ? <Crown size={13} fill="currentColor" /> : <Check size={14} strokeWidth={3.5} />}
          </span>
        )}
      </span>
    </button>
  )
}
