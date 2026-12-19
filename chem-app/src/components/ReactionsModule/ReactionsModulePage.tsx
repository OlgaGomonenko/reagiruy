import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useReactions, findReaction } from '../../hooks/useReactions'
import SubstanceSelect from './SubstanceSelect'
import ReactionResult from './ReactionResult'

/** Модуль «Химические реакции»: выбор двух веществ, уравнение, анимация эффекта и пояснения */
export default function ReactionsModulePage() {
  const { reactions, loading, source } = useReactions()
  const [substanceA, setSubstanceA] = useState('')
  const [substanceB, setSubstanceB] = useState('')

  // Список веществ для выпадающих списков собираем из уникальных участников реакций
  const substanceNames = useMemo(() => {
    const unique = new Set<string>()
    reactions.forEach((r) => {
      unique.add(r.substanceA)
      unique.add(r.substanceB)
    })
    return Array.from(unique).sort((a, b) => a.localeCompare(b, 'ru'))
  }, [reactions])

  const bothSelected = Boolean(substanceA && substanceB)

  const foundReaction = useMemo(() => {
    if (!bothSelected) return null
    return findReaction(reactions, substanceA, substanceB)
  }, [reactions, substanceA, substanceB, bothSelected])

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8 sm:px-6">
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-lab-text sm:text-3xl">Химические реакции</h1>
        <p className="text-sm text-lab-text-muted sm:text-base">
          Выберите два вещества — и узнаете уравнение реакции, увидите анимацию эффекта и прочитаете, где это
          встречается в жизни.
        </p>
        {source === 'local' && (
          <span className="w-fit rounded-full border border-lab-border bg-lab-surface px-3 py-1 text-xs text-lab-text-muted">
            офлайн-данные
          </span>
        )}
      </header>

      {loading ? (
        <div className="flex items-center justify-center gap-3 rounded-2xl border border-lab-border bg-lab-surface py-16 text-lab-text-muted">
          <motion.span
            className="h-4 w-4 rounded-full border-2 border-lab-violet border-t-transparent"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
          />
          Загружаем базу реакций…
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <SubstanceSelect
              id="substance-a"
              label="Вещество A"
              substances={substanceNames}
              value={substanceA}
              onChange={setSubstanceA}
            />
            <SubstanceSelect
              id="substance-b"
              label="Вещество B"
              substances={substanceNames}
              value={substanceB}
              onChange={setSubstanceB}
            />
          </div>

          <AnimatePresence mode="wait">
            {bothSelected &&
              (foundReaction ? (
                <ReactionResult key={foundReaction.id} reaction={foundReaction} />
              ) : (
                <motion.div
                  key="not-found"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl border border-lab-border bg-lab-surface px-5 py-10 text-center text-lab-text-muted"
                >
                  Такая реакция не идёт или не входит в школьную программу.
                </motion.div>
              ))}
          </AnimatePresence>
        </>
      )}
    </div>
  )
}
