import { Navigate, useParams } from 'react-router-dom'
import RelatedServiceCards from '../components/services/RelatedServiceCards'
import ServiceDetailLayout from '../components/services/ServiceDetailLayout'
import {
  getRelatedSubServices,
  getSubServiceById,
} from '../data/subServices'
import { getSubService as getCatalogSub } from '../data/serviceCatalog'

/**
 * Detail page for a single sub-service.
 * Supports:
 *  - /services/detail/:id  (new flat ids from subServices.js)
 *  - /services/:slug/:subSlug (legacy catalog routes)
 */
export default function SubServiceDetailPage() {
  const { id, slug, subSlug } = useParams()

  let service = id ? getSubServiceById(id) : null
  let backTo = '/services'
  let breadcrumbs = [{ label: 'Services', to: '/services' }]

  if (!service && slug && subSlug) {
    const legacy = getCatalogSub(slug, subSlug)
    if (legacy) {
      service = {
        id: legacy.subService.id,
        title: legacy.subService.title,
        badge: legacy.category.title,
        desc: legacy.subService.notes,
        sectors: legacy.subService.sectors,
        image: legacy.subService.image,
        detail: legacy.subService.detail,
        groupTitle: legacy.category.title,
      }
      backTo = `/services/${legacy.category.id}`
      breadcrumbs = [
        { label: 'Services', to: '/services' },
        { label: legacy.category.title, to: `/services/${legacy.category.id}` },
        { label: legacy.subService.title },
      ]
    }
  }

  if (!service) return <Navigate to="/services" replace />

  if (id) {
    breadcrumbs = [
      { label: 'Services', to: '/services' },
      ...(service.groupTitle
        ? [{ label: service.groupTitle }]
        : []),
      { label: service.title },
    ]
  }

  const related = id
    ? getRelatedSubServices(id).map((item) => ({
        title: item.title,
        image: item.image,
        to: `/services/detail/${item.id}`,
      }))
    : []

  return (
    <ServiceDetailLayout
      title={service.title}
      image={service.image}
      sectors={service.sectors}
      detail={service.detail}
      notes={service.desc}
      backTo={backTo}
      backLabel="Back to services"
      breadcrumbs={breadcrumbs}
      highlightTags={[
        service.badge,
        ...(service.sectors || []).slice(0, 2),
      ]}
    >
      {related.length ? (
        <RelatedServiceCards
          title="More specialist services for your space"
          items={related}
        />
      ) : null}
    </ServiceDetailLayout>
  )
}
