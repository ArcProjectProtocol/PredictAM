
import Navbar from '../components/layout/Navbar'
import Hero from '../components/sections/Hero'
import ExploreForecasts from '../components/sections/ExploreForecasts'
import HowItWorks from '../components/sections/HowItWorks'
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

        <div id="explore" className="scroll-mt-[76px] pb-[76rem]">
          <ExploreForecasts />
        </div>

        <div id="how-it-works" className="scroll-mt-[76px]">
          <HowItWorks />
        </div>

        <Reputation />

        <BuiltOnArc />

        <div id="for-creators" className="scroll-mt-[76px]">
          <ForCreators />
        </div>

        <FinalCTA />
      </main>

      <Footer />
    </>
  )
}

export default HomePage
