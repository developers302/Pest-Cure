import { Link } from 'react-router-dom'
import { ArrowUpRight, Award, BadgeCheck, Clock, ShieldCheck } from 'lucide-react'
import { serviceCards, whyChoose } from '../data/content'

const whyIcons = {
  award: Award,
  badge: BadgeCheck,
  shield: ShieldCheck,
  clock: Clock,
}

export default function Services() {
  return (
    <section id="services" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-pc-green">
              Our Services
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl sm:leading-tight">
              <span className="text-pc-forest-text">Small Pests.</span>
              <br />
              <span className="text-pc-green">Big Peace Of Mind.</span>
            </h2>
            <p className="mt-3 text-pc-muted">
              From everyday prevention to a specific pest problem, find the
              right care for your space.
            </p>
          </div>

          <div className="lg:text-right">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pc-forest-text">
              Why Choose{' '}
              <span className="font-bold text-pc-green">&quot;PESTCURE&quot;</span>
            </p>
            <div className="mt-5 flex flex-wrap gap-4 lg:justify-end">
              {whyChoose.map((item) => {
                const Icon = whyIcons[item.icon]
                return (
                  <Link
                    key={item.slug}
                    to={`/why-choose/${item.slug}`}
                    className="group flex w-[7.5rem] flex-col items-center text-center outline-none"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-pc-green/40 bg-pc-mint text-pc-green shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:scale-110 group-hover:border-pc-green group-hover:bg-pc-green group-hover:text-white group-hover:shadow-md">
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </div>
                    <p className="mt-2 text-[11px] font-semibold uppercase leading-tight tracking-wide text-pc-forest-text transition group-hover:text-pc-green">
                      {item.label}
                    </p>
                  </Link>
                )
              })}
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {serviceCards.map((card) => (
            <article
              key={card.title}
              className="group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-pc-green">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pc-muted">
                  {card.desc}
                </p>
                <Link
                  to="/contact"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pc-green transition hover:text-pc-green-dark"
                >
                  Enquire now
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
