import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import AppShell from './components/Layout/AppShell'
import PathPage from './components/Path/PathPage'
import LessonPage from './components/Lesson/LessonPage'
import ReviewPage from './components/Review/ReviewPage'
import ReviewSession from './components/Review/ReviewSession'
import ReferencePage from './components/Reference/ReferencePage'
import ProgressPage from './components/Progress/ProgressPage'

// Справочные модули грузятся по требованию — первая загрузка приложения быстрее
const PeriodicTablePage = lazy(() => import('./components/PeriodicTable/PeriodicTablePage'))
const PhModulePage = lazy(() => import('./components/PhModule/PhModulePage'))
const ReactionsModulePage = lazy(() => import('./components/ReactionsModule/ReactionsModulePage'))

function Loading() {
  return <div className="py-20 text-center text-lab-text-muted">Загружаем…</div>
}

function App() {
  return (
    // reducedMotion="user" — уважаем системную настройку «уменьшить движение»
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Suspense fallback={<Loading />}>
          <Routes>
            {/* Урок и повторение — на весь экран, без меню */}
            <Route path="lesson/:chapterId/:lessonId" element={<LessonPage />} />
            <Route path="review/session" element={<ReviewSession />} />

            <Route element={<AppShell />}>
              <Route index element={<PathPage />} />
              <Route path="review" element={<ReviewPage />} />
              <Route path="reference" element={<ReferencePage />} />
              <Route path="reference/periodic-table" element={<PeriodicTablePage />} />
              <Route path="reference/ph" element={<PhModulePage />} />
              <Route path="reference/reactions" element={<ReactionsModulePage />} />
              <Route path="progress" element={<ProgressPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </MotionConfig>
  )
}

export default App
