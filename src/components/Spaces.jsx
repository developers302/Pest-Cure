import { Link } from 'react-router-dom'
import { industries } from '../data/content'

export default function Spaces() {
  return (
    <section className="bg-pc-mint">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-pc-green">
            Made For Your Environment
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-pc-forest-text sm:text-4xl">
            Different Spaces. The Same Care.
          </h2>
          <p className="mt-3 text-pc-muted">
            Solutions for every space — tailored to the way you live and work.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {industries.map((item) => (
            <Link
              key={item.name}
              to="/services"
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              {/* Card art already includes overlay, icon & label */}
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
