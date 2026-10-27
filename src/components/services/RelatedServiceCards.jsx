import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

/** Fixed-size related/sub service cards — same width regardless of count. */
export default function RelatedServiceCards({
  title = 'More specialist services for your space',
  items = [],
}) {
  if (!items.length) return null

  return (
    <div className="mt-12">
      <h3 className="text-[28px] font-extrabold leading-[120%] tracking-[-0.03em] text-pc-forest-text sm:text-[36px]">
        {title}
      </h3>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="group flex min-h-[200px] flex-col justify-end overflow-hidden rounded-[20px] bg-pc-green-mid p-6 text-white shadow-sm transition hover:-translate-y-1 hover:bg-pc-forest-deep hover:shadow-md"
          >
            <div className="aspect-[16/10] overflow-hidden rounded-xl bg-black/10">
              <img
                src={item.image}
                alt=""
                className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="mt-4 flex items-end justify-between gap-3">
              <h4 className="text-xl font-extrabold leading-snug">
                {item.title}
              </h4>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20">
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
