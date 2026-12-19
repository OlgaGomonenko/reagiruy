import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import HomePage from './components/Layout/HomePage'
import PhModulePage from './components/PhModule/PhModulePage'
import ReactionsModulePage from './components/ReactionsModule/ReactionsModulePage'
import PeriodicTablePage from './components/PeriodicTable/PeriodicTablePage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="ph" element={<PhModulePage />} />
          <Route path="reactions" element={<ReactionsModulePage />} />
          <Route path="periodic-table" element={<PeriodicTablePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
