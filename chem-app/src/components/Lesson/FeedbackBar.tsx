import { AnimatePresence, motion } from 'framer-motion'
import { Check, X } from 'lucide-react'
import Button from '../ui/Button'

export interface Feedback {
  correct: boolean
  title: string
  text: string
}

interface FeedbackBarProps {
  feedback: Feedback | null
  /** Подпись и доступность основной кнопки, пока ответ не проверен */
  actionLabel: string
  actionDisabled: boolean
  onAction: () => void
}

/** Нижняя панель урока: кнопка «Проверить», после проверки — цветной разбор ответа */
export default function FeedbackBar({ feedback, actionLabel, actionDisabled, onAction }: FeedbackBarProps) {
  const tone = feedback ? (feedback.correct ? 'bg-[#0b2a20] border-lab-green/30' : 'bg-[#2c0f13] border-lab-acid/30') : 'border-white/5 bg-lab-bg/80'

  return (
    <div className={`fixed inset-x-0 bottom-0 z-20 border-t backdrop-blur-xl transition-colors duration-200 ${tone}`}>
      <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:px-6 sm:py-6">
        <AnimatePresence mode="wait">
          {feedback && (
            <motion.div
              key={feedback.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-1 items-start gap-3"
              role="status"
              aria-live="polite"
            >
              <span
                className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${feedback.correct ? 'bg-lab-green text-[#03231a]' : 'bg-lab-acid text-[#2a0606]'}`}
              >
                {feedback.correct ? <Check size={26} strokeWidth={3.5} /> : <X size={26} strokeWidth={3.5} />}
              </span>
              <div>
                <div className={`font-display text-lg font-bold ${feedback.correct ? 'text-lab-green-light' : 'text-lab-acid'}`}>{feedback.title}</div>
                <p className={`text-sm ${feedback.correct ? 'text-lab-green-light/80' : 'text-lab-acid/85'}`}>{feedback.text}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        {!feedback && <div className="hidden flex-1 sm:block" />}
        <Button
          variant={feedback ? (feedback.correct ? 'primary' : 'danger') : 'primary'}
          disabled={!feedback && actionDisabled}
          onClick={onAction}
          className="sm:min-w-44"
        >
          {feedback ? 'Дальше' : actionLabel}
        </Button>
      </div>
    </div>
  )
}
