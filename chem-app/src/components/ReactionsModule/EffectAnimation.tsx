import { AnimatePresence, motion } from 'framer-motion'
import type { ReactionEffectType } from '../../types'

interface EffectAnimationProps {
  effectType: ReactionEffectType
}

/**
 * CSS/Framer-Motion анимация-заглушка вместо будущего видео эффекта реакции.
 * Условно визуализирует поведение веществ по типу эффекта.
 */
export default function EffectAnimation({ effectType }: EffectAnimationProps) {
  return (
    <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-lab-border bg-lab-surface-2 sm:h-64">
      <AnimatePresence mode="wait">
        <motion.div
          key={effectType}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="absolute inset-0"
        >
          {renderEffect(effectType)}
        </motion.div>
      </AnimatePresence>

      <span className="absolute bottom-2 right-3 text-[11px] text-lab-text-muted/70">анимация-заглушка</span>
    </div>
  )
}

function renderEffect(effectType: ReactionEffectType) {
  switch (effectType) {
    case 'bubbles':
      return <BubblesEffect />
    case 'precipitate':
      return <PrecipitateEffect />
    case 'flash':
      return <FlashEffect />
    case 'smoke':
      return <SmokeEffect />
    case 'color-change':
      return <ColorChangeEffect />
    case 'none':
    default:
      return <NoEffect />
  }
}

/** Пузырьки, поднимающиеся со дна сосуда — реакции с выделением газа */
function BubblesEffect() {
  const bubbles = Array.from({ length: 12 })
  return (
    <div className="absolute inset-0 bg-gradient-to-t from-lab-cyan/10 via-transparent to-transparent">
      {bubbles.map((_, i) => {
        const left = 6 + ((i * 37) % 90)
        const size = 6 + (i % 4) * 4
        const delay = (i % 6) * 0.35
        const duration = 2 + (i % 3) * 0.6
        return (
          <motion.span
            key={i}
            className="absolute rounded-full bg-lab-cyan-light/70"
            style={{ left: `${left}%`, width: size, height: size, bottom: 4 }}
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: -210, opacity: [0, 0.9, 0] }}
            transition={{ duration, delay, repeat: Infinity, ease: 'easeIn' }}
          />
        )
      })}
    </div>
  )
}

/** Частицы, оседающие на дно — реакции с образованием осадка */
function PrecipitateEffect() {
  const particles = Array.from({ length: 16 })
  return (
    <div className="absolute inset-0 bg-lab-surface">
      {particles.map((_, i) => {
        const left = 5 + ((i * 23) % 90)
        const delay = (i % 8) * 0.3
        const duration = 1.6 + (i % 4) * 0.3
        return (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-sm bg-lab-violet-light/80"
            style={{ left: `${left}%`, top: 0 }}
            initial={{ y: 0, opacity: 0 }}
            animate={{ y: 190, opacity: [0, 1, 1] }}
            transition={{ duration, delay, repeat: Infinity, ease: 'easeIn' }}
          />
        )
      })}
      {/* Слой осадка на дне сосуда */}
      <div className="absolute inset-x-0 bottom-0 h-3 bg-lab-violet/40 blur-[1px]" />
    </div>
  )
}

/** Яркая вспышка/пульсация — экзотермические реакции горения */
function FlashEffect() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-lab-surface">
      <motion.div
        className="h-24 w-24 rounded-full bg-white"
        style={{ filter: 'blur(6px)' }}
        animate={{ scale: [0.6, 1.6, 0.6], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute h-40 w-40 rounded-full bg-lab-green-light/30"
        animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

/** Полупрозрачный поднимающийся "дым" из размытых пятен — реакции разложения */
function SmokeEffect() {
  const puffs = Array.from({ length: 6 })
  return (
    <div className="absolute inset-0 bg-lab-surface">
      {puffs.map((_, i) => {
        const left = 20 + ((i * 13) % 60)
        const size = 40 + (i % 3) * 20
        const delay = i * 0.5
        return (
          <motion.span
            key={i}
            className="absolute rounded-full bg-lab-text-muted/30"
            style={{ left: `${left}%`, width: size, height: size, bottom: 10, filter: 'blur(10px)' }}
            initial={{ y: 0, opacity: 0, scale: 0.6 }}
            animate={{ y: -180, opacity: [0, 0.6, 0], scale: 1.4 }}
            transition={{ duration: 3.2, delay, repeat: Infinity, ease: 'easeOut' }}
          />
        )
      })}
    </div>
  )
}

/** Плавная смена цвета "жидкости" в сосуде */
function ColorChangeEffect() {
  return (
    <div className="absolute inset-0 flex items-end justify-center bg-lab-surface pb-4">
      <motion.div
        className="h-32 w-24 rounded-b-2xl rounded-t-md border border-lab-border/80"
        animate={{
          backgroundColor: ['#60a5fa66', '#34d39966', '#60a5fa66'],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

/** Заглушка для реакций без выраженного визуального эффекта */
function NoEffect() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-lab-surface text-lab-text-muted">
      <motion.svg
        viewBox="0 0 24 24"
        className="h-10 w-10"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M9 3h6M10 3v5.2L5.5 17a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L14 8.2V3" strokeLinecap="round" strokeLinejoin="round" />
      </motion.svg>
      <span className="text-sm">Видимых внешних изменений нет</span>
    </div>
  )
}
