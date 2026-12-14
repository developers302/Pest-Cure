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
            <h2 className="pc-heading lg:text-[32px] xl:text-[36px]">
              Protecting Your Space. Preserving Your Peace.
            </h2>
            <p className="mt-3 max-w-xl text-pc-muted">
              From everyday prevention to a specific pest problem, find the
              right care for your space.
            </p>
          </div>

          <div className="w-full max-w-lg shrink-0 lg:max-w-[440px] lg:text-right">
            <div className="flex flex-wrap items-center justify-between gap-2 lg:justify-end">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pc-forest-text">
                Why Choose{' '}
                <span className="font-bold text-pc-green">&quot;PestCure®&quot;</span>
              </p>
              <span className="rounded-full bg-pc-mint px-2.5 py-0.5 text-[11px] font-semibold text-pc-forest-text">
                Click any badge to know more
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 items-stretch gap-3 sm:grid-cols-4">
              {whyChoose.map((item, index) => (
                <ScrollReveal
                  key={item.slug}
                  delay={index * 50}
                  direction="scale"
                  className="flex h-full"
                >
                  <Link
                    to={`/why-choose/${item.slug}`}
                    className="group flex h-full w-full flex-col items-center justify-between rounded-2xl border border-pc-green/25 bg-white p-2.5 shadow-sm transition hover:-translate-y-1 hover:border-pc-green hover:shadow-md"
                    aria-label={item.label}
                  >
                    <div className="flex h-16 w-16 items-center justify-center p-1">
                      <img
                        src={item.logo}
                        alt={item.label}
                        className="max-h-full max-w-full object-contain transition group-hover:scale-105"
                      />
                    </div>
                    <span className="mt-2 inline-flex items-center gap-0.5 rounded-full bg-pc-mint px-2.5 py-0.5 text-[10px] font-bold text-pc-forest-text transition group-hover:bg-pc-green group-hover:text-white">
                      View
                      <ArrowUpRight className="h-3 w-3" />
                    </span>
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
