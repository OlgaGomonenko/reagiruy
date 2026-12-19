import { motion } from 'framer-motion'
import type { ChoiceQuestion } from '../../types'
import DisplayTile from './DisplayTile'
import Chem from '../ui/Chem'

interface ChoiceViewProps {
  question: ChoiceQuestion
  selected: number | null
  /** После проверки подсвечиваем правильный и неверно выбранный варианты */
  checked: boolean
  onSelect: (index: number) => void
}

/** Вопрос с выбором одного варианта; клавиши 1–4 тоже работают */
export default function ChoiceView({ question, selected, checked, onSelect }: ChoiceViewProps) {
  return (
    <div className="flex flex-col gap-6">
      {question.display && <DisplayTile text={question.display} />}
      <div className={`grid gap-3 ${question.options.length === 2 ? 'grid-cols-2' : 'sm:grid-cols-2'}`}>
        {question.options.map((option, i) => {
          const isSelected = selected === i
          const isCorrect = checked && i === question.correctIndex
          const isWrong = checked && isSelected && i !== question.correctIndex
          const state = isCorrect
            ? 'border-lab-green bg-lab-green/12 text-lab-green-light shadow-[0_4px_0_0_var(--color-lab-green-dark)]'
            : isWrong
              ? 'border-lab-acid bg-lab-acid/12 text-lab-acid shadow-[0_4px_0_0_var(--color-lab-acid-dark)]'
              : isSelected
                ? 'border-lab-violet bg-lab-violet/12 text-lab-violet-light shadow-[0_4px_0_0_var(--color-lab-violet-dark)]'
                : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06] shadow-[0_4px_0_0_rgb(255_255_255/0.08)]'
          return (
            <motion.button
              key={option}
              type="button"
              disabled={checked}
              onClick={() => onSelect(i)}
              animate={isWrong ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }}
              transition={{ duration: 0.35 }}
              className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-4 text-left text-base font-bold transition-[background-color,border-color,transform] active:translate-y-1 active:shadow-none disabled:active:translate-y-0 ${state}`}
            >
              <kbd className="hidden h-7 w-7 shrink-0 place-items-center rounded-lg border border-current/30 font-sans text-xs opacity-70 sm:grid">
                {i + 1}
              </kbd>
              <Chem text={option} />
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
