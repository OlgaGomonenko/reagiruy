import type { ChemicalElement, ElementCategory } from '../../types'
import ElementCell from './ElementCell'

interface PeriodicGridProps {
  elements: ChemicalElement[]
  activeCategory: ElementCategory | null
  onSelect: (element: ChemicalElement) => void
}

/**
 * Сетка 18×7 (группы×периоды) плюс отдельный блок лантаноидов/актиноидов
 * (строки 9-10) под небольшим разделителем (строка 8).
 * Скроллится по горизонтали на узких экранах, чтобы не ломать вёрстку страницы.
 */
export default function PeriodicGrid({ elements, activeCategory, onSelect }: PeriodicGridProps) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-lab-border bg-lab-surface p-3 sm:p-4">
      <div
        className="grid gap-1"
        style={{
          gridTemplateColumns: 'repeat(18, minmax(46px, 1fr))',
          gridTemplateRows: 'repeat(7, minmax(46px, auto)) 16px repeat(2, minmax(46px, auto))',
          minWidth: '900px',
        }}
      >
        {elements.map((element) => (
          <ElementCell
            key={element.atomicNumber}
            element={element}
            dimmed={activeCategory !== null && element.category !== activeCategory}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  )
}
