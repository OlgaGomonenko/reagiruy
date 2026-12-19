import type { ElementCategory } from '../../types'
import { categoryOrder, categoryStyles } from './categoryMeta'

interface CategoryFilterProps {
  activeCategory: ElementCategory | null
  onChange: (category: ElementCategory | null) => void
  /** Категории, которые реально присутствуют в данных (чтобы не показывать пустые чипы) */
  availableCategories: Set<ElementCategory>
}

/** Панель фильтров-чипов по категориям элементов + легенда цветов */
export default function CategoryFilter({ activeCategory, onChange, availableCategories }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Фильтр по категориям элементов">
      <button
        type="button"
        onClick={() => onChange(null)}
        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
          activeCategory === null
            ? 'border-lab-violet bg-lab-violet/20 text-lab-violet-light'
            : 'border-lab-border bg-lab-surface text-lab-text-muted hover:text-lab-text'
        }`}
      >
        Все категории
      </button>

      {categoryOrder
        .filter((category) => availableCategories.has(category))
        .map((category) => {
          const style = categoryStyles[category]
          const isActive = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => onChange(isActive ? null : category)}
              style={{
                borderColor: isActive ? style.accent : undefined,
                backgroundColor: isActive ? style.bg : undefined,
              }}
              className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors sm:text-sm ${
                isActive ? 'text-lab-text' : 'border-lab-border bg-lab-surface text-lab-text-muted hover:text-lab-text'
              }`}
            >
              <span
                className="h-2.5 w-2.5 flex-none rounded-full"
                style={{ backgroundColor: style.accent }}
                aria-hidden="true"
              />
              {style.label}
            </button>
          )
        })}
    </div>
  )
}
