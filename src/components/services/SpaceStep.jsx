import { ArrowRight } from 'lucide-react'
import { spaceOptions } from '../../data/services'
import ServiceIcon from './ServiceIcons'

export default function SpaceStep({ onSelect }) {
  return (
    <div className="mx-auto max-w-5xl">
      <div className="text-center">
        <h2 className="text-2xl font-extrabold tracking-tight text-pc-forest-text sm:text-3xl lg:text-4xl">
          Is it for your home or your business?
        </h2>
        <p className="mt-2 text-pc-muted">
          Choose the kind of space to get started.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {spaceOptions.map((space) => (
          <button
            key={space.id}
            type="button"
            onClick={() => onSelect(space.id)}
            className="group relative min-h-[280px] overflow-hidden rounded-3xl border border-black/8 bg-white text-left shadow-sm transition hover:border-transparent hover:shadow-xl sm:min-h-[320px]"
          >
            {/* Hover image */}
            <img
              src={space.image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-pc-forest-deep/55 opacity-0 transition duration-500 group-hover:opacity-100" />

            <div className="relative z-10 flex h-full min-h-[280px] flex-col p-6 sm:min-h-[320px] sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-pc-mint-soft text-pc-green transition group-hover:bg-white/95 group-hover:text-pc-green">
                <ServiceIcon name={space.icon} className="h-6 w-6" />
              </div>

              <div className="mt-auto">
                <div className="rounded-2xl p-0 transition group-hover:bg-pc-green-mid/90 group-hover:p-5 group-hover:backdrop-blur-sm">
                  <h3 className="text-xl font-bold text-pc-forest-text transition group-hover:text-white">
                    {space.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-pc-muted transition group-hover:text-white/90">
                    {space.desc}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pc-green transition group-hover:text-white">
                    Choose <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
