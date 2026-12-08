import { Link } from 'react-router-dom'
import { industries } from '../data/content'
import ScrollReveal from './ScrollReveal'

export default function Spaces() {
  return (
    <section className="bg-pc-mint">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <div className="max-w-5xl text-left">
          <p className="pc-eyebrow">Made For Your Environment</p>
          <h2 className="mt-3 whitespace-nowrap text-[22px] font-extrabold leading-[120%] tracking-[-0.03em] text-[#303030] sm:text-[34px] lg:text-[44px]">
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
                className="group block [perspective:1000px]"
              >
                <div className="relative h-[168px] w-full rounded-2xl shadow-[0_8px_24px_rgba(60,60,60,0.12)] transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] sm:h-[180px]">
                  {/* Front */}
                  <div className="absolute inset-0 flex items-center justify-center rounded-2xl border border-black/8 bg-[#F3F1EC] px-5 py-6 text-center [backface-visibility:hidden]">
                    <div className="w-full">
                      <div className="mx-auto mb-2.5 h-1 w-8 rounded-full bg-[#0B6B3A]/50" />
                      <h3 className="text-balance text-[13px] font-extrabold uppercase leading-snug tracking-wide text-[#303030] antialiased sm:text-sm">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-[11px] font-medium text-[#5c665e]">
                        Explore Our Solutions
                      </p>
                    </div>
                  </div>

                  {/* Back — flip face with crisp HTML text */}
                  <div className="absolute inset-0 overflow-hidden rounded-2xl [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <img
                      src={item.detailImage || item.image}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-neutral-900/65" />
                    <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 py-6 text-center">
                      <div className="mb-2.5 h-1 w-8 rounded-full bg-pc-green" />
                      <h3 className="text-balance text-[13px] font-extrabold uppercase leading-snug tracking-wide text-white antialiased sm:text-sm">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-[11px] font-medium text-white/85">
                        Explore Our Solutions
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
