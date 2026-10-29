import Hero from '../components/Hero'
import OurBrand from '../components/about/OurBrand'
import History from '../components/about/History'
import Founder from '../components/about/Founder'
import MissionVision from '../components/about/MissionVision'
import FutureGoals from '../components/about/FutureGoals'
import OurTeam from '../components/about/OurTeam'
import ContactCTA from '../components/ContactCTA'

export default function AboutPage() {
  return (
    <>
    <Hero/>
     <OurBrand />
      <History />
      <Founder />
      <FutureGoals />
      <MissionVision />
    
      <OurTeam />
      <ContactCTA />
    </>
  )
}
