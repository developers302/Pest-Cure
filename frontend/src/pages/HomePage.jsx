import About from '../components/About'
import Spaces from '../components/Spaces'
import WhyChoose from '../components/WhyChoose'
import Services from '../components/Services'
import HomeProducts from '../components/HomeProducts'
import Process from '../components/Process'
import Cote from '../components/Cote'
import Certifications from '../components/Certifications'
import Clients from '../components/Clients'
import HomeTestimonials from '../components/HomeTestimonials'
import Gallery from '../components/Gallery'
import Hero from '../components/Hero'
import ScrollReveal from '../components/ScrollReveal'

export default function HomePage() {
  return (
    <>
      <Hero />
      <ScrollReveal>
        <About />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <Spaces />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <WhyChoose />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <Services />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <HomeProducts />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <Process />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <Cote />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <Certifications />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <Clients />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <HomeTestimonials />
      </ScrollReveal>
      <ScrollReveal delay={40}>
        <Gallery />
      </ScrollReveal>
    </>
  )
}
