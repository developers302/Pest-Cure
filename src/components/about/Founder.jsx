
export default function Founder() {
  return (
    <section className="w-full bg-pc-forest-deep pb-12 pt-8 sm:pb-10 sm:pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          {/* Founder Image */}
          <div className="p-2 sm:p-4">
            <div className="mx-auto max-w-[300px] overflow-hidden rounded-xl sm:max-w-[360px] lg:max-w-[400px]">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=700&q=80"
                alt="Founder Ranjan A. Sapraa"
                className="aspect-[4/3] w-full object-cover object-center sm:aspect-[5/4] lg:aspect-[4/5]"
              />
            </div>
          </div>

          {/* Founder Content */}
          <div className="flex flex-col justify-center px-2 pb-4 text-white sm:px-4 lg:px-8 lg:py-10">
            <p className="pc-eyebrow-light">Founder</p>

            <h2 className="pc-heading-light">
              Ranjan A. Sapraa
            </h2>

            <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50 sm:text-[11px]">
              Draft Quote
            </p>

            <blockquote className="mt-3 text-base leading-relaxed text-white/95 sm:text-lg lg:text-xl">
              “A pest-free space should bring peace of mind — with care for
              people and the planet.”
            </blockquote>

            <p className="mt-4 text-sm leading-relaxed text-white/65">
              [Short founder bio to be added: background, experience and the
              story behind Pestcure.]
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
