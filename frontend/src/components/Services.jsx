import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { serviceCards } from '../data/content'
import ScrollReveal from './ScrollReveal'

export default function Services() {
  return (
    <section id="services" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <div className="min-w-0">
          <p className="pc-eyebrow">Our Services</p>
          <h2 className="pc-heading">
            Protecting Your Space & Preserving Your Peace
          </h2>
          <p className="mt-3 max-w-xl text-pc-muted">
            From everyday prevention to a specific pest problem, find the
            right care for your space
          </p>
        </div>

        <div className="mt-8 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {serviceCards.map((card, index) => (
            <ScrollReveal key={card.title} delay={index * 70} className="flex h-full">
              <article className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <Link to={card.href || '/services'} className="block aspect-[4/3] shrink-0 overflow-hidden bg-pc-mint">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <Link to={card.href || '/services'}>
                    <h3 className="text-lg font-bold capitalize text-pc-green">
                      {card.title}
                    </h3>
                  </Link>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-pc-muted">
                    {card.desc}
                  </p>
                  <Link
                    to={card.href || '/services'}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pc-green transition hover:text-pc-green-dark"
                  >
                    Enquire Now
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 rounded-full bg-pc-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-pc-green-dark"
          >
            View More
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
