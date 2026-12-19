import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { dueMistakes, useProgress } from '../../learn/progress'
import { reshuffle } from '../../learn/session'
import { shuffle } from '../../learn/random'
import LessonRunner from '../Lesson/LessonRunner'

/** Маршрут /review/session: до 10 заданий, которые пора повторить */
export default function ReviewSession() {
  const navigate = useNavigate()
  const progress = useProgress()
  // Список фиксируем на старте: во время повторения ошибки меняют свои даты
  const [questions] = useState(() => shuffle(dueMistakes(progress)).slice(0, 10).map((m) => reshuffle(m.question)))

  if (questions.length === 0) return <Navigate to="/review" replace />

  return <LessonRunner mode="review" questions={questions} progressKey={null} onExit={() => navigate('/review')} />
}
