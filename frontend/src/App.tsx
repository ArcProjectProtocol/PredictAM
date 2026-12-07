import { Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import ForecastDetailsPage from './pages/ForecastDetailsPage'
import CryptoPage from './pages/CryptoPage'
import DashboardPage from './pages/DashboardPage'
import PortfolioPage from './pages/PortfolioPage'
import HowItWorksModal from './components/onboarding/HowItWorksModal'
import LeaderboardPage from './pages/LeaderboardPage'
import CreatePage from './pages/CreatePage'

function App() {
  return (
    <>
      <HowItWorksModal />

      <Routes>
        <Route path="/" element={<HomePage />} />

        {/* Main Dashboard */}
        <Route path="/dashboard" element={<DashboardPage />} />

        {/* Dedicated Portfolio */}
        <Route path="/portfolio" element={<PortfolioPage />} />

        {/* Explore */}
        <Route path="/explore" element={<ExplorePage />} />

        {/* Forecast Details */}
        <Route
          path="/explore/forecast/:id"
          element={<ForecastDetailsPage />}
        />

        {/* Crypto */}
        <Route path="/explore/crypto" element={<CryptoPage />} />

        {/* CREATE PAGE */}
        <Route path="/create" element={<CreatePage />} />


        {/* Leaderboard */}
        <Route path="/leaderboard" element={<LeaderboardPage />} />

        {/* Other Categories */}
        <Route
          path="/explore/:categorySlug"
          element={<ExplorePage />}
        />
      </Routes>
    </>
  )
}

export default App