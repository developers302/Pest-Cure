import Hero from '../components/Hero'
import About from '../components/About'
import Spaces from '../components/Spaces'
import Services from '../components/Services'
import Process from '../components/Process'
import Cote from '../components/Cote'
import Certifications from '../components/Certifications'
import Clients from '../components/Clients'
import Gallery from '../components/Gallery'
import ContactCTA from '../components/ContactCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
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
