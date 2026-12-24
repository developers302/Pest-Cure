import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { industries } from '../data/content'
import ScrollReveal from './ScrollReveal'

function usesHoverFlip() {
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  return canHover && window.innerWidth >= 768
}

export default function Spaces() {
  const [openSlug, setOpenSlug] = useState(null)
  const [hoverFlip, setHoverFlip] = useState(false)

  useEffect(() => {
    const update = () => setHoverFlip(usesHoverFlip())
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const handleCardClick = (event, slug) => {
    if (hoverFlip) return
    if (openSlug !== slug) {
      event.preventDefault()
      setOpenSlug(slug)
    }
  }

  return (
    <section className="bg-pc-mint">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <div className="text-left">
          <p className="pc-eyebrow">Your Space • Our Expertise</p>
          <h2 className="pc-heading text-[clamp(0.95rem,2.45vw,2rem)] sm:whitespace-nowrap">
            Different Spaces - Different Pest Challenges
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-pc-muted sm:mt-5 sm:text-lg">
            Tailored solutions for every space
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3">
          {industries.map((item, index) => {
            const photo = item.detailImage || item.image
            const flipped = openSlug === item.slug
            return (
              <ScrollReveal key={item.slug} delay={(index % 3) * 50}>
                <Link
                  to={`/spaces/${item.slug}`}
                  onClick={(event) => handleCardClick(event, item.slug)}
                  aria-label={
                    hoverFlip
                      ? `${item.name}. Explore solutions`
                      : flipped
                        ? `${item.name}. Open solutions`
                        : `${item.name}. Tap to see the photo in colour`
                  }
                  className="group block [perspective:1000px]"
                >
                  <div
                    className={`relative h-[168px] w-full rounded-2xl shadow-[0_8px_24px_rgba(60,60,60,0.12)] transition-transform duration-700 [transform-style:preserve-3d] sm:h-[180px] ${
                      flipped ? '[transform:rotateY(180deg)]' : ''
                    } [@media(hover:hover)_and_(pointer:fine)]:group-hover:[transform:rotateY(180deg)]`}
                  >
                    {/* Front — soft black & white photo (gentle on eyes) */}
                    <div className="absolute inset-0 overflow-hidden rounded-2xl border border-black/10 bg-[#2a332d] [backface-visibility:hidden]">
                      <img
                        src={photo}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover object-center grayscale opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1f2722]/75 via-[#1f2722]/45 to-[#1f2722]/40" />
                      <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 py-6 text-center">
                        <div className="mb-2.5 h-1 w-8 rounded-full bg-white/75" />
                        <h3 className="text-balance text-[13px] font-extrabold uppercase leading-snug tracking-wide text-white antialiased sm:text-sm">
                          {item.name}
                        </h3>
                        <p className="mt-2 text-[11px] font-medium text-white/85 md:hidden">
                          Tap to see in colour
                        </p>
                        <p className="mt-2 hidden text-[11px] font-medium text-white/85 md:block">
                          Explore Our Solutions
                        </p>
                      </div>
                    </div>

                    {/* Back — same photo in full color */}
                    <div className="absolute inset-0 overflow-hidden rounded-2xl border border-[#0B6B3A]/40 bg-[#06361D] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <img
                        src={photo}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#06361D]/80 via-black/35 to-black/25" />
                      <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 py-6 text-center">
                        <div className="mb-2.5 h-1 w-8 rounded-full bg-pc-green" />
                        <h3 className="text-balance text-[13px] font-extrabold uppercase leading-snug tracking-wide text-white antialiased sm:text-sm">
                          {item.name}
                        </h3>
                        <p className="mt-2 inline-flex rounded-full bg-pc-green px-3 py-1 text-[11px] font-bold text-white">
                          Explore Our Solutions →
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
