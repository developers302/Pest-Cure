import { clientLogos } from '../data/content'

export default function Clients() {
  return (
    <section id="clients" className="bg-pc-mint">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-pc-green">
            Our Clients
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-pc-forest-text sm:text-4xl">
            Care For The Places People Count On.
          </h2>
          <p className="mt-3 text-pc-muted">
            Serving organisations across industries, with solutions shaped
            around their needs.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-full border border-black/5 bg-white px-4 py-6 shadow-sm sm:px-10">
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-5 sm:gap-x-14">
            {clientLogos.map((name) => (
              <div
                key={name}
                className="flex h-10 min-w-[6rem] items-center justify-center px-2"
                title={name}
              >
                <span className="text-sm font-bold tracking-wide text-pc-forest-text/65">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
