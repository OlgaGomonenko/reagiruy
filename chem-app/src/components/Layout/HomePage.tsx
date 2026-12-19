import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Probirchikus from './Probirchikus'

const cards = [
  {
    to: '/ph',
    title: 'pH и индикаторы',
    description: 'Смешивай вещества и индикаторы, наблюдай за изменением цвета раствора',
    accent: 'from-lab-violet to-lab-violet-light',
  },
  {
    to: '/reactions',
    title: 'Химические реакции',
    description: 'Выбери два вещества и узнай, что произойдёт при их взаимодействии',
    accent: 'from-lab-cyan to-lab-cyan-light',
  },
  {
    to: '/periodic-table',
    title: 'Таблица Менделеева',
    description: 'Все 118 элементов с карточками, фильтрами и данными об их свойствах',
    accent: 'from-lab-green to-lab-green-light',
  },
]

/** Стартовая страница с навигацией по трём модулям проекта */
export default function HomePage() {
  return (
    <div className="flex flex-col gap-8 py-6">
      <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center sm:gap-6 sm:text-left">
        <Probirchikus waving className="h-28 w-28 shrink-0 sm:h-32 sm:w-32" />
        <div className="flex flex-col items-center gap-3 sm:items-start">
          <div className="relative rounded-2xl border border-lab-border bg-lab-surface px-4 py-2 text-sm font-medium text-lab-text-muted">
            Привет! Я Пробирчикус. Химически возможно — заходи, покажу!
          </div>
          <h1 className="text-3xl font-bold sm:text-4xl">
            Реагируй!{' '}
            <span className="bg-gradient-to-r from-lab-violet via-lab-cyan to-lab-green bg-clip-text text-transparent">
              Химически возможно
            </span>
          </h1>
          <p className="max-w-xl text-lab-text-muted">
            Интерактивные модули для изучения кислотности, реакций и периодической системы элементов
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {cards.map((card, i) => (
          <motion.div
            key={card.to}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
          >
            <Link
              to={card.to}
              className="group flex h-full flex-col gap-3 rounded-2xl border border-lab-border bg-lab-surface p-5 transition-colors hover:border-lab-violet/50"
            >
              <div className={`h-1.5 w-10 rounded-full bg-gradient-to-r ${card.accent}`} />
              <h2 className="text-lg font-semibold text-lab-text">{card.title}</h2>
              <p className="text-sm text-lab-text-muted">{card.description}</p>
              <span className="mt-auto text-sm font-medium text-lab-violet-light group-hover:underline">
                Перейти →
              </span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
