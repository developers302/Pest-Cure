import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Search } from 'lucide-react'
import { getSpaceLabel } from '../../data/services'
import { matchesServiceSpace, serviceGroups } from '../../data/subServices'
import ServiceIcon from './ServiceIcons'

export default function ServicesStep({ space, spaceType, onBack }) {
  const [query, setQuery] = useState('')
  const spaceLabel = getSpaceLabel(space)
  const typeTitle = spaceType?.title

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    return serviceGroups
      .map((group) => {
        const items = group.items.filter((item) => {
          if (!matchesServiceSpace(item, space)) return false
          if (!q) return true
          return (
            item.title.toLowerCase().includes(q) ||
            item.desc.toLowerCase().includes(q) ||
            item.badge.toLowerCase().includes(q) ||
            group.title.toLowerCase().includes(q)
          )
        })
        return { ...group, items }
      })
      .filter((g) => g.items.length > 0)
  }, [space, query])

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
        {typeTitle ? (
          <>
            <span className="mx-1.5">›</span>
            <span className="font-medium text-pc-forest-text">{typeTitle}</span>
          </>
        ) : null}
      </p>

      <h2 className="mt-3 text-[28px] font-extrabold leading-[120%] tracking-[-0.03em] capitalize text-pc-forest-text sm:text-[40px] lg:text-[48px]">
        What Signs of Pest Infestation Have You Observed?
      </h2>
      <p className="mt-2 text-sm text-pc-muted sm:text-base">
        Inspection first, then targeted treatment, aftercare guidance and
        routine follow-up.
      </p>

      <div className="pc-search-shell relative mt-4 flex items-center gap-2 rounded-full border-[1.5px] border-pc-green-mid bg-white px-4 py-3 transition focus-within:border-pc-green focus-within:shadow-[0_0_0_2px_rgba(201,168,75,0.28)] sm:mt-6">
        <Search className="h-5 w-5 shrink-0 text-pc-muted" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search services..."
          className="min-w-0 flex-1 border-0 bg-transparent text-sm text-pc-forest-text outline-none shadow-none placeholder:text-pc-muted focus:border-0 focus:shadow-none"
        />
      </div>

      <div className="mt-8 space-y-14">
        {groups.map((group) => (
          <section key={group.id}>
            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-pc-mint-soft text-pc-green">
                  <ServiceIcon name={group.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-2xl font-extrabold capitalize text-pc-forest-text sm:text-[28px]">
                  {group.title}
                </h3>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((service) => (
                <Link
                  key={service.id}
                  to={`/services/detail/${service.id}`}
                  state={{ space, spaceType, step: 3 }}
                  onClick={() => {
                    try {
                      sessionStorage.setItem(
                        'pc_services_wizard',
                        JSON.stringify({ step: 3, space, spaceType }),
                      )
                    } catch {
                      /* ignore */
                    }
                  }}
                  className="group flex h-full min-h-[220px] flex-col overflow-hidden rounded-[20px] border border-black/8 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-pc-green hover:bg-pc-green hover:shadow-lg"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-pc-mint">
                    <img
                      src={service.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <span className="w-fit rounded-full bg-pc-mint-soft px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-pc-green transition group-hover:bg-white/20 group-hover:text-white">
                      {service.badge}
                    </span>
                    <h4 className="mt-3 text-lg font-extrabold leading-snug text-pc-forest-text transition group-hover:text-white">
                      {service.title}
                    </h4>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-pc-muted transition group-hover:text-white/85">
                      {service.desc}
                    </p>
                    <span className="mt-4 inline-flex w-fit rounded-full bg-pc-green px-4 py-2 text-sm font-bold text-white transition group-hover:bg-white group-hover:text-[#06361D]">
                      Select
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}

        {!groups.length ? (
          <p className="rounded-2xl border border-dashed border-black/10 bg-white px-6 py-10 text-center text-pc-muted">
            No services match your search. Try another keyword.
          </p>
        ) : null}
      </div>
    </div>
  )
}
