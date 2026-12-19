import type { Substance } from '../../types'

interface SubstancePickerProps {
  substances: Substance[]
  selectedId: string
  onSelect: (id: string) => void
}

/** Выпадающий список веществ + их полный перечень в виде кнопок для быстрого выбора */
export default function SubstancePicker({ substances, selectedId, onSelect }: SubstancePickerProps) {
  return (
    <div className="flex flex-col gap-3">
      <label htmlFor="substance-select" className="text-sm font-medium text-lab-text-muted">
        Выберите вещество
      </label>
      <select
        id="substance-select"
        value={selectedId}
        onChange={(e) => onSelect(e.target.value)}
        className="w-full rounded-xl border border-lab-border bg-lab-surface-2 px-4 py-3 text-lab-text focus:border-lab-violet focus:outline-none"
      >
        {substances.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name} (pH ≈ {s.ph})
          </option>
        ))}
      </select>

      {/* Список всех веществ для быстрого выбора кликом, удобно на широких экранах */}
      <div className="grid max-h-56 grid-cols-1 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
        {substances.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onSelect(s.id)}
            className={`rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
              s.id === selectedId
                ? 'border-lab-violet bg-lab-violet/10 text-lab-violet-light'
                : 'border-lab-border bg-lab-surface text-lab-text-muted hover:border-lab-violet/40 hover:text-lab-text'
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>
    </div>
  )
}
