import About from '../components/About'
import Spaces from '../components/Spaces'
import Services from '../components/Services'
import Process from '../components/Process'
import Cote from '../components/Cote'
import Certifications from '../components/Certifications'
import Clients from '../components/Clients'
import Gallery from '../components/Gallery'
import ContactCTA from '../components/ContactCTA'
import AboutHero from '../components/about/AboutHero'

export default function HomePage() {
  return (
    <>
    <AboutHero />
      <About />
      <Spaces />
      <Services />
      <Process />
      <Cote />
      <Certifications />
      <Clients />
      <Gallery />
      <ContactCTA />
    </>
  )
}
