
import DashboardNavbar from '../components/dashboard/DashboardNavbar'
import DashboardCategoryNav from '../components/dashboard/DashboardCategoryNav'
import DashboardSidebar from '../components/dashboard/DashboardSidebar'
import FeaturedForecast from '../components/dashboard/FeaturedForecast'
import FeaturedForecastSlider from '../components/dashboard/FeaturedForecastSlider'
import DashboardMarketFeed from '../components/dashboard/DashboardMarketFeed'
import MobileBottomNav from '../components/dashboard/MobileBottomNav'
import Footer from '../components/layout/Footer'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] pb-20 text-[var(--text)] md:pb-0">
      <DashboardNavbar />
      <DashboardCategoryNav />

      <main className="mx-auto w-full max-w-[1600px] px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <section className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,2fr)_390px]">
          <FeaturedForecast />
          <DashboardSidebar />
        </section>

        <section className="mt-5">
          <FeaturedForecastSlider />
        </section>

        <section className="mt-10">
          <DashboardMarketFeed />
        </section>
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  )
}
