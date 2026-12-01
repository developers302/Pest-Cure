import { Link } from 'react-router-dom'
import { industries } from '../data/content'
import ScrollReveal from './ScrollReveal'

export default function Spaces() {
  return (
    <section className="bg-pc-mint">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <div className="max-w-5xl text-left">
          <p className="pc-eyebrow">Made For Your Environment</p>
          <h2 className="mt-3 text-balance text-[28px] font-extrabold leading-[120%] tracking-[-0.03em] text-[#303030] sm:text-[40px] lg:text-[48px]">
            Different Spaces. Different Pest Challenges. Tailored Solutions.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-pc-muted sm:mt-6 sm:text-lg">
            Solutions for every space — Tailored to the way you live and work.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
          {industries.map((item, index) => (
            <ScrollReveal key={item.slug} delay={(index % 3) * 50}>
              <Link
                to={`/spaces/${item.slug}`}
                className="group relative flex min-h-[168px] overflow-hidden rounded-2xl border border-black/8 bg-[#F3F1EC] shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-transparent hover:shadow-lg sm:min-h-[180px]"
              >
                {/* Hover photo — faded under overlay so baked image text doesn't fight UI */}
                <img
                  src={item.detailImage || item.image}
                  alt=""
                  className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover object-center opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100"
                />
                <div className="pointer-events-none absolute inset-0 bg-pc-forest-deep/0 transition duration-300 group-hover:bg-pc-forest-deep/70" />

                <div className="relative z-10 flex w-full flex-col items-center justify-center px-5 py-6 text-center">
                  <div className="mb-2.5 h-1 w-8 rounded-full bg-[#0B6B3A]/50 transition group-hover:bg-pc-green" />
                  <h3 className="text-balance text-[13px] font-extrabold uppercase leading-snug tracking-wide text-[#303030] antialiased sm:text-sm group-hover:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-[11px] font-medium text-[#5c665e] transition group-hover:text-white/85">
                    Explore Our Solutions
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
