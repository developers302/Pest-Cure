import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { serviceCards, whyChoose } from '../data/content'

export default function Services() {
  return (
    <section id="services" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0 flex-1">
            <p className="pc-eyebrow">
              Our Services
            </p>
            <h2 className="mt-3 text-[36px] font-extrabold leading-[120%] tracking-[-0.03em] sm:text-[48px] lg:text-[56px]">
              <span className="block text-pc-forest-text">Small Pests.</span>
              <span className="block whitespace-nowrap text-pc-green">
                Big Peace Of Mind.
              </span>
            </h2>
            <p className="mt-3 text-pc-muted lg:whitespace-nowrap">
              From everyday prevention to a specific pest problem, find the
              right care for your space.
            </p>
          </div>

          <div className="w-full max-w-md lg:text-right">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-pc-forest-text">
              Why Choose{' '}
              <span className="font-bold text-pc-green">&quot;PESTCURE&quot;</span>
            </p>
            <div className="relative mt-4">
              <img
                src="/home/why-choose.png"
                alt="Why choose Pestcure — 25 years, ISO 9001, instant response, 24 friendly support"
                className="w-full object-contain"
              />
              {/* Mask green label text (ISO + Instant Response) → same blue as other marks */}
              <div
                className="pointer-events-none absolute bottom-0 left-[25%] right-[25%] flex h-[18%] items-end justify-between gap-1 bg-gradient-to-t from-white via-white to-transparent pb-[1%] sm:pb-[2%]"
                aria-hidden
              >
                <span className="w-1/2 text-center text-[7px] font-bold uppercase leading-tight tracking-wide text-[#1E5A9A] sm:text-[9px]">
                  9001
                  <br />
                  Certified
                </span>
                <span className="w-1/2 text-center text-[7px] font-bold uppercase leading-tight tracking-wide text-[#1E5A9A] sm:text-[9px]">
                  Instant
                  <br />
                  Response
                </span>
              </div>
              <div className="absolute inset-0 grid grid-cols-4">
                {whyChoose.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/why-choose/${item.slug}`}
                    className="transition hover:bg-pc-green/5"
                    aria-label={item.label}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {serviceCards.map((card) => (
            <article
              key={card.title}
              className="group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="aspect-[4/3] overflow-hidden bg-pc-mint">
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
