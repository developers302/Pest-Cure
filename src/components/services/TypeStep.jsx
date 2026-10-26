import { ArrowLeft } from 'lucide-react'
import { commercialTypes, residentialTypes } from '../../data/services'
import ServiceIcon from './ServiceIcons'

export default function TypeStep({ space, onBack, onSelect }) {
  const isResidential = space === 'residential'
  const types = isResidential ? residentialTypes : commercialTypes

  return (
    <div className="mx-auto max-w-6xl">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-pc-green transition hover:text-pc-green-dark"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="text-center">
        <h2 className="text-2xl font-extrabold tracking-tight text-pc-forest-text sm:text-3xl">
          What type of {isResidential ? 'residential' : 'commercial'} space?
        </h2>
        <p className="mt-2 text-pc-muted">
          This helps us show the services that fit best.
        </p>
      </div>

      <div
        className={`mt-10 grid gap-4 ${
          isResidential
            ? 'sm:grid-cols-2'
            : 'sm:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {types.map((type) => (
          <button
            key={type.id}
            type="button"
            onClick={() => onSelect(type)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl text-left shadow-sm"
          >
            <img
              src={type.image}
              alt={type.title}
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-pc-forest-deep/55 transition group-hover:bg-pc-forest-deep/70" />

            <div className="relative z-10 flex h-full flex-col justify-between p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/95 text-pc-green">
                <ServiceIcon name={type.icon} className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{type.title}</h3>
                <p className="mt-1 text-sm text-white/80">
                  {type.services} services
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
