import { useState } from 'react'
import { motion } from 'framer-motion'
import type { MatchQuestion } from '../../types'
import { shuffle } from '../../learn/random'
import Chem from '../ui/Chem'

interface MatchViewProps {
  question: MatchQuestion
  /** Все пары собраны; correct — без единой ошибки */
  onDone: (correct: boolean) => void
}

/** Сопоставление пар: нажми слева, потом справа */
export default function MatchView({ question, onDone }: MatchViewProps) {
  const [right] = useState(() => shuffle(question.pairs.map((p) => p[1])))
  const [left] = useState(() => shuffle(question.pairs.map((p) => p[0])))
  const [pickLeft, setPickLeft] = useState<string | null>(null)
  const [matched, setMatched] = useState<string[]>([])
  const [wrong, setWrong] = useState<[string, string] | null>(null)
  const [errors, setErrors] = useState(0)

  const answerOf = (l: string) => question.pairs.find((p) => p[0] === l)?.[1]

  function chooseRight(r: string) {
    if (!pickLeft) return
    if (answerOf(pickLeft) === r) {
      const next = [...matched, pickLeft]
      setMatched(next)
      setPickLeft(null)
      if (next.length === question.pairs.length) onDone(errors === 0)
    } else {
      setWrong([pickLeft, r])
      setErrors((e) => e + 1)
      navigator.vibrate?.(60)
      setTimeout(() => setWrong(null), 450)
      setPickLeft(null)
    }
  }

  const matchedRight = matched.map((l) => answerOf(l))

  const tile = (active: boolean, done: boolean, bad: boolean) =>
    `w-full rounded-2xl border-2 px-3 py-4 text-base font-bold transition-all active:translate-y-1 active:shadow-none ${
      done
        ? 'border-lab-green/30 bg-lab-green/5 text-lab-green/60 shadow-none'
        : bad
          ? 'border-lab-acid bg-lab-acid/12 text-lab-acid'
          : active
            ? 'border-lab-violet bg-lab-violet/12 text-lab-violet-light shadow-[0_4px_0_0_var(--color-lab-violet-dark)]'
            : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06] shadow-[0_4px_0_0_rgb(255_255_255/0.08)]'
    }`

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4">
      <div className="flex flex-col gap-3">
        {left.map((l) => {
          const done = matched.includes(l)
          return (
            <motion.button
              key={l}
              type="button"
              disabled={done}
              animate={wrong?.[0] === l ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
              onClick={() => setPickLeft(l)}
              className={`text-xl font-extrabold ${tile(pickLeft === l, done, wrong?.[0] === l)}`}
            >
              <Chem text={l} />
            </motion.button>
          )
        })}
      </div>
      <div className="flex flex-col gap-3">
        {right.map((r) => {
          const done = matchedRight.includes(r)
          return (
            <motion.button
              key={r}
              type="button"
              disabled={done || !pickLeft}
              animate={wrong?.[1] === r ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
              onClick={() => chooseRight(r)}
              className={`disabled:cursor-default ${tile(false, done, wrong?.[1] === r)}`}
            >
              <Chem text={r} />
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
