import { useMemo, useState } from 'react'
import type { ChemicalElement, ElementCategory } from '../../types'
import elementsData from '../../data/elements.json'
import PeriodicGrid from './PeriodicGrid'
import CategoryFilter from './CategoryFilter'
import ElementCard from './ElementCard'

const elements = elementsData as ChemicalElement[]

export default function PeriodicTablePage() {
  const [activeCategory, setActiveCategory] = useState<ElementCategory | null>(null)
  const [selectedElement, setSelectedElement] = useState<ChemicalElement | null>(null)

  // Набор категорий, реально встречающихся в данных — для фильтра-легенды
  const availableCategories = useMemo(() => new Set(elements.map((e) => e.category)), [])

  return (
    <div className="flex flex-col gap-6 py-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">Таблица Менделеева</h1>
        <p className="mt-2 max-w-2xl text-sm text-lab-text-muted sm:text-base">
          Все 118 химических элементов. Кликните по клетке, чтобы узнать подробности об элементе,
          а фильтр по категориям поможет найти элементы одной группы свойств.
        </p>
      </div>

      <CategoryFilter
        activeCategory={activeCategory}
        onChange={setActiveCategory}
        availableCategories={availableCategories}
      />

      <PeriodicGrid elements={elements} activeCategory={activeCategory} onSelect={setSelectedElement} />

      <p className="text-xs text-lab-text-muted">
        Ряды под таблицей — лантаноиды (6-й период) и актиноиды (7-й период), вынесенные отдельно, чтобы таблица
        оставалась компактной.
      </p>

      <ElementCard element={selectedElement} onClose={() => setSelectedElement(null)} />
    </div>
  )
}
