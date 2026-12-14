import { Link } from 'react-router-dom'

/** Fixed-size related/sub service cards — same width regardless of count. */
export default function RelatedServiceCards({
  title = 'More specialist services for your space',
  items = [],
}) {
  if (!items.length) return null

  return (
    <div className="mt-8">
      <h3 className="text-[28px] font-extrabold leading-[120%] tracking-[-0.03em] text-pc-forest-text sm:text-[36px]">
        {title}
      </h3>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            state={item.state}
            className="group flex min-h-[200px] flex-col justify-end overflow-hidden rounded-[20px] bg-pc-green-mid p-6 text-white shadow-sm transition hover:-translate-y-1 hover:bg-pc-forest-deep hover:shadow-md"
          >
            <div className="aspect-[16/10] overflow-hidden rounded-xl bg-black/10">
              <img
                src={item.image}
                alt=""
                className="h-full w-full object-cover opacity-90 transition duration-500 group-hover:scale-105"
              />
            </div>
            <h4 className="mt-4 text-xl font-extrabold leading-snug">
              {item.title}
            </h4>
            <span className="mt-4 inline-flex w-fit rounded-full bg-white px-4 py-2 text-xs font-bold text-[#06361D] transition group-hover:bg-pc-green group-hover:text-white">
              Select
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
