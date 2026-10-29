
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { getSpaceLabel, getTypesForSpace } from '../../data/services'
import { pestServices } from '../../data/serviceCatalog'
import ServiceIcon from './ServiceIcons'

const serviceCount = pestServices.reduce(
  (n, s) => n + (s.subCount || 1),
  0,
)

export default function TypeStep({ space, onBack, onSelect }) {
  const types = getTypesForSpace(space)
  const spaceLabel = getSpaceLabel(space)
  const isResidential = space === 'residential'

  return (
    <div className="mx-auto max-w-7xl">
      <button
        type="button"
        onClick={onBack}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pc-green transition hover:text-pc-green-dark"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <p className="text-sm text-pc-muted">
        <span className="text-pc-green">Services</span>
        <span className="mx-1.5">›</span>
        <span className="font-medium text-pc-forest-text">
          {spaceLabel}
        </span>
      </p>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-[36px] font-extrabold leading-[120%] tracking-[-0.03em] capitalize text-pc-forest-text sm:text-[48px] lg:text-[56px]">
            What Type Of {spaceLabel} Space?
          </h2>

          <p className="mt-3 text-base text-pc-muted sm:text-lg">
            This helps us show the services that fit best.
          </p>
        </div>

        <p className="shrink-0 text-sm font-medium text-pc-muted">
          {types.length} property type{types.length === 1 ? '' : 's'}
        </p>
      </div>

      <div
        className={`mt-10 grid gap-5 sm:grid-cols-2 ${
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
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-[20px] text-left shadow-sm transition hover:shadow-lg"
          >
            <img
              src={type.image}
              alt={type.title}
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-pc-forest-deep/90 via-pc-forest-deep/35 to-transparent" />

            <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-sm">
                <ServiceIcon
                  name={type.icon}
                  className="h-5 w-5"
                />
              </div>

              <div className="flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                    {type.title}
                  </h3>

                  <p className="mt-1 text-sm text-white/80">
                    {serviceCount} services
                  </p>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition group-hover:bg-pc-green">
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