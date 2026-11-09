import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getSpaceLabel, getTypesForSpace } from '../../data/services'
import { countServicesForSpace } from '../../data/subServices'
import ServiceIcon from './ServiceIcons'

export default function TypeStep({ space, onBack, onSelect }) {
  const types = getTypesForSpace(space)
  const spaceLabel = getSpaceLabel(space)
  const isResidential = space === 'residential'
  const serviceCount = countServicesForSpace(space)

  return (
    <div className="mx-auto max-w-7xl">
      <button
        type="button"
        onClick={onBack}
        className="mb-3 inline-flex items-center gap-1.5 text-sm font-semibold text-pc-green transition hover:text-pc-green-dark"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <p className="text-sm text-pc-muted">
        <span className="text-pc-green">Services</span>
        <span className="mx-1.5">›</span>
        <span className="font-medium text-pc-forest-text">{spaceLabel}</span>
      </p>

      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-[26px] font-extrabold leading-[120%] tracking-[-0.03em] capitalize text-pc-forest-text sm:text-[36px] lg:text-[44px]">
            What Type Of {spaceLabel} Space?
          </h2>
          <p className="mt-2 text-sm text-pc-muted sm:text-base">
            {serviceCount} services available for {spaceLabel}. Pick your property type.
          </p>
        </div>

        <p className="shrink-0 text-sm font-medium text-pc-muted">
          {types.length} property type{types.length === 1 ? '' : 's'}
        </p>
      </div>

      <div
        className={`mt-5 grid gap-3 sm:gap-4 sm:grid-cols-2 ${
          isResidential
            ? 'mx-auto max-w-5xl lg:grid-cols-2'
            : 'lg:grid-cols-3'
        }`}
      >
        {types.map((type) => (
          <button
            key={type.id}
            type="button"
            onClick={() => onSelect(type)}
            className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl text-left shadow-sm transition hover:shadow-lg sm:aspect-[4/3]"
          >
            <img
              src={type.image}
              alt={type.title}
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-pc-forest-deep/90 via-pc-forest-deep/35 to-transparent" />

            <div className="relative z-10 flex h-full flex-col justify-end p-4 sm:p-5">
              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-sm">
                <ServiceIcon name={type.icon} className="h-4 w-4" />
              </div>

              <div className="flex items-end justify-between gap-3">
                <h3 className="text-base font-extrabold text-white sm:text-xl">
                  {type.title}
                </h3>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition group-hover:bg-pc-green sm:h-9 sm:w-9">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
