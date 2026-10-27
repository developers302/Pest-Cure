import { Navigate, useParams } from 'react-router-dom'
import ServiceDetailLayout from '../components/services/ServiceDetailLayout'
import { getSubService } from '../data/serviceCatalog'

export default function SubServiceDetailPage() {
  const { slug, subSlug } = useParams()
  const result = getSubService(slug, subSlug)

  if (!result) return <Navigate to="/services" replace />

  const { category, subService } = result

  return (
    <ServiceDetailLayout
      title={subService.title}
      image={subService.image}
      sectors={subService.sectors}
      detail={subService.detail}
      notes={subService.notes}
      backTo={`/services/${category.id}`}
      backLabel={`Back to ${category.title}`}
      breadcrumbs={[
        { label: 'Services', to: '/services' },
        ...(category.group
          ? [{ label: category.group, to: `/services/${category.id}` }]
          : []),
        { label: category.title, to: `/services/${category.id}` },
        { label: subService.title },
      ]}
      highlightTags={[
        category.title,
        ...subService.sectors.slice(0, 2),
      ]}
    />
  )
}
