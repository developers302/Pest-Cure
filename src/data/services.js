export const spaceOptions = [
  {
    id: 'residential',
    title: 'Residential',
    desc: 'Homes, apartments and housing societies.',
    icon: 'home',
    image: '/Services%20type%20images/Property%20photograph.png',
  },
  {
    id: 'commercial',
    title: 'Commercial',
    desc: 'Offices, retail and hospitality spaces.',
    icon: 'building',
    image: '/Services%20type%20images/Commercial.png',
  },
  {
    id: 'industrial',
    title: 'Industrial',
    desc: 'Factories, warehouses and plants.',
    icon: 'warehouse',
    image: '/Services%20type%20images/Industrial.png',
  },
  {
    id: 'government',
    title: 'Government',
    desc: 'Public buildings and institutions.',
    icon: 'landmark',
    image: '/pestcure-homepage-different-space--image/Government.png',
  },
]

export const spaceBanners = {
  residential: '/Services-banners/residential%20space.png',
  commercial: '/Services-banners/commercial%20space.png',
  industrial: '/Services-banners/Industrial%20space.png',
  government: '/Services-banners/Government%20space.png',
}

const residentialTypes = '/Step%202%20%C2%B7%20Residential%20property%20types'
const commercialTypes = '/Step%202%20%C2%B7%20Commercial%20property%20types'
const industrialTypes = '/Step%202%20%C2%B7%20Industrial%20property%20types'
const governmentTypes = '/Step%202%20%C2%B7%20Government%20property%20types'

export const typeOptions = {
  residential: [
    {
      id: 'flat',
      title: 'Apartment / Penthouse / Flat',
      icon: 'buildings',
      image: `${residentialTypes}/Flat.png`,
    },
    {
      id: 'garden',
      title: 'Farmhouse / Garden',
      icon: 'trees',
      image: `${residentialTypes}/Garden.png`,
    },
    {
      id: 'housing-society',
      title: 'Housing Society',
      icon: 'buildings',
      image: `${residentialTypes}/Housing%20Society.png`,
    },
    {
      id: 'independent-house',
      title: 'Villa / Independent House',
      icon: 'home',
      image: `${residentialTypes}/Independent%20House.png`,
    },
  ],
  commercial: [
    {
      id: 'education',
      title: 'Education',
      icon: 'graduation',
      image: `${commercialTypes}/Education.png`,
    },
    {
      id: 'food-beverage',
      title: 'Food & Beverage',
      icon: 'utensils',
      image: `${commercialTypes}/Food%20&%20Beverage.png`,
    },
    {
      id: 'healthcare',
      title: 'Healthcare',
      icon: 'heart',
      image: `${commercialTypes}/Healthcare.png`,
    },
    {
      id: 'hospitality',
      title: 'Hospitality',
      icon: 'hotel',
      image: `${commercialTypes}/Hospitality.png`,
    },
    {
      id: 'pharmaceutical',
      title: 'Pharmaceutical',
      icon: 'pill',
      image: `${commercialTypes}/Pharmaceutical.png`,
    },
    {
      id: 'property',
      title: 'Office / Property',
      icon: 'briefcase',
      image: `${commercialTypes}/Property.png`,
    },
    {
      id: 'retail',
      title: 'Retail',
      icon: 'shopping',
      image: `${commercialTypes}/Retail.png`,
    },
  ],
  industrial: [
    {
      id: 'godown',
      title: 'Godown',
      icon: 'warehouse',
      image: `${industrialTypes}/Godown.png`,
    },
    {
      id: 'storage-units',
      title: 'Storage Units',
      icon: 'store',
      image: `${industrialTypes}/Storage%20Units.png`,
    },
    {
      id: 'warehouse',
      title: 'Warehouse',
      icon: 'warehouse',
      image: `${industrialTypes}/Warehouse.png`,
    },
  ],
  government: [
    {
      id: 'college',
      title: 'School / College',
      icon: 'graduation',
      image: `${governmentTypes}/College.png`,
    },
    {
      id: 'government-office',
      title: 'Government Office',
      icon: 'landmark',
      image: `${governmentTypes}/Government%20Office.png`,
    },
    {
      id: 'hospital',
      title: 'Hospital',
      icon: 'heart',
      image: `${governmentTypes}/Hospital.png`,
    },
    {
      id: 'public-building',
      title: 'Public Building',
      icon: 'landmark',
      image: `${governmentTypes}/Public%20Building.png`,
    },
    {
      id: 'store',
      title: 'Depot / Store',
      icon: 'store',
      image: `${governmentTypes}/Store.png`,
    },
  ],
}

export function getSpaceLabel(spaceId) {
  return spaceOptions.find((s) => s.id === spaceId)?.title || spaceId
}

export function getTypesForSpace(spaceId) {
  return typeOptions[spaceId] || []
}
