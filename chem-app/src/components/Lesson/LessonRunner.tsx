import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import type { Question, TheoryCard } from '../../types'
import { checkInput, useSession } from '../../learn/session'
import { activeStreak, finishSession, recordMistake, reviewAnswer, useProgress } from '../../learn/progress'
import { pick } from '../../learn/random'
import ChoiceView from './ChoiceView'
import InputView from './InputView'
import MatchView from './MatchView'
import FormulaView from './FormulaView'
import BalanceView from './BalanceView'
import { assemble } from '../../learn/generators/formulas'
import { equationText, gcdAll, isBalanced } from '../../learn/chem'
import TheoryView from './TheoryView'
import FeedbackBar from './FeedbackBar'
import type { Feedback } from './FeedbackBar'
import CompleteView from './CompleteView'
import ExitDialog from './ExitDialog'
import Chem from '../ui/Chem'
import Flask from '../PhModule/Flask'

const PRAISE = ['Отлично!', 'Верно!', 'Так держать!', 'Химически точно!', 'В точку!']

/** Итог теста, который считает страница теста */
export interface TestOutcome {
  title: string
  praise: string
  xp: number
  success: boolean
}

interface LessonRunnerProps {
  mode: 'lesson' | 'review' | 'test'
  questions: Question[]
  theory?: TheoryCard
  /** Ключ урока для прогресса; для повторения — null */
  progressKey: string | null
  /** Урок уже проходили раньше — опыта меньше */
  isRepeat?: boolean
  /** Тест без разбора: после ответа сразу следующее задание (входной и итоговый тесты) */
  hideAnswers?: boolean
  /** Для mode="test": ответы с первой попытки по id задания → итог */
  onTestFinish?: (answers: Record<string, boolean>, seconds: number) => TestOutcome
  onExit: () => void
}

interface Result {
  xp: number
  accuracy: number
  seconds: number
  title: string
  praise?: string
  success: boolean
}

