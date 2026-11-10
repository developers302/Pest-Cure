import { galleryImages } from '../data/content'
import ScrollReveal from './ScrollReveal'

export default function Gallery() {
  return (
    <section id="gallery" className="bg-pc-cream">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">

        {/* Heading */}
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="pc-eyebrow">Our Gallery</p>
            <h2 className="pc-heading max-w-5xl text-balance">
              A Closer Look at Our Commitment in Action.
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-pc-muted sm:text-base">
              A look at the work that goes into cleaner, healthier spaces.
            </p>
          </div>

          <div className="hidden shrink-0 text-sm font-semibold text-pc-forest md:block">
            {String(galleryImages.length).padStart(2, '0')} Moments of Care
          </div>
        </div>

        {/* Equal Image Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {galleryImages.map((src, index) => (
            <ScrollReveal key={src} delay={(index % 4) * 60}>
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-pc-forest/10 bg-pc-mint shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

                <img
                  src={src}
                  alt={`Pestcure field work ${index + 1}`}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Hover Accent */}
                <div className="absolute right-3 top-3 flex h-9 w-9 scale-75 items-center justify-center rounded-full bg-white/90 text-pc-forest opacity-0 shadow-lg transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-4 w-4"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </div>

              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  )
}