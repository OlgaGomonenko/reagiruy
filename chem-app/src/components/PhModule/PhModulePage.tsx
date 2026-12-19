import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import type { Indicator, IndicatorId, PhEnvironment, Substance } from '../../types'
import substancesData from '../../data/substances.json'
import indicatorsData from '../../data/indicators.json'
import SubstancePicker from './SubstancePicker'
import IndicatorPicker from './IndicatorPicker'
import Flask from './Flask'
import PhScale from './PhScale'

const substances = substancesData as Substance[]
const indicators = indicatorsData as Indicator[]

/** Текстовое и цветовое описание среды по её типу */
const environmentInfo: Record<PhEnvironment, { label: string; textClass: string; bgClass: string; icon: string }> = {
  acidic: { label: 'Кислая среда', textClass: 'text-lab-acid', bgClass: 'bg-lab-acid', icon: '🍋' },
  neutral: { label: 'Нейтральная среда', textClass: 'text-lab-neutral', bgClass: 'bg-lab-neutral', icon: '💧' },
  basic: { label: 'Щелочная среда', textClass: 'text-lab-base', bgClass: 'bg-lab-base', icon: '🧼' },
}

/**
 * Находит цвет и подпись раствора для заданного индикатора и pH вещества.
 * Диапазоны индикатора отсортированы по возрастанию maxPh — берём первый подходящий.
 */
function getLiquidColor(indicator: Indicator, ph: number): { color: string; label: string } {
  const range = indicator.ranges.find((r) => ph <= r.maxPh) ?? indicator.ranges[indicator.ranges.length - 1]
  return { color: range.color, label: range.label }
}

export default function PhModulePage() {
  const [substanceId, setSubstanceId] = useState<string>(substances[0].id)
  const [indicatorId, setIndicatorId] = useState<IndicatorId>('litmus')

  const substance = useMemo(
    () => substances.find((s) => s.id === substanceId) ?? substances[0],
    [substanceId],
  )
  const indicator = useMemo(
    () => indicators.find((i) => i.id === indicatorId) ?? indicators[0],
    [indicatorId],
  )

  const { color: liquidColor, label: colorLabel } = useMemo(
    () => getLiquidColor(indicator, substance.ph),
    [indicator, substance],
  )

  const env = environmentInfo[substance.environment]

  return (
    <div className="flex flex-col gap-8 py-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">pH и индикаторы</h1>
        <p className="mt-2 max-w-2xl text-sm text-lab-text-muted sm:text-base">
          Выберите вещество и индикатор, чтобы увидеть, каким цветом окрасится раствор, и узнать,
          к какой среде — кислой, нейтральной или щелочной — оно относится.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Левая колонка: элементы управления */}
        <div className="flex flex-col gap-6 rounded-2xl border border-lab-border bg-lab-surface p-4 sm:p-6">
          <SubstancePicker substances={substances} selectedId={substanceId} onSelect={setSubstanceId} />
          <IndicatorPicker indicators={indicators} selectedId={indicatorId} onSelect={setIndicatorId} />
        </div>

        {/* Правая колонка: визуализация — колба и шкала pH */}
        <div className="flex flex-col items-center gap-6 rounded-2xl border border-lab-border bg-lab-surface p-4 sm:p-6">
          <Flask liquidColor={liquidColor} colorLabel={colorLabel} />

          <div className="w-full">
            <PhScale ph={substance.ph} />
          </div>

          <motion.div
            key={substance.environment}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className={`flex w-full items-center gap-3 rounded-xl border border-lab-border bg-lab-surface-2 p-4`}
          >
            <span className={`flex h-9 w-9 flex-none items-center justify-center rounded-full ${env.bgClass}/20 text-lg`}>
              {env.icon}
            </span>
            <div>
              <p className={`font-semibold ${env.textClass}`}>{env.label}</p>
              <p className="text-sm text-lab-text-muted">
                {substance.name}: pH ≈ {substance.ph}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Описания выбранного вещества и индикатора */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-lab-border bg-lab-surface p-4 sm:p-5">
          <h2 className="font-semibold text-lab-violet-light">{substance.name}</h2>
          <p className="mt-1 text-sm text-lab-text-muted">{substance.description}</p>
        </div>
        <div className="rounded-2xl border border-lab-border bg-lab-surface p-4 sm:p-5">
          <h2 className="font-semibold text-lab-cyan-light">{indicator.name}</h2>
          <p className="mt-1 text-sm text-lab-text-muted">{indicator.description}</p>
        </div>
      </div>
    </div>
  )
}
