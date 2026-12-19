import { Minus, Plus } from 'lucide-react'

interface StepperProps {
  value: number
  onChange: (value: number) => void
  disabled?: boolean
  label: string
  min?: number
  max?: number
}

/** Счётчик − число + для индексов и коэффициентов */
export default function Stepper({ value, onChange, disabled = false, label, min = 1, max = 9 }: StepperProps) {
  const btn =
    'grid h-9 w-9 place-items-center rounded-xl bg-white/[0.06] text-lab-text shadow-[0_3px_0_0_rgb(255_255_255/0.08)] transition-transform active:translate-y-0.5 active:shadow-none disabled:opacity-30 disabled:active:translate-y-0'
  return (
    <div className="flex items-center gap-1.5" role="group" aria-label={label}>
      <button type="button" className={btn} disabled={disabled || value <= min} onClick={() => onChange(value - 1)} aria-label={`${label}: меньше`}>
        <Minus size={16} strokeWidth={3} />
      </button>
      <span className="w-6 text-center text-xl font-extrabold tabular-nums" aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} disabled={disabled || value >= max} onClick={() => onChange(value + 1)} aria-label={`${label}: больше`}>
        <Plus size={16} strokeWidth={3} />
      </button>
    </div>
  )
}
