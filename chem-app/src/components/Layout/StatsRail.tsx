import { Link } from 'react-router-dom'
import { Brain, Flame, Target, Zap } from 'lucide-react'
import type { Progress } from '../../learn/progress'
import { activeStreak, dueMistakes, todayXp } from '../../learn/progress'
import { plural } from '../../learn/plural'

/** Компактные показатели для верхней панели на телефоне */
export function StatPills({ progress }: { progress: Progress }) {
  const streak = activeStreak(progress)
  return (
    <div className="flex items-center gap-2 text-sm font-extrabold">
      <span className={`flex items-center gap-1 rounded-full px-2.5 py-1 ${streak ? 'text-lab-flame' : 'text-lab-text-muted'}`}>
        <Flame size={18} fill={streak ? 'currentColor' : 'none'} /> {streak}
      </span>
      <span className="flex items-center gap-1 rounded-full px-2.5 py-1 text-lab-amber">
        <Zap size={18} fill="currentColor" /> {progress.xp}
      </span>
    </div>
  )
}

/** Кольцо прогресса дневной цели */
export function GoalRing({ value, goal, size = 64 }: { value: number; goal: number; size?: number }) {
  const r = size / 2 - 6
  const c = 2 * Math.PI * r
  const ratio = Math.min(value / goal, 1)
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} stroke="rgb(255 255 255 / 0.08)" strokeWidth="7" fill="none" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke="url(#goal-gradient)"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - ratio)}
        style={{ transition: 'stroke-dashoffset 0.8s ease' }}
      />
      <defs>
        <linearGradient id="goal-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
    </svg>
  )
}

/** Правая колонка на компьютере: серия, XP, дневная цель, повторение */
export default function StatsRail({ progress }: { progress: Progress }) {
  const streak = activeStreak(progress)
  const xpToday = todayXp(progress)
  const due = dueMistakes(progress).length

  return (
    <aside className="sticky top-6 hidden h-fit w-72 shrink-0 flex-col gap-4 xl:flex">
      <div className="glass grid grid-cols-2 gap-3 rounded-3xl p-4">
        <div className="flex items-center gap-2.5">
          <Flame className={streak ? 'text-lab-flame' : 'text-lab-text-muted'} fill={streak ? 'currentColor' : 'none'} size={28} />
          <div>
            <div className="font-display text-lg font-bold">{streak}</div>
            <div className="text-xs text-lab-text-muted">{plural(streak, ['день', 'дня', 'дней'])} подряд</div>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <Zap className="text-lab-amber" fill="currentColor" size={28} />
          <div>
            <div className="font-display text-lg font-bold">{progress.xp}</div>
            <div className="text-xs text-lab-text-muted">всего XP</div>
          </div>
        </div>
      </div>

      <div className="glass flex items-center gap-4 rounded-3xl p-4">
        <div className="relative">
          <GoalRing value={xpToday} goal={progress.dailyGoal} />
          <Target size={22} className="absolute inset-0 m-auto text-lab-green" />
        </div>
        <div>
          <div className="text-sm font-bold">Цель дня</div>
          <div className="text-sm text-lab-text-muted">
            {xpToday} из {progress.dailyGoal} XP
          </div>
          {xpToday >= progress.dailyGoal && <div className="mt-1 text-xs font-bold text-lab-green">Выполнено!</div>}
        </div>
      </div>

      {due > 0 && (
        <Link to="/review" className="glass flex items-center gap-3 rounded-3xl p-4 transition-colors hover:bg-white/5">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-lab-acid/15 text-lab-acid">
            <Brain size={22} />
          </span>
          <div className="text-sm">
            <div className="font-bold">Работа над ошибками</div>
            <div className="text-lab-text-muted">{due} {plural(due, ['задание ждёт', 'задания ждут', 'заданий ждут'])} повторения</div>
          </div>
        </Link>
      )}
    </aside>
  )
}
