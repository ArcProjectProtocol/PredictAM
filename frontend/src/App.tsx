
import { Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import ForecastDetailsPage from './pages/ForecastDetailsPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/explore" element={<ExplorePage />} />
      <Route path="/explore/:id" element={<ForecastDetailsPage />} />
    </Routes>
  )
}

export default App
