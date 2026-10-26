import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronDown, Home, Store } from 'lucide-react'
import {
  commercialTypes,
  pestServices,
  residentialTypes,
} from '../../data/services'
import ServiceIcon from './ServiceIcons'

export default function ServicesStep({ space, spaceType, onBack }) {
  const [filter, setFilter] = useState(
    space === 'commercial'
      ? 'commercial'
      : space === 'residential'
        ? 'residential'
        : 'all',
  )
  const [selectedType, setSelectedType] = useState(spaceType?.id || '')

  useEffect(() => {
    if (space === 'commercial') setFilter('commercial')
    else if (space === 'residential') setFilter('residential')
  }, [space])

  useEffect(() => {
    setSelectedType(spaceType?.id || '')
  }, [spaceType])

  const typeOptions =
    filter === 'commercial'
      ? commercialTypes
      : filter === 'residential'
        ? residentialTypes
        : [...residentialTypes, ...commercialTypes]

  const filtered = useMemo(() => {
    if (filter === 'all') return pestServices
    const tag = filter === 'residential' ? 'Residential' : 'Commercial'
    return pestServices.filter((s) => s.tags.includes(tag))
  }, [filter])

  return (
    <div className="mx-auto max-w-7xl">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-pc-green transition hover:text-pc-green-dark"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'all', label: 'All services' },
            { id: 'residential', label: 'Residential', icon: Home },
            { id: 'commercial', label: 'Commercial', icon: Store },
          ].map((tab) => {
            const Icon = tab.icon
            const active = filter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setFilter(tab.id)
                  setSelectedType('')
                }}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  active
                    ? 'bg-pc-green text-white'
                    : 'border border-black/10 bg-white text-pc-forest-text hover:border-pc-green/40'
                }`}
              >
                {Icon ? <Icon className="h-4 w-4" /> : null}
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="relative">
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
      </div>

      <div className="mt-10">
        <h2 className="text-2xl font-extrabold tracking-tight text-pc-forest-text sm:text-3xl">
          {filtered.length} services, one trusted team
        </h2>
        <p className="mt-2 text-sm text-pc-muted">
          Tap a service to see what it covers.
          {spaceType || selectedType ? (
            <>
              {' '}
              Showing for{' '}
              <span className="font-semibold text-pc-forest-text">
                {typeOptions.find((t) => t.id === selectedType)?.title ||
                  spaceType?.title}
              </span>
              {filter !== 'all' ? ` · ${filter}` : ''}
            </>
          ) : null}
        </p>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service) => (
          <Link
            key={service.id}
            to={`/services/${service.id}`}
            className="group relative min-h-[300px] overflow-hidden rounded-2xl text-white shadow-sm"
          >
            {!service.solid ? (
              <>
                <img
                  src={service.image}
                  alt={service.title}
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105 group-hover:opacity-0"
                />
                <div className="absolute inset-0 bg-pc-green-mid/70 transition duration-500 group-hover:opacity-0" />
                <div className="absolute inset-0 bg-pc-forest-deep opacity-0 transition duration-500 group-hover:opacity-100" />
              </>
            ) : (
              <div className="absolute inset-0 bg-pc-green-mid transition group-hover:bg-pc-forest-deep" />
            )}

            <div className="relative z-10 flex h-full min-h-[300px] flex-col p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-sm">
                <ServiceIcon name={service.icon} className="h-5 w-5" />
              </div>

              <div className="mt-auto">
                <h3 className="text-xl font-bold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  {service.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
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
