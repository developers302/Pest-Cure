import { Link } from 'react-router-dom'
import { industries } from '../data/content'

export default function Spaces() {
  return (
    <section className="bg-pc-mint">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="text-left">
          <p className="pc-eyebrow">
            Made For Your Environment
          </p>
          <h2 className="mt-3 text-[36px] font-extrabold leading-[120%] tracking-[-0.03em] text-[#303030] sm:text-[52px] lg:whitespace-nowrap lg:text-[64px]">
            Different Spaces. The Same Care.
          </h2>
          <p className="mt-3 max-w-2xl text-pc-muted">
            Solutions for every space — tailored to the way you live and work.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
          {industries.map((item) => (
            <Link
              key={item.name}
              to="/services"
              className="group block overflow-hidden rounded-2xl bg-pc-green-mid shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <img
                src={item.image}
                alt={item.name}
                className="aspect-[50/31] h-auto w-full object-cover object-center transition duration-500 group-hover:scale-[1.04]"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
