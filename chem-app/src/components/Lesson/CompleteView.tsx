import { motion } from 'framer-motion'
import { Flame, Target, Timer, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Mascot from '../ui/Mascot'
import Button from '../ui/Button'
import Confetti from './Confetti'
import { plural } from '../../learn/plural'

interface CompleteViewProps {
  title: string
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
      className="flex flex-1 flex-col overflow-hidden rounded-2xl border-2"
      style={{ borderColor: color }}
    >
      <div className="py-1 text-center text-[11px] font-extrabold tracking-widest text-[#0b0a14] uppercase" style={{ background: color }}>
        {label}
      </div>
      <div className="flex items-center justify-center gap-1.5 py-3 font-display text-xl font-bold" style={{ color }}>
        <Icon size={20} strokeWidth={2.6} /> {value}
      </div>
    </motion.div>
  )
}

/** Итог урока: Пробирчикус радуется, конфетти, XP, точность, время */
export default function CompleteView({ title, xp, accuracy, seconds, streak, onContinue }: CompleteViewProps) {
  const pct = Math.round(accuracy * 100)
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
  const praise = pct === 100 ? 'Без единой ошибки — химически безупречно!' : pct >= 75 ? 'Отличный результат!' : 'Ошибки уже ждут в «Повторении» — так они запомнятся.'

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 py-8 text-center">
      <Confetti />
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 200, damping: 14 }}>
        <Mascot mood="hello" floating className="h-48 w-48 sm:h-56 sm:w-56" />
      </motion.div>
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-bold text-brand">{title}</h1>
        <p className="text-lab-text-muted">{praise}</p>
      </div>
      <div className="flex w-full max-w-md gap-3">
        <StatTile icon={Zap} label="Опыт" value={`+${xp}`} color="#fbbf24" delay={0.2} />
        <StatTile icon={Target} label="Точность" value={`${pct}%`} color="#34d399" delay={0.35} />
        <StatTile icon={Timer} label="Время" value={time} color="#22d3ee" delay={0.5} />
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
