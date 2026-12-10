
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

// Admin layout and context
import AdminLayout from './components/sections/admin/AdminLayout'
import { AdminProvider } from './context/AdminContext'

// Admin pages
import AdminOverviewPage from './pages/admin/AdminOverviewPage'
import AdminForecastsPage from './pages/admin/AdminForecastsPage'
import AdminCreateForecastPage from './pages/admin/AdminCreateForecastPage'
import AdminPostsPage from './pages/admin/AdminPostsPage'
import AdminCreatePostPage from './pages/admin/AdminCreatePostPage'
import AdminCreatorsPage from './pages/admin/AdminCreatorsPage'
import AdminApplicationsPage from './pages/admin/AdminApplicationsPage'
import AdminUsersPage from './pages/admin/AdminUsersPage'

export default function App() {
  return (
    <Routes>
      {/* Education website */}
      <Route path="/" element={<EducationHomePage />} />
      <Route path="/how-it-works" element={<HowItWorksPage />} />
      <Route path="/guides" element={<GuidesPage />} />

      {/* Main PredictAM application */}
      <Route path="/app" element={<HomePage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/portfolio" element={<PortfolioPage />} />
      <Route path="/explore" element={<ExplorePage />} />
      <Route path="/explore/crypto" element={<CryptoPage />} />
      <Route path="/explore/forecast/:id" element={<ForecastDetailsPage />} />
      <Route path="/explore/:categorySlug" element={<ExplorePage />} />
      <Route path="/leaderboard" element={<LeaderboardPage />} />
      <Route path="/create" element={<CreatePage />} />

      {/* Admin dashboard */}
      <Route
        path="/admin"
        element={
          <AdminProvider>
            <AdminLayout />
          </AdminProvider>
        }
      >
        <Route index element={<AdminOverviewPage />} />

        <Route path="forecasts" element={<AdminForecastsPage />} />
        <Route path="forecasts/create" element={<AdminCreateForecastPage />} />

        <Route path="posts" element={<AdminPostsPage />} />
        <Route path="posts/create" element={<AdminCreatePostPage />} />

        <Route path="applications" element={<AdminApplicationsPage />} />
        <Route path="creators" element={<AdminCreatorsPage />} />
        <Route path="users" element={<AdminUsersPage />} />
      </Route>
    </Routes>
  )
}
