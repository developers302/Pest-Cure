import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, X } from 'lucide-react'
import { testimonialLetters } from '../data/testimonials'
import ScrollReveal from './ScrollReveal'

const featured = testimonialLetters.filter((t) => t.featured).slice(0, 4)

export default function HomeTestimonials() {
  const [active, setActive] = useState(null)

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="pc-eyebrow">Client Testimonials</p>
            <h2 className="pc-heading">Verified Appreciation Letters.</h2>
            <p className="mt-2 max-w-2xl text-sm text-pc-muted sm:text-base">
              Real feedback letters from schools, food brands, offices and homes we serve.
            </p>
          </div>
          <Link
            to="/reviews"
            className="inline-flex items-center gap-1.5 rounded-full bg-pc-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-pc-green-dark"
          >
            View All Testimonials
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {featured.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 60}>
              <button
                type="button"
                onClick={() => setActive(item)}
                className="group flex w-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-[#F7F9F7] text-left shadow-sm transition hover:-translate-y-1 hover:border-pc-green/50 hover:shadow-lg"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-white p-2">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="border-t border-black/5 bg-white px-4 py-3">
                  <p className="text-sm font-bold text-pc-forest-text">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-pc-green">
                    Tap to read letter
                  </p>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActive(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-3xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-black/10 px-4 py-3">
              <p className="text-sm font-bold text-pc-forest-text">
                {active.title}
              </p>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="rounded-full p-1.5 text-pc-muted transition hover:bg-black/5 hover:text-pc-forest-text"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[80vh] overflow-auto bg-[#F7F9F7] p-3">
              <img
                src={active.src}
                alt={active.title}
                className="mx-auto max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
