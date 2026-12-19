import { NavLink, Outlet } from 'react-router-dom'
import { BookOpen, Brain, ChartNoAxesColumn, Route } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { dueMistakes, useProgress } from '../../learn/progress'
import StatsRail, { StatPills } from './StatsRail'

interface NavItem {
  to: string
  label: string
  icon: LucideIcon
}

const NAV: NavItem[] = [
  { to: '/', label: 'Путь', icon: Route },
  { to: '/review', label: 'Повторение', icon: Brain },
  { to: '/reference', label: 'Справочник', icon: BookOpen },
  { to: '/progress', label: 'Прогресс', icon: ChartNoAxesColumn },
]

function Logo() {
  return (
    <NavLink to="/" className="flex items-center gap-2.5">
      <img src={`${import.meta.env.BASE_URL}mascot/hello-256.webp`} alt="" className="h-10 w-10 object-contain" />
      <span className="font-display text-xl font-bold text-brand">Реагируй!</span>
    </NavLink>
  )
}

/** Каркас приложения: боковое меню на компьютере, нижние вкладки на телефоне */
export default function AppShell() {
  const progress = useProgress()
  const due = dueMistakes(progress).length

  const badge = (to: string) =>
    to === '/review' && due > 0 ? (
      <span className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-lab-acid px-1.5 text-[11px] font-bold text-white">
        {due}
      </span>
    ) : null

  return (
    <div className="flex min-h-svh">
      {/* Боковое меню (компьютер) */}
      <aside className="sticky top-0 hidden h-svh w-64 shrink-0 flex-col gap-8 border-r border-white/5 px-5 py-7 lg:flex">
        <Logo />
        <nav className="flex flex-col gap-1.5">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold tracking-wide transition-colors ${
                  isActive
                    ? 'bg-lab-violet/15 text-lab-violet-light ring-1 ring-lab-violet/40'
                    : 'text-lab-text-muted hover:bg-white/5 hover:text-lab-text'
                }`
              }
            >
              <Icon size={22} strokeWidth={2.2} />
              {label}
              {badge(to)}
            </NavLink>
          ))}
        </nav>
        <p className="mt-auto text-xs text-lab-text-muted">Химически возможно</p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Верхняя панель (телефон и планшет) */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-white/5 bg-lab-bg/70 px-4 py-2.5 backdrop-blur-xl lg:hidden">
          <Logo />
          <StatPills progress={progress} />
        </header>

        <div className="mx-auto flex w-full max-w-6xl flex-1 gap-10 px-4 pt-6 pb-28 sm:px-6 lg:pb-10">
          <main className="min-w-0 flex-1">
            <Outlet />
          </main>
          <StatsRail progress={progress} />
        </div>
      </div>

      {/* Нижние вкладки (телефон и планшет) */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-white/5 bg-lab-bg/85 px-2 pt-1.5 pb-[calc(0.4rem+env(safe-area-inset-bottom))] backdrop-blur-xl lg:hidden">
        {NAV.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `relative flex flex-1 flex-col items-center gap-1 rounded-xl py-1.5 text-[11px] font-bold transition-colors ${
                isActive ? 'text-lab-violet-light' : 'text-lab-text-muted'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`grid h-8 w-14 place-items-center rounded-full transition-colors ${isActive ? 'bg-lab-violet/20' : ''}`}>
                  <Icon size={22} strokeWidth={2.2} />
                </span>
                {label}
                {to === '/review' && due > 0 && (
                  <span className="absolute top-0.5 right-[calc(50%-1.6rem)] h-2.5 w-2.5 rounded-full bg-lab-acid ring-2 ring-lab-bg" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
