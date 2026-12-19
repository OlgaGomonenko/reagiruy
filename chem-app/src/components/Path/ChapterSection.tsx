import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Crown, Lock, Star } from 'lucide-react'
import type { Chapter } from '../../types'
import type { Progress } from '../../learn/progress'
import { lessonKey } from '../../learn/chapters'
import { ACCENTS } from '../ui/accent'
import Button from '../ui/Button'
import Mascot from '../ui/Mascot'

/** Смещения узлов по горизонтали — дорожка идёт «змейкой» */
const OFFSETS = [0, 56, 84, 56, 0, -56, -84, -56]

interface ChapterSectionProps {
  chapter: Chapter
  number: number
  progress: Progress
  unlocked: boolean
}

/** Глава на карте: баннер и дорожка из уроков */
export default function ChapterSection({ chapter, number, progress, unlocked }: ChapterSectionProps) {
  const navigate = useNavigate()
  const [openId, setOpenId] = useState<string | null>(null)
  const accent = ACCENTS[chapter.accent]
  const doneCount = chapter.lessons.filter((l) => progress.lessons[lessonKey(chapter.id, l.id)]).length
  const firstOpenIndex = chapter.lessons.findIndex((l) => !progress.lessons[lessonKey(chapter.id, l.id)])

  if (chapter.comingSoon) {
    return (
      <section className="flex flex-col items-center gap-6">
        <div className="flex w-full items-center gap-4 rounded-3xl border border-dashed border-white/10 p-5 opacity-70">
          <div className="flex-1">
            <div className="text-xs font-bold tracking-widest text-lab-text-muted uppercase">Глава {number}</div>
            <h2 className="font-display text-lg font-bold">{chapter.title}</h2>
            <p className="text-sm text-lab-text-muted">{chapter.subtitle}</p>
          </div>
          <span className="rounded-full bg-white/5 px-3 py-1 text-xs font-bold text-lab-text-muted">Скоро</span>
        </div>
        <div className="flex flex-col items-center gap-5 opacity-40">
          {[0, 1].map((i) => (
            <div
              key={i}
              style={{ transform: `translateX(${OFFSETS[i + 1]}px)` }}
              className="grid h-16 w-16 place-items-center rounded-full bg-lab-surface-2 text-lab-text-muted shadow-[0_6px_0_0_var(--color-lab-border)]"
            >
              <Lock size={24} />
            </div>
          ))}
        </div>
      </section>
    )
  }

  return (
    <section className="flex flex-col items-center gap-8">
      <div
        className="relative flex w-full items-center gap-4 overflow-hidden rounded-3xl p-5 text-white shadow-[0_6px_0_0_var(--accent-dark)]"
        style={{ background: accent.gradient, ['--accent-dark' as string]: accent.dark }}
      >
        <div className="flex-1">
          <div className="text-xs font-bold tracking-widest uppercase opacity-80">Глава {number}</div>
          <h2 className="font-display text-xl font-bold">{chapter.title}</h2>
          <p className="text-sm opacity-90">{chapter.subtitle}</p>
        </div>
        <div className="text-right">
          <div className="font-display text-2xl font-bold">
            {doneCount}/{chapter.lessons.length}
          </div>
          <div className="text-xs opacity-80">уроков</div>
        </div>
      </div>

      {/* Клик мимо карточки урока закрывает её */}
      {openId && <div className="fixed inset-0 z-20" onClick={() => setOpenId(null)} />}

      <div className={`relative flex flex-col items-center gap-9 pt-6 ${openId ? 'z-[25]' : ''}`}>
        {/* Пробирчикус «стоит» рядом с дорожкой */}
        <Mascot mood="experiment" className="pointer-events-none absolute top-24 -left-44 hidden h-36 w-36 sm:block" />

        {chapter.lessons.map((lesson, i) => {
          const key = lessonKey(chapter.id, lesson.id)
          const record = progress.lessons[key]
          const isDone = Boolean(record)
          const isCurrent = unlocked && i === firstOpenIndex
          const isLocked = !unlocked || (!isDone && !isCurrent)
          const isOpen = openId === lesson.id

          return (
            <div
              key={lesson.id}
              className="relative"
              style={{ transform: `translateX(${OFFSETS[i % OFFSETS.length]}px)`, zIndex: isOpen ? 40 : undefined }}
            >
              {isCurrent && !isOpen && (
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6 }}
                  className="absolute -top-11 left-1/2 z-10 -translate-x-1/2 rounded-xl border border-white/10 bg-lab-surface-2 px-3 py-1.5 text-xs font-extrabold tracking-wider whitespace-nowrap uppercase"
                  style={{ color: accent.main }}
                >
                  Старт
                </motion.div>
              )}
              {isCurrent && (
                <span className="absolute inset-0 animate-pulse-ring rounded-full" style={{ boxShadow: `0 0 0 4px ${accent.main}` }} />
              )}
              <button
                type="button"
                aria-label={`${lesson.title}${isLocked ? ' — закрыт' : ''}`}
                disabled={isLocked}
                onClick={() => setOpenId(isOpen ? null : lesson.id)}
                className="relative grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full transition-transform duration-100 active:translate-y-1.5 disabled:cursor-not-allowed"
                style={
                  isLocked
                    ? { background: 'var(--color-lab-surface-2)', boxShadow: '0 6px 0 0 var(--color-lab-border)', color: 'var(--color-lab-text-muted)' }
                    : { background: accent.gradient, boxShadow: `0 6px 0 0 ${accent.dark}`, color: 'white' }
                }
              >
                {isLocked ? (
                  <Lock size={26} />
                ) : isDone ? (
                  record.best === 1 ? <Crown size={30} fill="currentColor" /> : <Check size={32} strokeWidth={3.5} />
                ) : (
                  <Star size={30} fill="currentColor" />
                )}
              </button>

              <AnimatePresence>
                {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-24 left-1/2 z-30 flex w-64 -translate-x-1/2 flex-col gap-3 rounded-3xl border border-white/10 bg-lab-surface-2 p-4 shadow-2xl"
                    >
                      <div>
                        <div className="text-xs font-bold tracking-widest text-lab-text-muted uppercase">
                          Урок {i + 1} из {chapter.lessons.length}
                        </div>
                        <div className="font-display text-base font-bold">{lesson.title}</div>
                        {record && (
                          <div className="mt-1 text-xs text-lab-text-muted">Лучший результат: {Math.round(record.best * 100)}%</div>
                        )}
                      </div>
                      <Button variant="violet" block onClick={() => navigate(`/lesson/${chapter.id}/${lesson.id}`)}>
                        {isDone ? 'Повторить' : 'Начать'} · +{isDone ? 5 : 10} XP
                      </Button>
                    </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
