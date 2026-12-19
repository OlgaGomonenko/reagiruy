import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { CHAPTERS, lessonKey } from '../../learn/chapters'
import { useProgress } from '../../learn/progress'
import type { Progress } from '../../learn/progress'
import Mascot from '../ui/Mascot'
import Button from '../ui/Button'
import ChapterSection from './ChapterSection'

/** Следующий непройденный урок по порядку */
function nextLesson(progress: Progress) {
  for (const chapter of CHAPTERS) {
    if (chapter.comingSoon) continue
    for (const lesson of chapter.lessons) {
      if (!progress.lessons[lessonKey(chapter.id, lesson.id)]) return { chapter, lesson }
    }
  }
  return null
}

/** Главная: приветствие и карта уроков */
export default function PathPage() {
  const progress = useProgress()
  const navigate = useNavigate()
  const next = nextLesson(progress)
  const isNew = Object.keys(progress.lessons).length === 0

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-10">
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass relative flex items-center gap-4 overflow-hidden rounded-[2rem] p-5 sm:gap-6 sm:p-6"
      >
        <div className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-lab-violet/25 blur-3xl" />
        <Mascot mood="hello" floating className="relative h-24 w-24 shrink-0 sm:h-40 sm:w-40" />
        <div className="relative flex min-w-0 flex-1 flex-col items-start gap-3">
          <h1 className="font-display text-lg leading-tight font-bold sm:text-2xl">
            {isNew ? (
              <>
                Привет! Я <span className="text-brand">Пробирчикус</span>
              </>
            ) : (
              'С возвращением!'
            )}
          </h1>
          <p className="text-sm text-lab-text-muted sm:text-base">
            {next
              ? isNew
                ? 'Пять минут в день — и химия станет понятной. Начнём с символов элементов.'
                : `Следующий урок: «${next.lesson.title}».`
              : 'Ты прошёл все доступные уроки! Загляни в «Повторение», а новые главы уже готовятся.'}
          </p>
          {next && (
            <Button onClick={() => navigate(`/lesson/${next.chapter.id}/${next.lesson.id}`)}>
              {isNew ? 'Начать' : 'Продолжить'} <ArrowRight size={18} strokeWidth={3} />
            </Button>
          )}
        </div>
      </motion.section>

      {CHAPTERS.map((chapter, index) => (
        <ChapterSection
          key={chapter.id}
          chapter={chapter}
          number={index + 1}
          progress={progress}
          unlocked={index === 0 || CHAPTERS[index - 1].lessons.every((l) => progress.lessons[lessonKey(CHAPTERS[index - 1].id, l.id)])}
        />
      ))}
    </div>
  )
}
