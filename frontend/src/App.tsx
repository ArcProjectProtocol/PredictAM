
import { Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import EducationHomePage from './pages/EducationHomePage'
import HowItWorksPage from './pages/HowItWorksPage'
import GuidesPage from './pages/GuidesPage'

import ExplorePage from './pages/ExplorePage'
import ForecastDetailsPage from './pages/ForecastDetailsPage'
import CryptoPage from './pages/CryptoPage'
import DashboardPage from './pages/DashboardPage'
import PortfolioPage from './pages/PortfolioPage'
import LeaderboardPage from './pages/LeaderboardPage'
import CreatePage from './pages/CreatePage'

function App() {
  return (
    <Routes>
      {/* Educational website */}
      <Route path="/" element={<EducationHomePage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/guides" element={<GuidesPage />} />

      {/* Main PredictAM application */}
      <Route path="/app" element={<HomePage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/explore" element={<ExplorePage />} />
      <Route
        path="/explore/forecast/:id"
        element={<ForecastDetailsPage />}
      />
      <Route path="/explore/crypto" element={<CryptoPage />} />
      <Route path="/create" element={<CreatePage />} />
      <Route path="/leaderboard" element={<LeaderboardPage />} />

      {/* Other categories */}
      <Route
        path="/explore/:categorySlug"
        element={<ExplorePage />}
      />
    </Routes>
  )
}

export default App
