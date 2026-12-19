import { AnimatePresence, motion } from 'framer-motion'
import Button from '../ui/Button'
import Mascot from '../ui/Mascot'
import Chem from '../ui/Chem'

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

/** Нижняя зона урока: кнопка «Проверить», после проверки — карточка-разбор от Пробирчикуса */
export default function FeedbackBar({ feedback, actionLabel, actionDisabled, onAction }: FeedbackBarProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-20 bg-gradient-to-t from-lab-bg via-lab-bg/90 to-transparent pt-10">
      <div className="pointer-events-auto mx-auto flex max-w-3xl flex-col gap-3 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-6 sm:pb-6">
        <AnimatePresence mode="wait">
          {feedback && (
            <motion.div
              key={feedback.title + feedback.text}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              role="status"
              aria-live="polite"
              className={`relative flex items-center gap-3 overflow-hidden rounded-3xl border p-3 pr-4 backdrop-blur-xl ${
                feedback.correct
                  ? 'border-lab-green/40 bg-[#0a241c]/90 shadow-[0_0_40px_-12px_var(--color-lab-green)]'
                  : 'border-lab-acid/40 bg-[#2a0e12]/90 shadow-[0_0_40px_-12px_var(--color-lab-acid)]'
              }`}
            >
              <Mascot mood={feedback.correct ? 'hello' : 'doubt'} className="h-16 w-16 shrink-0" />
              <div className="min-w-0">
                <div className={`font-display text-base font-bold ${feedback.correct ? 'text-lab-green-light' : 'text-lab-acid'}`}>{feedback.title}</div>
                <p className={`text-sm leading-snug ${feedback.correct ? 'text-lab-green-light/80' : 'text-[#fecaca]'}`}>
                  <Chem text={feedback.text} />
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <Button
          variant={feedback ? (feedback.correct ? 'primary' : 'danger') : 'primary'}
          disabled={!feedback && actionDisabled}
          onClick={onAction}
          block
          className="sm:ml-auto sm:w-56"
        >
          {feedback ? 'Дальше' : actionLabel}
        </Button>
      </div>
    </div>
  )
}
