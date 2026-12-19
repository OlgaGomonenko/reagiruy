import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CalendarClock, Sparkles } from 'lucide-react'
import { dueMistakes, todayKey, useProgress } from '../../learn/progress'
import { plural } from '../../learn/plural'
import Mascot from '../ui/Mascot'
import Button from '../ui/Button'

/** Раздел «Повторение»: ошибки возвращаются через 1, 3 и 7 дней */
export default function ReviewPage() {
  const progress = useProgress()
  const navigate = useNavigate()
  const due = dueMistakes(progress)
  const later = progress.mistakes.filter((m) => m.due > todayKey())

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass relative flex flex-col items-center gap-4 overflow-hidden rounded-[2rem] p-6 text-center sm:flex-row sm:text-left"
      >
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-lab-cyan/20 blur-3xl" />
        <Mascot mood={due.length ? 'focus' : 'hello'} floating className="relative h-36 w-36 shrink-0" />
        <div className="relative flex flex-col items-center gap-3 sm:items-start">
          <h1 className="font-display text-2xl font-bold">Работа над ошибками</h1>
          {due.length > 0 ? (
            <>
              <p className="text-lab-text-muted">
                {due.length} {plural(due.length, ['задание ждёт', 'задания ждут', 'заданий ждут'])} повторения. Разберёмся вместе!
              </p>
              <Button variant="violet" onClick={() => navigate('/review/session')}>
                Повторить {Math.min(due.length, 10)}
              </Button>
            </>
          ) : (
            <p className="text-lab-text-muted">
              {progress.mistakes.length === 0
                ? 'Ошибок пока нет. Когда ошибёшься в уроке, задание появится здесь, и мы повторим его в нужный момент.'
                : 'На сегодня всё повторено! Остальные задания вернутся позже.'}
            </p>
          )}
        </div>
      </motion.section>

      <section className="grid gap-3 sm:grid-cols-2">
        <div className="glass flex items-center gap-3 rounded-3xl p-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-lab-violet/15 text-lab-violet-light">
            <CalendarClock size={22} />
          </span>
          <div className="text-sm">
            <div className="font-bold">Запланировано</div>
            <div className="text-lab-text-muted">
              {later.length} {plural(later.length, ['задание', 'задания', 'заданий'])} на следующие дни
            </div>
          </div>
        </div>
        <div className="glass flex items-center gap-3 rounded-3xl p-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-lab-green/15 text-lab-green">
            <Sparkles size={22} />
          </span>
          <div className="text-sm">
            <div className="font-bold">Как это работает</div>
            <div className="text-lab-text-muted">Ответил верно — задание вернётся через 1, 3 и 7 дней. Ошибся — всё сначала.</div>
          </div>
        </div>
      </section>
    </div>
  )
}
