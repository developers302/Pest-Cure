import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { serviceCards, whyChoose } from '../data/content'
import ScrollReveal from './ScrollReveal'

export default function Services() {
  return (
    <section id="services" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <p className="pc-eyebrow">Our Services</p>
            <h2 className="mt-3 max-w-4xl text-balance text-[28px] font-extrabold leading-[120%] tracking-[-0.03em] sm:text-[40px] lg:text-[48px]">
              <span className="block text-pc-forest-text">Protecting Your Space.</span>
              <span className="block text-pc-green">
                Preserving Your Peace.
              </span>
            </h2>
            <p className="mt-3 max-w-xl text-pc-muted">
              From everyday prevention to a specific pest problem, find the
              right care for your space.
            </p>
          </div>

          <div className="w-full max-w-md lg:text-right">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pc-forest-text">
              Why Choose{' '}
              <span className="font-bold text-pc-green">&quot;PESTCURE&quot;</span>
            </p>
            <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
              {whyChoose.map((item, index) => (
                <ScrollReveal key={item.slug} delay={index * 50} direction="scale">
                  <Link
                    to={`/why-choose/${item.slug}`}
                    className="group flex aspect-square items-center justify-center rounded-xl border border-black/5 bg-white p-1.5 shadow-sm transition hover:-translate-y-0.5 hover:border-pc-green/40 hover:shadow-md sm:p-2"
                    aria-label={item.label}
                  >
                    <img
                      src={item.logo}
                      alt={item.label}
                      className="h-full w-full object-contain transition group-hover:scale-105"
                    />
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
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
