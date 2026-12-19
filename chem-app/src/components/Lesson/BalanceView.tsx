import { Fragment } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import type { BalanceQuestion } from '../../types'
import { sideCounts } from '../../learn/chem'
import Chem from '../ui/Chem'
import Stepper from './Stepper'

interface BalanceViewProps {
  question: BalanceQuestion
  coefs: number[]
  checked: boolean
  onChange: (coefs: number[]) => void
}

/** «Расставь коэффициенты»: счётчики над формулами и живая таблица атомов слева и справа */
export default function BalanceView({ question, coefs, checked, onChange }: BalanceViewProps) {
  const { left, right } = question
  const all = [...left, ...right]
  const l = sideCounts(left, coefs.slice(0, left.length))
  const r = sideCounts(right, coefs.slice(left.length))
  const elements = Array.from(new Set([...Object.keys(l), ...Object.keys(r)]))

  const setCoef = (i: number, v: number) => onChange(coefs.map((c, k) => (k === i ? v : c)))

  return (
    <div className="flex flex-col gap-5">
      <div className="glass flex flex-wrap items-end justify-center gap-x-2 gap-y-4 rounded-3xl px-3 py-5">
        {all.map((formula, i) => (
          <Fragment key={formula + i}>
            {i > 0 && (
              <span className="pb-2 text-lab-text-muted">
                {i === left.length ? <ArrowRight size={22} strokeWidth={2.5} /> : <Plus size={18} strokeWidth={2.5} />}
              </span>
            )}
            <div className="flex flex-col items-center gap-2">
              <Stepper label={`Коэффициент перед ${formula}`} value={coefs[i]} disabled={checked} onChange={(v) => setCoef(i, v)} />
              <div className="text-2xl font-extrabold sm:text-3xl">
                {coefs[i] > 1 && <span className="text-lab-amber">{coefs[i]}</span>}
                <Chem text={formula} />
              </div>
            </div>
          </Fragment>
        ))}
      </div>

      {/* Подсказка-«весы»: сколько атомов каждого элемента слева и справа */}
      <div className="flex flex-wrap justify-center gap-2" aria-label="Число атомов слева и справа">
        {elements.map((s) => {
          const ok = l[s] === r[s]
          return (
            <div
              key={s}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-bold ${
                ok ? 'border-lab-green/40 bg-lab-green/10 text-lab-green-light' : 'border-white/10 bg-white/[0.03] text-lab-text-muted'
              }`}
            >
              <span className="text-lab-text">
                <Chem text={s} />
              </span>
              <span className="tabular-nums">
                {l[s] ?? 0} {ok ? '=' : '≠'} {r[s] ?? 0}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
