import { Link } from 'react-router-dom'
import BannerHeading, { BannerSub } from '../components/BannerHeading'
import { galleryImages } from '../data/content'
import ScrollReveal from '../components/ScrollReveal'

export default function GalleryPage() {
  return (
    <div className="bg-pc-cream">
      <section className="bg-pc-forest-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 text-center sm:px-6 sm:py-10 lg:px-8">
          <p className="pc-eyebrow-light">Our Gallery</p>
          <BannerHeading text="All Images" align="center" className="mt-2" />
          <BannerSub align="center">
            A closer look at Pest Cure® in action — field work, team moments and shared wins
          </BannerSub>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="pc-heading-dark text-[24px] sm:text-[32px] lg:text-[40px]">
              Full gallery
            </h2>
            <p className="mt-2 text-sm text-pc-muted sm:text-base">
              Browse every image from our home and careers galleries
            </p>
          </div>
          <Link
            to="/home#gallery"
            className="rounded-full border border-pc-green/30 px-5 py-2.5 text-sm font-semibold text-pc-green transition hover:bg-pc-green hover:text-white"
          >
            Back to home
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {galleryImages.map((src, index) => (
            <ScrollReveal key={src} delay={(index % 4) * 50}>
              <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-pc-forest/10 bg-pc-mint shadow-sm">
                <img
                  src={src}
                  alt={`Pest Cure® gallery ${index + 1}`}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  )
}
