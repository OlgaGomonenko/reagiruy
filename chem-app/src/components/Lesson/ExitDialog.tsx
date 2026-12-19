import { motion } from 'framer-motion'
import Mascot from '../ui/Mascot'
import Button from '../ui/Button'

interface ExitDialogProps {
  onStay: () => void
  onLeave: () => void
}

/** Подтверждение выхода из урока, чтобы не потерять прогресс случайно */
export default function ExitDialog({ onStay, onLeave }: ExitDialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center" onClick={onStay}>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-title"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-sm flex-col items-center gap-4 rounded-3xl border border-white/10 bg-lab-surface-2 p-6 text-center"
      >
        <Mascot mood="doubt" className="h-28 w-28" />
        <h2 id="exit-title" className="font-display text-xl font-bold">
          Уже уходишь?
        </h2>
        <p className="text-sm text-lab-text-muted">Если выйти сейчас, прогресс этого урока не сохранится.</p>
        <Button block onClick={onStay}>
          Продолжить урок
        </Button>
        <button type="button" onClick={onLeave} className="text-sm font-extrabold tracking-wide text-lab-acid uppercase hover:underline">
          Выйти
        </button>
      </motion.div>
    </div>
  )
}
