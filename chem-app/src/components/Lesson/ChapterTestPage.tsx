import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { CHAPTERS, lessonKey } from '../../learn/chapters'
import { skipLessons } from '../../learn/progress'
import { chapterTest, PASS_SHARE } from '../../learn/tests'
import type { Chapter } from '../../types'
import LessonRunner from './LessonRunner'
import type { TestOutcome } from './LessonRunner'

/** Маршрут /test/:chapterId — тест, чтобы пропустить главу, если тема уже знакома */
export default function ChapterTestPage() {
  const { chapterId = '' } = useParams()
  const chapter = CHAPTERS.find((c) => c.id === chapterId)
  if (!chapter) return <Navigate to="/" replace />
  return <ChapterTest key={chapter.id} chapter={chapter} />
}

function ChapterTest({ chapter }: { chapter: Chapter }) {
  const navigate = useNavigate()
  const [questions] = useState(() => chapterTest(chapter))
  const need = Math.ceil(questions.length * PASS_SHARE)

  function finish(answers: Record<string, boolean>): TestOutcome {
    const correct = Object.values(answers).filter(Boolean).length
    if (correct >= need) {
      skipLessons(
        chapter.lessons.map((l) => lessonKey(chapter.id, l.id)),
        correct / questions.length,
      )
      return { title: 'Глава пройдена!', praise: `${correct} из ${questions.length} — «${chapter.title}» засчитана, открыта следующая глава.`, xp: 20, success: true }
    }
    return {
      title: 'Пока не хватило',
      praise: `${correct} из ${questions.length}, а нужно ${need}. Пройди уроки главы — ошибки уже ждут в «Повторении».`,
      xp: 5,
      success: false,
    }
  }

  return <LessonRunner mode="test" questions={questions} progressKey={null} onTestFinish={finish} onExit={() => navigate('/')} />
}
