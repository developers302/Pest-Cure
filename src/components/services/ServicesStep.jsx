import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronDown } from 'lucide-react'
import {
  getSpaceLabel,
  getTypesForSpace,
} from '../../data/services'
import { pestServices } from '../../data/serviceCatalog'
import ServiceIcon from './ServiceIcons'

function servicesForSpace(space) {
  if (!space || space === 'all') return pestServices
  if (space === 'residential') {
    return pestServices.filter((s) => s.tags.includes('Residential'))
  }
  if (space === 'commercial') {
    return pestServices.filter((s) => s.tags.includes('Commercial'))
  }
  if (space === 'industrial') {
    return pestServices.filter((s) => s.tags.includes('Industrial'))
  }
  // government — show broad commercial/industrial set
  return pestServices.filter(
    (s) => s.tags.includes('Commercial') || s.tags.includes('Industrial'),
  )
}

export default function ServicesStep({ space, spaceType, onBack }) {
  const spaceLabel = getSpaceLabel(space)
  const typeOptions = getTypesForSpace(space)
  const [selectedType, setSelectedType] = useState(spaceType?.id || '')

  useEffect(() => {
    setSelectedType(spaceType?.id || '')
  }, [spaceType])

  const filtered = useMemo(() => servicesForSpace(space), [space])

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
        <span className="text-pc-green">{spaceLabel}</span>
        {spaceType || selectedType ? (
          <>
            <span className="mx-1.5">›</span>
            <span className="font-medium text-pc-forest-text">
              {typeOptions.find((t) => t.id === selectedType)?.title ||
                spaceType?.title}
            </span>
          </>
        ) : null}
      </p>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-[36px] font-extrabold leading-[120%] tracking-[-0.03em] text-pc-forest-text sm:text-[48px] lg:text-[56px]">
            {filtered.length} services, one trusted team
          </h2>
          <p className="mt-3 text-base text-pc-muted sm:text-lg">
            Tap a service to see what it covers.
          </p>
        </div>

        {typeOptions.length ? (
          <div className="relative shrink-0">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="appearance-none rounded-full border border-black/10 bg-white py-2.5 pl-4 pr-10 text-sm font-medium text-pc-forest-text outline-none"
            >
              <option value="">Find your space type</option>
              {typeOptions.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-pc-muted" />
          </div>
        ) : null}
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service) => (
          <Link
            key={service.id}
            to={`/services/${service.id}`}
            className="group relative min-h-[300px] overflow-hidden rounded-[20px] text-white shadow-sm"
          >
            <img
              src={service.image}
              alt={service.title}
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-pc-forest-deep/95 via-pc-forest-deep/50 to-pc-green-mid/30" />

            <div className="relative z-10 flex h-full min-h-[300px] flex-col p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-sm">
                <ServiceIcon name={service.icon} className="h-5 w-5" />
              </div>

              <div className="mt-auto">
                <h3 className="text-xl font-extrabold sm:text-2xl">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  {service.desc}
                </p>
                {service.subCount ? (
                  <p className="mt-2 text-xs font-semibold text-white/75">
                    {service.subCount} sub-service
                    {service.subCount > 1 ? 's' : ''}
                  </p>
                ) : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-pc-forest-text"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="mt-5 inline-block text-sm font-semibold text-white transition group-hover:underline">
                  View details →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
