/** Placeholder images — replace later with final assets. */
const ph = (seed) =>
  `https://images.unsplash.com/photo-${seed}?w=1200&q=80&auto=format&fit=crop`

export const spaceOptions = [
  {
    id: 'residential',
    title: 'Residential',
    desc: 'Homes, villas, independent houses, apartments and societies.',
    icon: 'home',
    image: ph('1600585154340-be6161a56a0c'),
  },
  {
    id: 'commercial',
    title: 'Commercial',
    desc: 'Offices, retail, hospitality, healthcare and more.',
    icon: 'store',
    image: ph('1486406146926-c627a92ad1ab'),
  },
  {
    id: 'industrial',
    title: 'Industrial',
    desc: 'Warehouses, godowns and storage units.',
    icon: 'warehouse',
    image: ph('1586528116311-ad8dd3c8310d'),
  },
  {
    id: 'government',
    title: 'Government',
    desc: 'Offices, hospitals, schools and public buildings.',
    icon: 'landmark',
    image: ph('1568605114967-8130f3a36994'),
  },
]

export const residentialTypes = [
  {
    id: 'apartment',
    title: 'Apartment / Penthouse / Flat',
    icon: 'building',
    image: ph('1545324418-cc1a3fa10c00'),
  },
  {
    id: 'villa',
    title: 'Villa / Independent House',
    icon: 'home',
    image: ph('1613490493576-7fde63acd811'),
  },
  {
    id: 'society',
    title: 'Housing Society',
    icon: 'buildings',
    image: ph('1486406146926-c627a92ad1ab'),
  },
  {
    id: 'farmhouse',
    title: 'Farmhouse / Garden',
    icon: 'trees',
    image: ph('1500382017468-9049fed747ef'),
  },
]

export const commercialTypes = [
  {
    id: 'food',
    title: 'Food & Beverage',
    icon: 'utensils',
    image: ph('1555396273-367ea4eb4db5'),
  },
  {
    id: 'hospitality',
    title: 'Hospitality',
    icon: 'hotel',
    image: ph('1566073771259-6a8506099945'),
  },
  {
    id: 'healthcare',
    title: 'Healthcare',
    icon: 'heart',
    image: ph('1519494026892-80bbd2d6fd0d'),
  },
  {
    id: 'pharma',
    title: 'Pharmaceutical',
    icon: 'pill',
    image: ph('1587854692152-cbe660dbde88'),
  },
  {
    id: 'office',
    title: 'Office / Property',
    icon: 'briefcase',
    image: ph('1497366216548-37526070297c'),
  },
  {
    id: 'retail',
    title: 'Retail',
    icon: 'shopping',
    image: ph('1441986300917-64674bd600d8'),
  },
  {
    id: 'education',
    title: 'Education',
    icon: 'graduation',
    image: ph('1523050854058-8df90110c9f1'),
  },
  {
    id: 'multifamily',
    title: 'Multifamily',
    icon: 'buildings',
    image: ph('1545324418-cc1a3fa10c00'),
  },
  {
    id: 'logistics',
    title: 'Logistics',
    icon: 'warehouse',
    image: ph('1586528116311-ad8dd3c8310d'),
  },
]

export const industrialTypes = [
  {
    id: 'warehouse',
    title: 'Warehouse',
    icon: 'warehouse',
    image: ph('1586528116311-ad8dd3c8310d'),
  },
  {
    id: 'godown',
    title: 'Godown',
    icon: 'warehouse',
    image: ph('1553413077-190dd305871c'),
  },
  {
    id: 'storage',
    title: 'Storage Units',
    icon: 'warehouse',
    image: ph('1566576912321-d58ddd7a6088'),
  },
]

export const governmentTypes = [
  {
    id: 'gov-office',
    title: 'Government Office',
    icon: 'landmark',
    image: ph('1486406146926-c627a92ad1ab'),
  },
  {
    id: 'gov-hospital',
    title: 'Hospital',
    icon: 'heart',
    image: ph('1519494026892-80bbd2d6fd0d'),
  },
  {
    id: 'gov-school',
    title: 'School / College',
    icon: 'graduation',
    image: ph('1523050854058-8df90110c9f1'),
  },
  {
    id: 'gov-public',
    title: 'Public Building',
    icon: 'landmark',
    image: ph('1568605114967-8130f3a36994'),
  },
  {
    id: 'gov-depot',
    title: 'Depot / Store',
    icon: 'warehouse',
    image: ph('1553413077-190dd305871c'),
  },
]

export function getTypesForSpace(space) {
  if (space === 'residential') return residentialTypes
  if (space === 'commercial') return commercialTypes
  if (space === 'industrial') return industrialTypes
  if (space === 'government') return governmentTypes
  return []
}

export function getSpaceLabel(space) {
  return spaceOptions.find((s) => s.id === space)?.title || 'Services'
}

/** @deprecated Use serviceCatalog.pestServices — re-exported for compatibility. */
export { pestServices } from './serviceCatalog'
