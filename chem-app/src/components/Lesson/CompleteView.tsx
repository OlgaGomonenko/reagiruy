import { motion } from 'framer-motion'
import { Flame, Target, Timer, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Mascot from '../ui/Mascot'
import Button from '../ui/Button'
import Confetti from './Confetti'
import { plural } from '../../learn/plural'

interface CompleteViewProps {
  title: string
  /** Своя подпись вместо похвалы по точности */
  praise?: string
  /** Конфетти и радостный Пробирчикус; false — спокойный итог (тест не сдан) */
  celebrate?: boolean
  xp: number
  accuracy: number
  seconds: number
  streak: number
  onContinue: () => void
}

function StatTile({ icon: Icon, label, value, color, delay }: { icon: LucideIcon; label: string; value: string; color: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 260, damping: 18 }}
      className="glass flex flex-1 flex-col items-center gap-2 rounded-3xl px-2 py-4"
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full" style={{ background: `${color}22`, color }}>
        <Icon size={20} strokeWidth={2.4} />
      </span>
      <div className="font-display text-xl font-bold" style={{ color }}>
        {value}
      </div>
      <div className="text-xs font-semibold text-lab-text-muted">{label}</div>
    </motion.div>
  )
}

/** Итог урока: Пробирчикус радуется, конфетти, XP, точность, время */
export default function CompleteView({ title, praise: customPraise, celebrate = true, xp, accuracy, seconds, streak, onContinue }: CompleteViewProps) {
  const pct = Math.round(accuracy * 100)
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
  const praise = customPraise ?? (pct === 100 ? 'Без единой ошибки — химически безупречно!' : pct >= 75 ? 'Отличный результат!' : 'Ошибки уже ждут в «Повторении» — так они запомнятся.')

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 py-8 text-center">
      {celebrate && <Confetti />}
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 14 }}>
        <Mascot mood={celebrate ? 'hello' : 'think'} floating className="h-48 w-48 sm:h-56 sm:w-56" />
      </motion.div>
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-bold text-brand">{title}</h1>
        <p className="text-lab-text-muted">{praise}</p>
      </div>
      <div className="flex w-full max-w-md gap-3">
        <StatTile icon={Zap} label="опыт" value={`+${xp}`} color="#fbbf24" delay={0.2} />
        <StatTile icon={Target} label="точность" value={`${pct}%`} color="#34d399" delay={0.35} />
        <StatTile icon={Timer} label="время" value={time} color="#22d3ee" delay={0.5} />
      </div>
      {streak > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex items-center gap-2 font-bold text-lab-flame"
        >
          <Flame size={22} fill="currentColor" /> {streak} {plural(streak, ['день', 'дня', 'дней'])} подряд
        </motion.div>
      )}
      <Button onClick={onContinue} className="mt-2 w-full max-w-md">
        Продолжить
      </Button>
    </div>
  )
}
