import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { ChemicalElement } from '../../types'
import { categoryStyles, kelvinToCelsius, phaseLabel } from './categoryMeta'

interface ElementCardProps {
  element: ChemicalElement | null
  onClose: () => void
}

/** Форматирует температуру в Кельвинах и Цельсиях, либо прочерк, если данных нет */
function formatTemperature(kelvin: number | null): string {
  if (kelvin === null) return '—'
  return `${kelvin} K (${kelvinToCelsius(kelvin)} °C)`
}

/** Модальная карточка с подробной информацией об элементе */
export default function ElementCard({ element, onClose }: ElementCardProps) {
  // Закрытие по Escape
  useEffect(() => {
    if (!element) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [element, onClose])

  return (
    <AnimatePresence>
      {element && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Информация об элементе ${element.name}`}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-y-auto rounded-2xl border border-lab-border bg-lab-surface p-5 shadow-2xl sm:p-6"
            style={{ maxHeight: '90vh' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className="flex h-16 w-16 flex-none flex-col items-center justify-center rounded-xl border text-2xl font-bold"
                  style={{
                    backgroundColor: categoryStyles[element.category].bg,
                    borderColor: categoryStyles[element.category].border,
                  }}
                >
                  {element.symbol}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-lab-text sm:text-2xl">{element.name}</h2>
                  <p className="text-sm text-lab-text-muted">
                    {element.nameLatin} · №{element.atomicNumber}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть"
                className="flex h-8 w-8 flex-none items-center justify-center rounded-full text-lab-text-muted transition-colors hover:bg-lab-surface-2 hover:text-lab-text"
              >
                ✕
              </button>
            </div>

            <div
              className="mt-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
              style={{
                backgroundColor: categoryStyles[element.category].bg,
                borderColor: categoryStyles[element.category].border,
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: categoryStyles[element.category].accent }}
              />
              {categoryStyles[element.category].label}
            </div>

            {/* Числовые характеристики */}
            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-lab-surface-2 p-3">
                <dt className="text-[11px] uppercase tracking-wide text-lab-text-muted">Атомная масса</dt>
                <dd className="mt-0.5 font-semibold text-lab-text">{element.atomicMass} а.е.м.</dd>
              </div>
              <div className="rounded-lg bg-lab-surface-2 p-3">
                <dt className="text-[11px] uppercase tracking-wide text-lab-text-muted">Агрегатное состояние</dt>
                <dd className="mt-0.5 font-semibold capitalize text-lab-text">{phaseLabel(element.phase)}</dd>
              </div>
              <div className="rounded-lg bg-lab-surface-2 p-3">
                <dt className="text-[11px] uppercase tracking-wide text-lab-text-muted">Плотность</dt>
                <dd className="mt-0.5 font-semibold text-lab-text">
                  {element.density !== null ? `${element.density} г/см³` : '—'}
                </dd>
              </div>
              <div className="rounded-lg bg-lab-surface-2 p-3">
                <dt className="text-[11px] uppercase tracking-wide text-lab-text-muted">Плавление</dt>
                <dd className="mt-0.5 font-semibold text-lab-text">{formatTemperature(element.meltingPointK)}</dd>
              </div>
              <div className="rounded-lg bg-lab-surface-2 p-3">
                <dt className="text-[11px] uppercase tracking-wide text-lab-text-muted">Кипение</dt>
                <dd className="mt-0.5 font-semibold text-lab-text">{formatTemperature(element.boilingPointK)}</dd>
              </div>
              <div className="rounded-lg bg-lab-surface-2 p-3">
                <dt className="text-[11px] uppercase tracking-wide text-lab-text-muted">Период / группа</dt>
                <dd className="mt-0.5 font-semibold text-lab-text">
                  {element.period} / {element.group ?? '—'}
                </dd>
              </div>
            </dl>

            <div className="mt-5">
              <h3 className="text-sm font-semibold text-lab-cyan-light">Описание</h3>
              <p className="mt-1 text-sm text-lab-text-muted">{element.summary}</p>
            </div>

            <div className="mt-4">
              <h3 className="text-sm font-semibold text-lab-green-light">Применение в жизни</h3>
              <p className="mt-1 text-sm text-lab-text-muted">{element.realLifeExamples}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
