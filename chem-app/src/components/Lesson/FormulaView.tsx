import type { FormulaQuestion } from '../../types'
import { assemble } from '../../learn/generators/formulas'
import Chem from '../ui/Chem'
import Stepper from './Stepper'

interface FormulaViewProps {
  question: FormulaQuestion
  counts: [number, number]
  checked: boolean
  correct: boolean | null
  onChange: (counts: [number, number]) => void
}

/** «Собери формулу»: у каждой части свой счётчик индекса, формула собирается вживую */
export default function FormulaView({ question, counts, checked, correct, onChange }: FormulaViewProps) {
  const formula = assemble(question.parts, counts)
  const tone = !checked ? 'text-brand' : correct ? 'text-lab-green-light' : 'text-lab-acid'

  return (
    <div className="flex flex-col gap-6">
      <div
        className="mx-auto grid min-h-32 min-w-48 place-items-center rounded-3xl border border-white/10 bg-gradient-to-br from-lab-cyan/15 via-lab-surface to-lab-violet/15 px-8 py-6"
        aria-live="polite"
      >
        <span className={`inline-block py-2 text-5xl font-extrabold tracking-tight ${tone}`}>
          <Chem text={formula} />
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {question.parts.map((part, i) => (
          <div key={part.text + i} className="glass flex flex-col items-center gap-3 rounded-3xl p-4">
            <div className="text-xs font-bold text-lab-text-muted">
              {part.valence ? `валентность ${part.valence}` : `заряд ${/^\d/.test(part.charge ?? '') ? '' : '1'}${part.charge?.replace('-', '−')}`}
            </div>
            <div className="text-3xl font-extrabold">
              <Chem text={part.charge ? `${part.text}^${part.charge}` : part.text} />
            </div>
            <Stepper
              label={`Индекс у ${part.text}`}
              value={counts[i]}
              disabled={checked}
              onChange={(v) => onChange((i === 0 ? [v, counts[1]] : [counts[0], v]) as [number, number])}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
