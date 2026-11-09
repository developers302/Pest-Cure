import { galleryImages } from '../data/content'
import ScrollReveal from './ScrollReveal'

export default function Gallery() {
  return (
    <section id="gallery" className="bg-pc-cream">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <div className="text-left">
          <p className="pc-eyebrow">Our Gallery</p>
          <h2 className="pc-heading lg:whitespace-nowrap">
            Professional Care, In Action.
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-pc-muted sm:text-base">
            A look at the work that goes into cleaner, healthier spaces.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {galleryImages.map((src, index) => (
            <ScrollReveal key={src} delay={(index % 3) * 45}>
              <div
                className={`overflow-hidden rounded-2xl bg-pc-mint ${
                  index === 0 || index === 5
                    ? 'aspect-[3/4] sm:aspect-[4/5]'
                    : 'aspect-square'
                }`}
              >
                <img
                  src={src}
                  alt={`Pestcure field work ${index + 1}`}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
