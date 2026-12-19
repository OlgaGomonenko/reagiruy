import type { ChemicalElement } from '../../types'
import { categoryStyles } from './categoryMeta'

interface ElementCellProps {
  element: ChemicalElement
  /** Затемнить ячейку, если активен фильтр и категория элемента ему не соответствует */
  dimmed: boolean
  onSelect: (element: ChemicalElement) => void
}

/** Одна клетка таблицы Менделеева: номер, символ, название, масса */
export default function ElementCell({ element, dimmed, onSelect }: ElementCellProps) {
  const style = categoryStyles[element.category]

  // Основная сетка занимает строки 1-7 (периоды). Строка 8 — узкий разделитель,
  // строки 9-10 — отдельный блок лантаноидов/актиноидов (displayRow 8 и 9 соответственно).
  const gridStyle = element.displayRow
    ? { gridRow: element.displayRow + 1, gridColumn: element.displayCol! + 2 }
    : { gridRow: element.period, gridColumn: element.group ?? 1 }

  return (
    <button
      type="button"
      onClick={() => onSelect(element)}
      style={{
        ...gridStyle,
        backgroundColor: style.bg,
        borderColor: style.border,
        opacity: dimmed ? 0.25 : 1,
      }}
      className="flex min-w-0 flex-col justify-between rounded-md border p-1 text-left transition-all duration-150 hover:z-10 hover:scale-110 hover:shadow-lg focus:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-lab-cyan"
      title={`${element.name} (${element.nameLatin})`}
    >
      <span className="text-[9px] leading-none text-lab-text-muted">{element.atomicNumber}</span>
      <span className="text-sm font-bold leading-tight text-lab-text sm:text-base">{element.symbol}</span>
      <span className="truncate text-[8px] leading-tight text-lab-text-muted">{element.name}</span>
    </button>
  )
}
