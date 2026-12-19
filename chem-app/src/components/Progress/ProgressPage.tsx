import { useState } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, ChevronRight, FlaskConical, Flame, Target, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { LucideIcon } from 'lucide-react'
import { CHAPTERS, lessonKey } from '../../learn/chapters'
import { activeStreak, resetProgress, todayXp, useProgress } from '../../learn/progress'
import { plural } from '../../learn/plural'
import { ACCENTS } from '../ui/accent'
import { GoalRing } from '../Layout/StatsRail'

function Stat({ icon: Icon, value, label, color }: { icon: LucideIcon; value: string; label: string; color: string }) {
  return (
    <div className="glass flex items-center gap-3 rounded-3xl p-4">
      <Icon size={30} style={{ color }} fill={Icon === Flame || Icon === Zap ? 'currentColor' : 'none'} />
      <div>
        <div className="font-display text-xl font-bold">{value}</div>
        <div className="text-xs text-lab-text-muted">{label}</div>
      </div>
    </div>
  )
}

/** Прогресс: статистика, дневная цель и главы */
export default function ProgressPage() {
  const progress = useProgress()
  const [confirmReset, setConfirmReset] = useState(false)
  const streak = activeStreak(progress)
  const xpToday = todayXp(progress)
  const records = Object.values(progress.lessons)
  // Уроки, засчитанные тестом пропуска, в среднюю точность не входят
  const studied = records.filter((r) => !r.skipped)
  const avg = studied.length ? Math.round((studied.reduce((s, r) => s + r.best, 0) / studied.length) * 100) : 0

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <h1 className="font-display text-2xl font-bold">Прогресс</h1>

      <div className="grid grid-cols-2 gap-3">
        <Stat icon={Flame} value={String(streak)} label={`${plural(streak, ['день', 'дня', 'дней'])} подряд`} color="#fb923c" />
        <Stat icon={Zap} value={String(progress.xp)} label="опыта всего" color="#fbbf24" />
        <Stat icon={BookOpen} value={String(records.length)} label={`${plural(records.length, ['урок пройден', 'урока пройдено', 'уроков пройдено'])}`} color="#a855f7" />
        <Stat icon={Target} value={`${avg}%`} label="средняя точность" color="#34d399" />
      </div>

      <section className="glass flex items-center gap-5 rounded-3xl p-5">
        <div className="relative">
          <GoalRing value={xpToday} goal={progress.dailyGoal} size={88} />
          <span className="absolute inset-0 grid place-items-center font-display text-sm font-bold">
            {Math.min(100, Math.round((xpToday / progress.dailyGoal) * 100))}%
          </span>
        </div>
        <div>
          <h2 className="font-display font-bold">Цель дня</h2>
          <p className="text-sm text-lab-text-muted">
            {xpToday} из {progress.dailyGoal} XP. Это примерно три урока — около десяти минут.
          </p>
        </div>
      </section>

      <Link to="/study" className="glass flex items-center gap-4 rounded-3xl p-5 transition-colors hover:bg-white/[0.06]">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lab-cyan/15 text-lab-cyan-light">
          <FlaskConical size={22} />
        </span>
        <div className="flex-1">
          <h2 className="font-display font-bold">Апробация</h2>
          <p className="text-sm text-lab-text-muted">Входной и итоговый тест, анкета — помоги проверить тренажёр</p>
        </div>
        <ChevronRight size={20} className="text-lab-text-muted" />
      </Link>

      <section className="flex flex-col gap-3">
        <h2 className="font-display font-bold">Главы</h2>
        {CHAPTERS.map((chapter) => {
          const done = chapter.lessons.filter((l) => progress.lessons[lessonKey(chapter.id, l.id)]).length
          const ratio = chapter.lessons.length ? done / chapter.lessons.length : 0
          const accent = ACCENTS[chapter.accent]
          return (
            <div key={chapter.id} className={`glass flex flex-col gap-2 rounded-2xl p-4 ${chapter.comingSoon ? 'opacity-50' : ''}`}>
              <div className="flex items-center justify-between text-sm">
                <span className="font-bold">{chapter.title}</span>
                <span className="text-lab-text-muted">{chapter.comingSoon ? 'скоро' : `${done}/${chapter.lessons.length}`}</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-white/8">
                <motion.div className="h-full rounded-full" style={{ background: accent.gradient }} initial={{ width: 0 }} animate={{ width: `${ratio * 100}%` }} />
              </div>
            </div>
          )
        })}
      </section>

      <section className="flex flex-col items-start gap-2 pt-4 text-sm text-lab-text-muted">
        <p>Прогресс хранится только на этом устройстве, регистрация не нужна.</p>
        {confirmReset ? (
          <div className="flex items-center gap-4">
            <span>Удалить весь прогресс без возможности восстановления?</span>
            <button type="button" className="font-bold text-lab-acid hover:underline" onClick={() => { resetProgress(); setConfirmReset(false) }}>
              Да, сбросить
            </button>
            <button type="button" className="font-bold hover:underline" onClick={() => setConfirmReset(false)}>
              Отмена
            </button>
          </div>
        ) : (
          <button type="button" className="font-bold text-lab-acid/80 hover:underline" onClick={() => setConfirmReset(true)}>
            Сбросить прогресс
          </button>
        )}
      </section>
    </div>
  )
}
