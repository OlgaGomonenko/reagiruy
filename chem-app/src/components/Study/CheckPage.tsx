import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { CHAPTERS } from '../../learn/chapters'
import { saveCheck, todayKey } from '../../learn/progress'
import { diagnosticTest } from '../../learn/tests'
import LessonRunner from '../Lesson/LessonRunner'
import type { TestOutcome } from '../Lesson/LessonRunner'

/** Маршрут /check/pre и /check/post — входной и итоговый тест апробации, без разбора ответов */
export default function CheckPage() {
  const { kind } = useParams()
  if (kind !== 'pre' && kind !== 'post') return <Navigate to="/study" replace />
  return <Check key={kind} kind={kind} />
}

function Check({ kind }: { kind: 'pre' | 'post' }) {
  const navigate = useNavigate()
  const [test] = useState(diagnosticTest)

  function finish(answers: Record<string, boolean>, seconds: number): TestOutcome {
    const byChapter: Record<string, [number, number]> = {}
    for (const c of CHAPTERS) byChapter[c.id] = [0, 0]
    for (const q of test.questions) {
      const entry = byChapter[test.chapterOf[q.id]]
      entry[1]++
      if (answers[q.id]) entry[0]++
    }
    const correct = test.questions.filter((q) => answers[q.id]).length
    saveCheck({ kind, day: todayKey(), correct, total: test.questions.length, seconds, byChapter })
    return {
      title: kind === 'pre' ? 'Входной тест готов' : 'Итоговый тест готов',
      praise:
        kind === 'pre'
          ? `${correct} из ${test.questions.length}. Это точка отсчёта — через неделю занятий сравним с итоговым тестом.`
          : `${correct} из ${test.questions.length}. Сравнение с входным тестом — в разделе «Апробация».`,
      xp: 10,
      success: true,
    }
  }

  return (
    <LessonRunner
      mode="test"
      hideAnswers
      questions={test.questions}
      progressKey={null}
      onTestFinish={finish}
      onExit={() => navigate('/study')}
    />
  )
}
