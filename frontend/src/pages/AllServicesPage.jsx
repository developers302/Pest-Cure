import { Link } from 'react-router-dom'
import ScrollReveal from '../components/ScrollReveal'
import ServiceIcon from '../components/services/ServiceIcons'
import { serviceGroups } from '../data/subServices'

export default function AllServicesPage() {
  return (
    <div className="bg-[#F7F9F7]">
      <section className="bg-pc-forest-deep text-white">
        <div className="mx-auto max-w-4xl px-4 py-8 text-center sm:px-6 sm:py-10 lg:px-8">
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-pc-green">
            All Services
          </p>
          <h1 className="mt-3 text-[32px] font-extrabold leading-[120%] tracking-[-0.03em] sm:text-[44px] lg:text-[52px]">
            Every PestCure® Service In One Place
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/85">
            Browse the full catalogue — tap any service for details and enquiry.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="space-y-12">
          {serviceGroups.map((group, gIndex) => (
            <ScrollReveal key={group.id} delay={(gIndex % 4) * 40}>
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-pc-mint-soft text-pc-green">
                    <ServiceIcon name={group.icon} className="h-5 w-5" />
                  </span>
                  <h2 className="text-2xl font-extrabold text-pc-forest-text sm:text-3xl">
                    {group.title}
                  </h2>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((service) => (
                    <Link
                      key={service.id}
                      to={`/services/detail/${service.id}`}
                      className="group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:border-pc-green/40 hover:shadow-md"
                    >
                      <div className="aspect-[16/10] overflow-hidden bg-pc-mint">
                        <img
                          src={service.image}
                          alt={service.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-5">
                        {service.badge ? (
                          <p className="text-xs font-bold uppercase tracking-wide text-pc-green">
                            {service.badge}
                          </p>
                        ) : null}
                        <h3 className="mt-1 text-lg font-bold text-pc-forest-text group-hover:text-pc-green">
                          {service.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-sm text-pc-muted">
                          {service.desc}
                        </p>
                        <span className="mt-4 inline-flex text-sm font-semibold text-pc-green">
                          View Details →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  )
}
