import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Crown, FastForward, Lock } from 'lucide-react'
import type { Chapter } from '../../types'
import type { Progress } from '../../learn/progress'
import { lessonKey } from '../../learn/chapters'
import { ACCENTS } from '../ui/accent'
import Button from '../ui/Button'
import Mascot from '../ui/Mascot'
import RingProgress from '../ui/RingProgress'
import HexNode, { HEX_H, HEX_W } from './HexNode'
import type { NodeState } from './HexNode'

/** Геометрия дорожки: ширина колонки, шаг по вертикали и смещения узлов «волной» */
const WIDTH = 280
const STEP = 118
const OFFSETS = [0, 62, 92, 62, 0, -62, -92, -62]
const POPOVER_W = 256

interface ChapterSectionProps {
  chapter: Chapter
  number: number
  progress: Progress
  unlocked: boolean
}

/** Глава на карте: заголовок и дорожка-«молекула» из шестиугольников, соединённых связями */
export default function ChapterSection({ chapter, number, progress, unlocked }: ChapterSectionProps) {
  const navigate = useNavigate()
  const [openId, setOpenId] = useState<string | null>(null)
  const accent = ACCENTS[chapter.accent]
  const isDone = (i: number) => Boolean(progress.lessons[lessonKey(chapter.id, chapter.lessons[i].id)])
  const doneCount = chapter.lessons.filter((_, i) => isDone(i)).length
  const firstOpenIndex = chapter.lessons.findIndex((_, i) => !isDone(i))

  const header = (
    <div className={`glass relative flex w-full items-center gap-4 overflow-hidden rounded-3xl p-5 pl-6 ${chapter.comingSoon ? 'opacity-60' : ''}`}>
      <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: chapter.comingSoon ? 'rgb(255 255 255 / 0.1)' : accent.gradient }} />
      <span className="font-display text-3xl font-bold" style={{ color: chapter.comingSoon ? 'var(--color-lab-text-muted)' : accent.main }}>
        {String(number).padStart(2, '0')}
      </span>
      <div className="min-w-0 flex-1">
        <h2 className="font-display text-lg leading-tight font-bold">{chapter.title}</h2>
        <p className="text-sm text-lab-text-muted">{chapter.subtitle}</p>
      </div>
      {chapter.comingSoon ? (
        <span className="flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1 text-xs font-bold text-lab-text-muted">
          <Lock size={12} /> скоро
        </span>
      ) : (
        <RingProgress value={doneCount} total={chapter.lessons.length} color={accent.main} />
      )}
    </div>
  )

  if (chapter.comingSoon) return <section>{header}</section>

  const stateOf = (i: number): NodeState => {
    const record = progress.lessons[lessonKey(chapter.id, chapter.lessons[i].id)]
    if (record) return record.best === 1 ? 'perfect' : 'done'
    if (unlocked && i === firstOpenIndex) return 'current'
    return 'locked'
  }

  const centerX = (i: number) => WIDTH / 2 + OFFSETS[i % OFFSETS.length]
  const centerY = (i: number) => i * STEP + 42
  const height = (chapter.lessons.length - 1) * STEP + HEX_H + 10

  return (
    <section className="flex flex-col items-center gap-8">
      <div className="flex w-full flex-col gap-3">
        {header}
        {doneCount < chapter.lessons.length && (
          // Тема уже знакома — можно сдать тест и засчитать главу целиком
          <button
            type="button"
            onClick={() => navigate(`/test/${chapter.id}`)}
            className="group flex items-center gap-3 self-end rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-left text-sm font-bold text-lab-text-muted shadow-[0_3px_0_0_rgb(255_255_255/0.06)] transition-[transform,box-shadow,color] hover:text-lab-text active:translate-y-0.5 active:shadow-none"
          >
            <FastForward size={16} style={{ color: accent.main }} />
            Уже знаю тему — тест
          </button>
        )}
      </div>

      {openId && <div className="fixed inset-0 z-20" onClick={() => setOpenId(null)} />}

      <div className={`relative ${openId ? 'z-[25]' : ''}`} style={{ width: WIDTH, height }}>
        {/* Связи между уроками: пройденные — сплошные цветные, остальные — пунктир */}
        <svg className="absolute inset-0 overflow-visible" width={WIDTH} height={height} aria-hidden>
          {chapter.lessons.slice(1).map((lesson, k) => {
            const i = k + 1
            const done = isDone(i - 1)
            return (
              <line
                key={lesson.id}
                x1={centerX(i - 1)}
                y1={centerY(i - 1)}
                x2={centerX(i)}
                y2={centerY(i)}
                stroke={done ? accent.main : 'rgb(255 255 255 / 0.14)'}
                strokeWidth={done ? 5 : 3}
                strokeDasharray={done ? undefined : '2 9'}
                strokeLinecap="round"
              />
            )
          })}
        </svg>

        <Mascot mood="experiment" className="pointer-events-none absolute top-28 -left-48 hidden h-40 w-40 md:block" />

        {chapter.lessons.map((lesson, i) => {
          const state = stateOf(i)
          const record = progress.lessons[lessonKey(chapter.id, lesson.id)]
          const isOpen = openId === lesson.id
          const left = centerX(i) - HEX_W / 2
          // Карточка урока не вылезает за края колонки больше чем на 40 px
          const popLeft = Math.min(Math.max(centerX(i) - POPOVER_W / 2, -40), WIDTH + 40 - POPOVER_W) - left

          return (
            <div key={lesson.id} className="absolute" style={{ left, top: i * STEP, zIndex: isOpen ? 40 : 1 }}>
              {state === 'current' && !isOpen && (
                // Ярлык стоит сбоку — с той стороны, где больше места
                <motion.span
                  animate={{ x: OFFSETS[i % OFFSETS.length] > 0 ? [0, -4, 0] : [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.6 }}
                  className="absolute top-9 z-10 rounded-full px-3 py-1 text-xs font-extrabold whitespace-nowrap text-[#0b0a14]"
                  style={{ background: accent.main, ...(OFFSETS[i % OFFSETS.length] > 0 ? { right: HEX_W + 10 } : { left: HEX_W + 10 }) }}
                >
                  сейчас
                </motion.span>
              )}
              <HexNode
                code={lesson.code}
                title={lesson.title}
                index={i + 1}
                state={state}
                accent={accent}
                onClick={() => setOpenId(isOpen ? null : lesson.id)}
              />

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-[6.5rem] flex flex-col gap-3 rounded-3xl border border-white/10 bg-lab-surface-2 p-4 shadow-2xl"
                    style={{ left: popLeft, width: POPOVER_W }}
                  >
                    <div>
                      <div className="text-xs font-semibold text-lab-text-muted">
                        Урок {i + 1} из {chapter.lessons.length} · {lesson.theory.title}
                      </div>
                      <div className="font-display text-base font-bold">{lesson.title}</div>
                      {record && (
                        <div className="mt-1 flex items-center gap-1.5 text-xs text-lab-text-muted">
                          {record.best === 1 ? <Crown size={13} className="text-lab-amber" /> : <Check size={13} className="text-lab-green" />}
                          лучший результат {Math.round(record.best * 100)}%
                        </div>
                      )}
                    </div>
                    <Button variant="violet" block onClick={() => navigate(`/lesson/${chapter.id}/${lesson.id}`)}>
                      {record ? 'Повторить' : 'Начать'} · +{record ? 5 : 10} XP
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