/** Экран урока: теория → задания с разбором → итог */
export default function LessonRunner({ mode, questions, theory, progressKey, isRepeat = false, hideAnswers = false, onTestFinish, onExit }: LessonRunnerProps) {
  const progress = useProgress()
  const [phase, setPhase] = useState<'theory' | 'quiz' | 'done'>(theory ? 'theory' : 'quiz')
  const [startedAt] = useState(() => Date.now())
  const [selected, setSelected] = useState<number | null>(null)
  const [input, setInput] = useState('')
  // Индексы и коэффициенты; null — ещё не трогали, значит все единицы
  const [counts, setCounts] = useState<[number, number] | null>(null)
  const [coefs, setCoefs] = useState<number[] | null>(null)
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [confirmExit, setConfirmExit] = useState(false)
  const [result, setResult] = useState<Result | null>(null)

  // Ответы с первой попытки — синхронно, чтобы итог теста видел и последний ответ
  const answers = useRef<Record<string, boolean>>({})

  const session = useSession(questions, {
    retry: mode !== 'test',
    onFirstAttempt: (q, correct) => {
      answers.current[q.id] = correct
      if (mode === 'review') reviewAnswer(q.id, correct)
      else if (!correct) recordMistake(q)
    },
  })
  const q = session.current
  const curCounts: [number, number] = counts ?? [1, 1]
  const curCoefs = coefs ?? (q?.kind === 'balance' ? Array<number>(q.left.length + q.right.length).fill(1) : [])

  function showResult(correct: boolean, wrongText: string, explain: string, title?: string) {
    if (hideAnswers) {
      // Без разбора: ответ записан, сразу дальше
      session.answer(correct)
      next()
      return
    }
    if (!correct) navigator.vibrate?.(80)
    setFeedback({
      correct,
      title: title ?? (correct ? pick(PRAISE) : 'Не совсем'),
      text: correct ? explain : `${wrongText} ${explain}`.trim(),
    })
    session.answer(correct)
  }

  function check() {
    if (!q || feedback) return
    if (q.kind === 'choice' && selected !== null) {
      const correct = selected === q.correctIndex
      showResult(correct, `Правильный ответ: ${q.options[q.correctIndex]}.`, q.explain)
    } else if (q.kind === 'input' && input.trim()) {
      const { correct, nearMiss } = checkInput(input, q.answers, q.numeric)
      if (nearMiss) showResult(false, `Проверь заглавные и строчные буквы. Правильно: ${q.answers[0]}.`, '', 'Почти!')
      else showResult(correct, `Правильный ответ: ${q.answers[0]}.`, q.explain)
    } else if (q.kind === 'formula') {
      const [a, b] = curCounts
      const [x, y] = q.answer
      const right = assemble(q.parts, q.answer)
      if (a === x && b === y) showResult(true, '', q.explain)
      else if (a * y === b * x) showResult(false, `Индексы нужно сократить: ${right}.`, '', 'Почти!')
      else showResult(false, `Правильно: ${right}.`, q.explain)
    } else if (q.kind === 'balance') {
      const balanced = isBalanced(q.left, q.right, curCoefs)
      if (balanced && gcdAll(curCoefs) === 1) showResult(true, '', q.explain)
      else if (balanced) showResult(false, `Атомы сходятся, но коэффициенты можно сократить: ${equationText(q.left, q.right, q.answer)}.`, '', 'Почти!')
      else showResult(false, 'Атомы слева и справа не сходятся. Правильно:', q.explain)
    }
  }

  function next() {
    if (session.isLast) {
      const seconds = Math.round((Date.now() - startedAt) / 1000)
      if (mode === 'test' && onTestFinish) {
        const correct = Object.values(answers.current).filter(Boolean).length
        const accuracy = questions.length ? correct / questions.length : 0
        const outcome = onTestFinish({ ...answers.current }, seconds)
        finishSession({ key: null, accuracy, xp: outcome.xp })
        setResult({ xp: outcome.xp, accuracy, seconds, title: outcome.title, praise: outcome.praise, success: outcome.success })
      } else {
        const accuracy = session.accuracy
        const xp =
          mode === 'review' ? Math.max(2, session.correctFirst * 2) : isRepeat ? 5 : 10 + (accuracy === 1 ? 5 : 0)
        finishSession({ key: progressKey, accuracy, xp })
        setResult({ xp, accuracy, seconds, title: mode === 'review' ? 'Повторение завершено!' : 'Урок пройден!', success: true })
      }
      setPhase('done')
    }
    setFeedback(null)
    setSelected(null)
    setInput('')
    setCounts(null)
    setCoefs(null)
    session.next()
  }

  const canCheck = q
    ? q.kind === 'choice'
      ? selected !== null
      : q.kind === 'input'
        ? input.trim().length > 0
        : q.kind === 'formula' || q.kind === 'balance'
    : false

  function primaryAction() {
    if (phase === 'theory') setPhase('quiz')
    else if (feedback) next()
    else check()
  }

  // Клавиатура на компьютере: Enter — основная кнопка, 1–9 — варианты ответа
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (confirmExit || phase === 'done') return
      if (e.key === 'Enter') {
        e.preventDefault()
        if (phase === 'theory' || feedback || canCheck) primaryAction()
      } else if (phase === 'quiz' && !feedback && q?.kind === 'choice') {
        const n = Number(e.key)
        if (n >= 1 && n <= q.options.length) setSelected(n - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (phase === 'done' && result) {
    return (
      <div className="mx-auto flex min-h-svh w-full max-w-3xl flex-col px-4">
        <CompleteView
          title={result.title}
          praise={result.praise}
          celebrate={result.success}
          xp={result.xp}
          accuracy={result.accuracy}
          seconds={result.seconds}
          streak={activeStreak(progress)}
          onContinue={onExit}
        />
      </div>
    )
  }

  const progressRatio = phase === 'theory' ? 0 : session.solved / session.total

  return (
    <div className="flex min-h-svh flex-col">
      <header className="mx-auto flex w-full max-w-3xl items-center gap-4 px-4 pt-5 sm:px-6">
        <button
          type="button"
          aria-label="Выйти из урока"
          onClick={() => (session.pos > 0 || feedback ? setConfirmExit(true) : onExit())}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-lab-text-muted transition-colors hover:bg-white/5 hover:text-lab-text"
        >
          <X size={26} />
        </button>
        {/* Прогресс урока — «ячейки»: по одной на задание, заполняются при верном ответе */}
        <div
          className="flex flex-1 gap-1.5"
          role="progressbar"
          aria-valuenow={Math.round(progressRatio * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          {Array.from({ length: session.total }, (_, i) => (
            <span key={i} className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-white/8">
              <motion.span
                className="absolute inset-0 rounded-full bg-gradient-to-r from-lab-green to-lab-cyan shadow-[0_0_12px_var(--color-lab-green)]"
                initial={false}
                animate={{ scaleX: phase !== 'theory' && i < session.solved ? 1 : 0 }}
                style={{ originX: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 24 }}
              />
            </span>
          ))}
        </div>
        <span className="w-10 text-right text-sm font-bold text-lab-text-muted tabular-nums">
          {phase === 'theory' ? 0 : session.solved}/{session.total}
        </span>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 pt-8 pb-48 sm:px-6">
        <AnimatePresence mode="wait">
          {phase === 'theory' && theory ? (
            <motion.div key="theory" exit={{ opacity: 0, x: -30 }}>
              <TheoryView theory={theory} />
            </motion.div>
          ) : q ? (
            <motion.div
              key={`${q.id}-${session.pos}`}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-2">
                <span className="w-fit rounded-full bg-lab-violet/15 px-3 py-1 text-xs font-extrabold tracking-widest text-lab-violet-light uppercase">
                  {q.tag}
                </span>
                <h1 className="font-display text-xl leading-snug font-bold sm:text-2xl">
                  <Chem text={q.prompt} />
                </h1>
              </div>

              {q.kind === 'choice' && q.flask && (
                <div className="-my-2 flex justify-center">
                  <Flask compact liquidColor={q.flask.color} colorLabel={q.flask.label} />
                </div>
              )}
              {q.kind === 'choice' && <ChoiceView question={q} selected={selected} checked={Boolean(feedback)} onSelect={setSelected} />}
              {q.kind === 'input' && (
                <InputView question={q} value={input} checked={Boolean(feedback)} correct={feedback?.correct ?? null} onChange={setInput} />
              )}
              {q.kind === 'formula' && (
                <FormulaView question={q} counts={curCounts} checked={Boolean(feedback)} correct={feedback?.correct ?? null} onChange={setCounts} />
              )}
              {q.kind === 'balance' && <BalanceView question={q} coefs={curCoefs} checked={Boolean(feedback)} onChange={setCoefs} />}
              {q.kind === 'match' && (
                <MatchView
                  question={q}
                  onDone={(correct) =>
                    showResult(correct, 'Пары собраны, но с ошибками.', q.explain, correct ? undefined : 'Почти!')
                  }
                />
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>

      {(phase === 'theory' || q?.kind !== 'match' || feedback) && (
        <FeedbackBar
          feedback={phase === 'quiz' ? feedback : null}
          actionLabel={phase === 'theory' ? 'Начать задания' : 'Проверить'}
          actionDisabled={phase === 'quiz' && !canCheck}
          onAction={primaryAction}
        />
      )}

      {confirmExit && <ExitDialog onStay={() => setConfirmExit(false)} onLeave={onExit} />}
    </div>
  )
}
