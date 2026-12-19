import { NavLink, Outlet } from 'react-router-dom'
import Probirchikus from './Probirchikus'

const navItems = [
  { to: '/ph', label: 'pH и индикаторы' },
  { to: '/reactions', label: 'Реакции' },
  { to: '/periodic-table', label: 'Таблица Менделеева' },
]

/** Общий каркас приложения: шапка с навигацией + область текущего модуля */
export default function Layout() {
  return (
    <div className="flex min-h-svh flex-col bg-lab-bg text-lab-text">
      <header className="sticky top-0 z-20 border-b border-lab-border bg-lab-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <NavLink to="/" className="flex items-center gap-2 text-lg font-semibold">
            <Probirchikus className="h-8 w-8 shrink-0" />
            <span className="bg-gradient-to-r from-lab-violet via-lab-cyan to-lab-green bg-clip-text text-transparent">
              Реагируй!
            </span>
          </NavLink>
          <nav className="flex flex-wrap gap-1 sm:gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-lab-surface-2 text-lab-violet-light'
                      : 'text-lab-text-muted hover:bg-lab-surface hover:text-lab-text'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        <Outlet />
      </main>

      <footer className="border-t border-lab-border px-4 py-4 text-center text-xs text-lab-text-muted">
        Реагируй! — химически возможно
      </footer>
    </div>
  )
}
