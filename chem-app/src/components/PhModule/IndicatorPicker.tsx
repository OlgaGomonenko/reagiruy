import type { Indicator, IndicatorId } from '../../types'

interface IndicatorPickerProps {
  indicators: Indicator[]
  selectedId: IndicatorId
  onSelect: (id: IndicatorId) => void
}

/** Переключатель из трёх индикаторов в виде сегментированных кнопок */
export default function IndicatorPicker({ indicators, selectedId, onSelect }: IndicatorPickerProps) {
  return (
    <div className="flex flex-col gap-3">
      <span className="text-sm font-medium text-lab-text-muted">Выберите индикатор</span>
      <div className="flex flex-col gap-2 sm:flex-row">
        {indicators.map((ind) => (
          <button
            key={ind.id}
            type="button"
            onClick={() => onSelect(ind.id)}
            className={`flex-1 rounded-xl border px-4 py-3 text-sm font-medium transition-colors ${
              ind.id === selectedId
                ? 'border-lab-cyan bg-lab-cyan/10 text-lab-cyan-light'
                : 'border-lab-border bg-lab-surface text-lab-text-muted hover:border-lab-cyan/40 hover:text-lab-text'
            }`}
          >
            {ind.name}
          </button>
        ))}
      </div>
    </div>
  )
}
