import { coteItems } from '../data/content'

export default function Cote() {
  return (
    <section className="bg-pc-sage">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-4 sm:px-6 lg:px-8 lg:pb-24">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-pc-green">
            Our Code Of Excellence • COTE
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-pc-forest-text sm:text-4xl">
            Good Service Is In The Details.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {coteItems.map((item) => (
            <article
              key={item.letter}
              className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm"
            >
              <span className="text-4xl font-extrabold text-pc-green">
                {item.letter}
              </span>
              <h3 className="mt-4 text-lg font-bold text-pc-forest-text">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-pc-muted">
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
