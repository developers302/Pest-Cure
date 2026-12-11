import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { galleryImages } from '../data/content'
import ScrollReveal from './ScrollReveal'

export default function Gallery() {
  return (
    <section id="gallery" className="bg-pc-cream">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-8">
          <p className="pc-eyebrow">Our Gallery</p>
          <h2 className="pc-heading">
            A Closer Look at Our Commitment in Action.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-pc-muted sm:text-base">
            A look at the work that goes into cleaner, healthier spaces.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {galleryImages.map((src, index) => (
            <ScrollReveal key={src} delay={(index % 4) * 60}>
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-pc-forest/10 bg-pc-mint shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <img
                  src={src}
                  alt={`PestCure® field work ${index + 1}`}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-1.5 rounded-full bg-pc-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-pc-green-dark"
          >
            View All Images
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
