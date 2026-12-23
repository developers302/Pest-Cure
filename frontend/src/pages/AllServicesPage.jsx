import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import BannerHeading, { BannerSub } from '../components/BannerHeading'
import ScrollReveal from '../components/ScrollReveal'
import ServiceIcon from '../components/services/ServiceIcons'
import { serviceGroups } from '../data/subServices'

export default function AllServicesPage() {
  const [openId, setOpenId] = useState(null)

  const toggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <div className="bg-[#F7F9F7]">
      <section className="bg-pc-forest-deep text-white">
        <div className="mx-auto max-w-4xl px-4 py-8 text-center sm:px-6 sm:py-10 lg:px-8">
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-pc-green">
            All Services
          </p>
          <BannerHeading
            text="Every Pest Cure® Service In One Place"
            align="center"
            className="mt-3"
          />
          <BannerSub align="center">
            Choose a main service, open the list of options, then tap any sub-service for full details
          </BannerSub>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {serviceGroups.map((group, gIndex) => {
            const isOpen = openId === group.id
            const cover = group.items[0]?.image

            return (
              <ScrollReveal key={group.id} delay={(gIndex % 6) * 40}>
                <article
                  className={`flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition ${
                    isOpen
                      ? 'border-pc-green/50 shadow-md'
                      : 'border-black/5 hover:border-pc-green/30 hover:shadow-md'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(group.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-pc-mint">
                      {cover ? (
                        <img
                          src={cover}
                          alt=""
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      ) : null}
                    </div>

                    <div className="flex items-start gap-3 p-5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pc-mint-soft text-pc-green-mid">
                        <ServiceIcon name={group.icon} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <h2 className="text-xl font-extrabold text-pc-forest-text">
                            {group.title}
                          </h2>
                          <span
                            className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition ${
                              isOpen
                                ? 'border-pc-green bg-pc-green text-white'
                                : 'border-pc-green-mid/25 bg-pc-mint text-pc-green-mid'
                            }`}
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-300 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-pc-muted">
                          {group.items.length} sub-service
                          {group.items.length === 1 ? '' : 's'} — tap to view
                          list
                        </p>
                      </div>
                    </div>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <ul className="space-y-1 border-t border-pc-green-mid/10 px-3 pb-4 pt-2">
                        {group.items.map((service) => (
                          <li key={service.id}>
                            <Link
                              to={`/services/detail/${service.id}`}
                              className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition hover:bg-pc-mint"
                            >
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-pc-green" />
                              <span className="min-w-0 flex-1">
                                <span className="block text-sm font-semibold text-pc-forest-text group-hover:text-pc-green-mid">
                                  {service.title}
                                </span>
                                {service.badge ? (
                                  <span className="mt-0.5 block text-[11px] font-bold uppercase tracking-wide text-pc-green">
                                    {service.badge}
                                  </span>
                                ) : null}
                              </span>
                              <span className="shrink-0 text-xs font-semibold text-pc-green opacity-0 transition group-hover:opacity-100">
                                Details →
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            )
          })}
        </div>
      </section>
    </div>
  )
}
