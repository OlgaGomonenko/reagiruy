import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Atom, ChevronRight, FlaskConical, TestTube } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface RefCard {
  to: string
  title: string
  text: string
  icon: LucideIcon
  color: string
}

const CARDS: RefCard[] = [
  { to: '/reference/periodic-table', title: 'Таблица Менделеева', text: 'Все 118 элементов с карточками и фильтрами', icon: Atom, color: '#a855f7' },
  { to: '/reference/ph', title: 'Лаборатория pH', text: 'Вещества, индикаторы и цвет раствора', icon: FlaskConical, color: '#22d3ee' },
  { to: '/reference/reactions', title: 'Реакции', text: 'Уравнения и признаки школьных реакций', icon: TestTube, color: '#34d399' },
]

/** Справочник: материалы, к которым можно вернуться в любой момент */
export default function ReferencePage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-bold">Справочник</h1>
        <p className="mt-1 text-lab-text-muted">Подсмотреть можно всегда — это тоже учёба.</p>
      </div>

      <div className="flex flex-col gap-3">
        {CARDS.map(({ to, title, text, icon: Icon, color }, i) => (
          <motion.div key={to} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
            <Link to={to} className="glass group flex items-center gap-4 rounded-3xl p-4 transition-colors hover:bg-white/[0.06]">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl" style={{ background: `${color}22`, color }}>
                <Icon size={28} />
              </span>
              <div className="flex-1">
                <div className="font-display font-bold">{title}</div>
                <div className="text-sm text-lab-text-muted">{text}</div>
              </div>
              <ChevronRight className="text-lab-text-muted transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        ))}
      </div>

      <section className="glass flex flex-col gap-2 rounded-3xl p-5 text-sm text-lab-text-muted">
        <h2 className="font-display text-base font-bold text-lab-text">Источники и лицензии</h2>
        <p>
          Данные об элементах: открытый датасет{' '}
          <a className="text-lab-cyan-light underline" href="https://github.com/Bowserinator/Periodic-Table-JSON" target="_blank" rel="noreferrer">
            Periodic-Table-JSON
          </a>{' '}
          (CC BY-SA 3.0). Описания элементов — по материалам Википедии (CC BY-SA).
        </p>
        <p>Шрифты Manrope, Unbounded и Atkinson Hyperlegible — SIL Open Font License. Иконки — Lucide (ISC).</p>
        <p>Персонаж Пробирчикус — авторский рисунок проекта.</p>
      </section>
    </div>
  )
}
