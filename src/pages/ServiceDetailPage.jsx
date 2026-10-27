import { Navigate, useParams } from 'react-router-dom'
import RelatedServiceCards from '../components/services/RelatedServiceCards'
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
      <RelatedServiceCards
        title="More specialist services for your space"
        items={subServices.map((item) => ({
          title: item.title,
          image: item.image,
          to: `/services/${category.id}/${item.id}`,
        }))}
      />
    </ServiceDetailLayout>
  )
}
