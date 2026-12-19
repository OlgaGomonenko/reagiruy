import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveSurvey, useProgress } from '../../learn/progress'
import { SURVEY } from '../../learn/study'
import Button from '../ui/Button'

const SCALE = [1, 2, 3, 4, 5]

/** Маршрут /study/survey — анкета: согласие с утверждениями по шкале 1–5 */
export default function SurveyPage() {
  const progress = useProgress()
  const navigate = useNavigate()
  const [answers, setAnswers] = useState<number[]>(() => progress.study.survey?.answers ?? SURVEY.map(() => 0))
  const [comment, setComment] = useState(progress.study.survey?.comment ?? '')
  const complete = answers.every((a) => a > 0)

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-5">
      <div>
        <h1 className="font-display text-2xl font-bold">Анкета</h1>
        <p className="text-sm text-lab-text-muted">Насколько ты согласен: 1 — совсем нет, 5 — полностью да.</p>
      </div>

      {SURVEY.map((text, i) => (
        <fieldset key={text} className="glass flex flex-col gap-3 rounded-3xl p-5">
          <legend className="sr-only">{text}</legend>
          <p className="font-bold">{text}</p>
          <div className="flex gap-2">
            {SCALE.map((v) => {
              const active = answers[i] === v
              return (
                <button
                  key={v}
                  type="button"
                  aria-pressed={active}
                  aria-label={`${text}: ${v}`}
                  onClick={() => setAnswers((prev) => prev.map((a, k) => (k === i ? v : a)))}
                  className={`h-12 flex-1 rounded-2xl font-display text-lg font-bold transition-[transform,box-shadow] active:translate-y-1 active:shadow-none ${
                    active
                      ? 'bg-lab-violet text-white shadow-[0_4px_0_0_var(--color-lab-violet-dark)]'
                      : 'bg-white/[0.05] text-lab-text-muted shadow-[0_4px_0_0_rgb(255_255_255/0.08)]'
                  }`}
                >
                  {v}
                </button>
              )
            })}
          </div>
        </fieldset>
      ))}

      <label className="glass flex flex-col gap-3 rounded-3xl p-5">
        <span className="font-bold">Что улучшить? (не обязательно)</span>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value.slice(0, 300))}
          rows={3}
          maxLength={300}
          placeholder="Без имён и контактов — анкета анонимная"
          className="resize-none rounded-2xl border border-white/10 bg-white/[0.04] p-3 text-sm outline-none focus:border-lab-violet"
        />
      </label>

      <Button
        block
        disabled={!complete}
        onClick={() => {
          saveSurvey(answers, comment.trim())
          navigate('/study')
        }}
      >
        Сохранить
      </Button>
    </div>
  )
}
