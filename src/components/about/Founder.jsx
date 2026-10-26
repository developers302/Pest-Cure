export default function Founder() {
  return (
    <section className="bg-white pb-16 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-pc-forest-deep">
          <div className="grid items-stretch gap-0 lg:grid-cols-2">
            <div className="p-5 sm:p-6 lg:p-8">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=900&q=80"
                  alt="Founder Ranjan A. Sapraa"
                  className="aspect-[4/5] w-full object-cover lg:aspect-auto lg:min-h-[420px]"
                />
              </div>
            </div>

            <div className="flex flex-col justify-center px-6 pb-10 pt-2 text-white sm:px-10 lg:px-12 lg:py-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                Founder
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ranjan A. Sapraa
              </h2>
              <p className="mt-8 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50">
                Draft Quote
              </p>
              <blockquote className="mt-3 text-lg leading-relaxed text-white/95 sm:text-xl">
                “A pest-free space should bring peace of mind — with care for
                people and the planet.”
              </blockquote>
              <p className="mt-6 text-sm leading-relaxed text-white/55">
                [Short founder bio to be added: background, experience and the
                story behind Pestcure.]
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
