import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import ServiceDetailLayout from '../components/services/ServiceDetailLayout'
import { getCategory } from '../data/serviceCatalog'

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const category = getCategory(slug)

  if (!category) return <Navigate to="/services" replace />

  const { detail, subServices } = category

  return (
    <ServiceDetailLayout
      title={category.title}
      image={category.image}
      sectors={category.sectors}
      detail={detail}
      backTo="/services"
      backLabel="Back"
      breadcrumbs={[
        { label: 'Services', to: '/services' },
        ...(category.group
          ? [{ label: category.group, to: '/services' }]
          : []),
        { label: category.title },
      ]}
      highlightTags={[
        category.group || 'Pest Care',
        ...category.sectors.slice(0, 2),
      ]}
    >
      {subServices?.length ? (
        <div className="mt-12">
          <p className="pc-eyebrow">Sub services</p>
          <h3 className="mt-2 text-[28px] font-extrabold leading-[120%] tracking-[-0.03em] text-pc-forest-text sm:text-[36px] lg:text-[40px]">
            Choose the right {category.title.toLowerCase()} option
          </h3>
          <p className="mt-2 max-w-2xl text-pc-muted">
            Tap a card to see details for that specific service.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {subServices.map((item) => (
              <Link
                key={item.id}
                to={`/services/${category.id}/${item.id}`}
                className="group overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden bg-pc-mint">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h4 className="text-lg font-bold text-pc-forest-text group-hover:text-pc-green">
                    {item.title}
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.sectors.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-pc-mint-soft px-2.5 py-1 text-[11px] font-semibold text-pc-forest-text"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="mt-3 line-clamp-2 text-sm text-pc-muted">
                    {item.notes}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pc-green">
                    View details
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </ServiceDetailLayout>
  )
}
