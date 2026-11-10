
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { clientCategories } from '../data/clients'

const allLogos = clientCategories.flatMap((category) => category.logos)

export default function Clients() {
  return (
    <section id="clients" className="overflow-hidden bg-pc-mint">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        {/* Heading */}
        <div className="text-left">
          <p className="pc-eyebrow">Our Clients</p>

          <h2 className="pc-heading max-w-5xl text-balance">
            We Safeguard the Spaces Our Partners Count On.
          </h2>

          <p className="mt-3 max-w-2xl text-pc-muted">
            Serving organisations across industries, with solutions shaped
            around their needs.
          </p>
        </div>

        {/* Continuously scrolling client logos */}
        <div className="relative mt-10 overflow-hidden">
          <div className="clients-marquee flex w-max">
            {/* First set */}
            <div className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5">
              {allLogos.map((item, index) => (
                <div
                  key={`first-${item.src}-${index}`}
                  title={item.name}
                  className="flex h-28 w-36 shrink-0 items-center justify-center rounded-2xl border border-black/5 bg-white p-4 shadow-sm sm:h-32 sm:w-44"
                >
                  <img
                    src={item.src}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

            {/* Duplicate set for seamless looping */}
            <div
              className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5"
              aria-hidden="true"
            >
              {allLogos.map((item, index) => (
                <div
                  key={`second-${item.src}-${index}`}
                  className="flex h-28 w-36 shrink-0 items-center justify-center rounded-2xl border border-black/5 bg-white p-4 shadow-sm sm:h-32 sm:w-44"
                >
                  <img
                    src={item.src}
                    alt=""
                    className="max-h-full max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* View all clients */}
        <div className="mt-8 text-center">
          <Link
            to="/clients"
            className="inline-flex items-center gap-2 rounded-full bg-pc-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-pc-green-dark"
          >
            View All Clients
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Marquee animation */}
      <style>{`
        .clients-marquee {
          animation: clients-scroll 150s linear infinite;
          will-change: transform;
        }

        .clients-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes clients-scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .clients-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}
