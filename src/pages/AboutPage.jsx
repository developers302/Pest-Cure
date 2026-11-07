import OurBrand from '../components/about/OurBrand'
import History from '../components/about/History'
import Founder from '../components/about/Founder'
import MissionVision from '../components/about/MissionVision'
import FutureGoals from '../components/about/FutureGoals'
import OurTeam from '../components/about/OurTeam'
import ContactCTA from '../components/ContactCTA'
import AboutHero from '../components/about/AboutHero'
import ScrollReveal from '../components/ScrollReveal'

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <ScrollReveal>
        <OurBrand />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <History />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <Founder />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <FutureGoals />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <MissionVision />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <OurTeam />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <ContactCTA />
      </ScrollReveal>
    </>
  )
}
