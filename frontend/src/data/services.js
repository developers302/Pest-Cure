export const spaceOptions = [
  {
    id: 'residential',
    title: 'Residential',
    desc: 'Homes, apartments and housing societies.',
    icon: 'home',
    image: '/services-type-images/property-photograph.png',
  },
  {
    id: 'commercial',
    title: 'Commercial',
    desc: 'Offices, retail and hospitality spaces.',
    icon: 'building',
    image: '/services-type-images/commercial.png',
  },
  {
    id: 'industrial',
    title: 'Industrial',
    desc: 'Factories, warehouses and plants.',
    icon: 'warehouse',
    image: '/services-type-images/industrial.png',
  },
  {
    id: 'government',
    title: 'Government',
    desc: 'Public buildings and institutions.',
    icon: 'landmark',
    image: '/services-type-images/government.png',
  },
]

export const spaceBanners = {
  residential: '/services-banners/residential-space.png',
  commercial: '/services-banners/commercial-space.png',
  industrial: '/services-banners/industrial-space.png',
  government: '/services-banners/government-space.png',
}

export const typeOptions = {
  residential: [
    {
      id: 'flat',
      title: 'Apartment / Penthouse / Flat',
      icon: 'buildings',
      image: '/step-2-residential/flat.png',
    },
    {
      id: 'garden',
      title: 'Farmhouse / Garden',
      icon: 'trees',
      image: '/step-2-residential/garden.png',
    },
    {
      id: 'housing-society',
      title: 'Housing Society',
      icon: 'buildings',
      image: '/step-2-residential/housing-society.png',
    },
    {
      id: 'independent-house',
      title: 'Villa / Independent House',
      icon: 'home',
      image: '/step-2-residential/independent-house.png',
    },
  ],
  commercial: [
    {
      id: 'education',
      title: 'Education',
      icon: 'graduation',
      image: '/step-2-commercial/education.png',
    },
    {
      id: 'food-beverage',
      title: 'Food & Beverage',
      icon: 'utensils',
      image: '/step-2-commercial/food-beverage.png',
    },
    {
      id: 'healthcare',
      title: 'Healthcare',
      icon: 'heart',
      image: '/step-2-commercial/healthcare.png',
    },
    {
      id: 'hospitality',
      title: 'Hospitality',
      icon: 'hotel',
      image: '/step-2-commercial/hospitality.png',
    },
    {
      id: 'pharmaceutical',
      title: 'Pharmaceutical',
      icon: 'pill',
      image: '/step-2-commercial/pharmaceutical.png',
    },
    {
      id: 'property',
      title: 'Office / Property',
      icon: 'briefcase',
      image: '/step-2-commercial/property.png',
    },
    {
      id: 'retail',
      title: 'Retail',
      icon: 'shopping',
      image: '/step-2-commercial/retail.png',
    },
  ],
  industrial: [
    {
      id: 'godown',
      title: 'Godown',
      icon: 'warehouse',
      image: '/step-2-industrial/godown.png',
    },
    {
      id: 'storage-units',
      title: 'Storage Units',
      icon: 'store',
      image: '/step-2-industrial/storage-units.png',
    },
    {
      id: 'warehouse',
      title: 'Warehouse',
      icon: 'warehouse',
      image: '/step-2-industrial/warehouse.png',
    },
  ],
  government: [
    {
      id: 'college',
      title: 'School / College',
      icon: 'graduation',
      image: '/step-2-government/college.png',
    },
    {
      id: 'government-office',
      title: 'Government Office',
      icon: 'landmark',
      image: '/step-2-government/government-office.png',
    },
    {
      id: 'hospital',
      title: 'Hospital',
      icon: 'heart',
      image: '/step-2-government/hospital.png',
    },
    {
      id: 'public-building',
      title: 'Public Building',
      icon: 'landmark',
      image: '/step-2-government/public-building.png',
    },
    {
      id: 'store',
      title: 'Depot / Store',
      icon: 'store',
      image: '/step-2-government/store.png',
    },
  ],
}

export function getSpaceLabel(spaceId) {
  return spaceOptions.find((s) => s.id === spaceId)?.title || spaceId
}

export function getTypesForSpace(spaceId) {
  return typeOptions[spaceId] || []
}
