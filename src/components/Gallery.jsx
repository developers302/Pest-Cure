import { galleryImages } from '../data/content'

function Frame({ src, alt, className = '' }) {
  return (
    <div className={`overflow-hidden rounded-2xl ${className}`}>
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </div>
  )
}

export default function Gallery() {
  return (
    <section id="gallery" className="bg-pc-cream">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-pc-green">
            Our Gallery
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-pc-forest-text sm:text-4xl">
            Professional Care, In Action.
          </h2>
          <p className="mt-3 text-pc-muted">
            A look at the work that goes into cleaner, healthier spaces.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3 lg:gap-6">
          <div className="flex flex-col gap-4">
            <Frame
              src={galleryImages[0]}
              alt="Technician treating space"
              className="aspect-[4/5] min-h-[280px]"
            />
            <div className="grid grid-cols-2 gap-4">
              <Frame
                src={galleryImages[1]}
                alt="Detail work"
                className="aspect-square"
              />
              <Frame
                src={galleryImages[2]}
                alt="Equipment detail"
                className="aspect-square"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {galleryImages.slice(3, 9).map((src, i) => (
              <Frame
                key={`${src}-${i}`}
                src={src}
                alt={`Gallery work ${i + 1}`}
                className="aspect-square"
              />
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <Frame
              src={galleryImages[8]}
              alt="Window treatment"
              className="aspect-[4/5] min-h-[280px]"
            />
            <div className="grid grid-cols-2 gap-4">
              <Frame
                src={galleryImages[9]}
                alt="Field work"
                className="aspect-square"
              />
              <Frame
                src={galleryImages[10]}
                alt="Service detail"
                className="aspect-square"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
