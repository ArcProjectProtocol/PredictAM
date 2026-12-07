
import Navbar from '../components/layout/Navbar'
import Hero from '../components/sections/Hero'
import ExploreForecasts from '../components/sections/ExploreForecasts'
import Reputation from '../components/sections/Reputation'
import BuiltOnArc from '../components/sections/BuiltOnArc'
import ForCreators from '../components/sections/ForCreators'
import FinalCTA from '../components/sections/FinalCTA'
import Footer from '../components/layout/Footer'

function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <div id="explore-forecasts" className="scroll-mt-[90px]">
          <ExploreForecasts />
        </div>

        <Reputation />

        <BuiltOnArc />

        <ForCreators />

        <FinalCTA />
      </main>

      <Footer />
    </>
  )
}

export default HomePage
