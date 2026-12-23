import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { whyChoose } from '../data/content'
import ScrollReveal from './ScrollReveal'

export default function WhyChoose() {
  return (
    <section id="why-choose" className="bg-pc-mint-alt">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <div className="text-center">
          <h2 className="pc-heading">Why Choose &quot;Pest Cure®&quot;</h2>
          <p className="mx-auto mt-3 max-w-xl text-pc-muted">
            Click any badge to know more
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 items-stretch gap-4 sm:grid-cols-4 sm:gap-5">
          {whyChoose.map((item, index) => (
            <ScrollReveal
              key={item.slug}
              delay={index * 50}
              direction="scale"
              className="flex h-full"
            >
              <Link
                to={`/why-choose/${item.slug}`}
                className="group flex h-full w-full flex-col items-center justify-between rounded-2xl border border-pc-green/25 bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:border-pc-green hover:shadow-md sm:p-5"
                aria-label={item.label}
              >
                <div className="flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
                  <img
                    src={item.logo}
                    alt={item.label}
                    className="max-h-full max-w-full object-contain transition group-hover:scale-105"
                  />
                </div>
                <span className="mt-3 inline-flex items-center gap-0.5 rounded-full bg-pc-mint px-3 py-1 text-[11px] font-bold text-pc-forest-text transition group-hover:bg-pc-green group-hover:text-white">
                  View
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
