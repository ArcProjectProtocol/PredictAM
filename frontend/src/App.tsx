
import { Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import ForecastDetailsPage from './pages/ForecastDetailsPage'
import CryptoPage from './pages/CryptoPage'

function App() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<HomePage />} />

      {/* All forecasts */}
      <Route path="/explore" element={<ExplorePage />} />

      {/* Individual forecast details */}
      <Route
        path="/explore/forecast/:id"
        element={<ForecastDetailsPage />}
      />

      {/* Dedicated category pages */}
      <Route
        path="/explore/crypto"
        element={<CryptoPage />}
      />

      {/* Other categories — temporary fallback */}
      <Route
        path="/explore/:categorySlug"
        element={<ExplorePage />}
      />
    </Routes>
  )
}

export default App
