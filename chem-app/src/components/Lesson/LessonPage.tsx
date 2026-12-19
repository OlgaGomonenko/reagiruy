import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { findLesson, lessonKey } from '../../learn/chapters'
import { useProgress } from '../../learn/progress'
import type { Chapter, Lesson } from '../../types'
import LessonRunner from './LessonRunner'

/** Маршрут /lesson/:chapterId/:lessonId */
export default function LessonPage() {
  const { chapterId = '', lessonId = '' } = useParams()
  const found = findLesson(chapterId, lessonId)
  if (!found) return <Navigate to="/" replace />
  // key пересоздаёт урок при переходе на другой
  return <LessonScreen key={`${chapterId}/${lessonId}`} chapter={found.chapter} lesson={found.lesson} />
}

function LessonScreen({ chapter, lesson }: { chapter: Chapter; lesson: Lesson }) {
  const navigate = useNavigate()
  const progress = useProgress()
  const key = lessonKey(chapter.id, lesson.id)
  // Набор заданий и «был ли урок пройден раньше» фиксируем на старте
  const [questions] = useState(() => lesson.makeQuestions(lesson.size))
  const [isRepeat] = useState(() => Boolean(progress.lessons[key]))

  return (
    <LessonRunner
      mode="lesson"
      questions={questions}
      theory={isRepeat ? undefined : lesson.theory}
      progressKey={key}
      isRepeat={isRepeat}
      onExit={() => navigate('/')}
    />
  )
}
