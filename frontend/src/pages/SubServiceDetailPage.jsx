import { Navigate, useLocation, useParams } from 'react-router-dom'
import RelatedServiceCards from '../components/services/RelatedServiceCards'
import ServiceDetailLayout from '../components/services/ServiceDetailLayout'
import {
  getRelatedSubServices,
  getSubServiceById,
} from '../data/subServices'
import { getSubService as getCatalogSub } from '../data/serviceCatalog'
import { getSpaceLabel } from '../data/services'

/**
 * Detail page for a single sub-service.
 * Supports:
 *  - /services/detail/:id  (new flat ids from subServices.js)
 *  - /services/:slug/:subSlug (legacy catalog routes)
 */
export default function SubServiceDetailPage() {
  const { id, slug, subSlug } = useParams()
  const location = useLocation()

  let service = id ? getSubServiceById(id) : null
  let breadcrumbs = [{ label: 'Services', to: '/services' }]

  // Prefer navigation state, then session wizard — so Back returns to Type/Services steps
  let wizard = location.state || null
  if (!wizard?.space) {
    try {
      wizard = JSON.parse(sessionStorage.getItem('pc_services_wizard') || 'null')
    } catch {
      wizard = null
    }
  }

  // Back → property types (Villa / Flat / …), not the main Space step
  const backTo = wizard?.space
    ? {
        pathname: '/services',
        state: {
          restore: true,
          step: 2,
          space: wizard.space,
          spaceType: null,
        },
      }
    : '/services'

  const backLabel = wizard?.space
    ? `Back to ${getSpaceLabel(wizard.space)} types`
    : 'Back to services'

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
      {
        label: 'Services',
        to: backTo,
      },
      ...(wizard?.space
        ? [
            {
              label: getSpaceLabel(wizard.space),
              to: {
                pathname: '/services',
                state: {
                  restore: true,
                  step: 2,
                  space: wizard.space,
                  spaceType: null,
                },
              },
            },
          ]
        : []),
      ...(wizard?.spaceType?.title
        ? [
            {
              label: wizard.spaceType.title,
              to: backTo,
            },
          ]
        : service.groupTitle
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
        state: wizard?.space
          ? { space: wizard.space, spaceType: wizard.spaceType, step: 3 }
          : undefined,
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
      backLabel={backLabel}
      breadcrumbs={breadcrumbs}
      wizard={wizard}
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
