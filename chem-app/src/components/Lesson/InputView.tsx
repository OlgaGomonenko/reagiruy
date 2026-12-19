import { useEffect, useRef } from 'react'
import type { InputQuestion } from '../../types'
import DisplayTile from './DisplayTile'

interface InputViewProps {
  question: InputQuestion
  value: string
  checked: boolean
  correct: boolean | null
  onChange: (value: string) => void
}

/** Вопрос с вводом ответа. Enter обрабатывает экран урока */
export default function InputView({ question, value, checked, correct, onChange }: InputViewProps) {
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    ref.current?.focus()
  }, [question.id])

  const ring = !checked ? 'border-white/10 focus:border-lab-violet' : correct ? 'border-lab-green text-lab-green-light' : 'border-lab-acid text-lab-acid'

  return (
    <div className="flex flex-col gap-6">
      {question.display && <DisplayTile text={question.display} />}
      <input
        ref={ref}
        value={value}
        readOnly={checked}
        onChange={(e) => onChange(e.target.value)}
        placeholder={question.placeholder}
        inputMode={question.numeric ? 'decimal' : 'text'}
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        maxLength={24}
        aria-label={question.prompt}
        className={`w-full rounded-2xl border-2 bg-white/[0.03] px-5 py-5 text-center text-3xl font-extrabold outline-none placeholder:font-sans placeholder:text-lg placeholder:font-medium placeholder:text-lab-text-muted/60 ${ring}`}
      />
    </div>
  )
}
