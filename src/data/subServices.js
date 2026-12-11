/**
 * Flat sub-services catalog (Figma listing).
 * Flow: Space → Type → this list → /services/detail/:id
 */

/** Encode path for public URLs. Keep &, +, , literal — Vite SPA-fallback breaks on %26/%2B/%2C. */
function asset(folder, file) {
  const enc = (segment) =>
    encodeURIComponent(segment)
      .replace(/%26/g, '&')
      .replace(/%2B/g, '+')
      .replace(/%2C/g, ',')
  const parts = folder.split('/').map(enc)
  return `/${parts.join('/')}/${enc(file)}`
}

function detail(title, extra) {
  extra = extra || {}
  return {
    intro:
      extra.intro ||
      `${title} — planned carefully for your space, with clear next steps and lasting\u00A0care.`,
    highlightTitle:
      extra.highlightTitle || 'Look Beyond Visible Pests. Target the Source.',
    highlightText:
      extra.highlightText ||
      'We inspect the property, explain findings, and treat the areas that matter for lasting\u00A0results.',
    infoTitle: extra.infoTitle || 'The Problem',
    infoBullets: extra.infoBullets || [
      'Early signs are easy to miss without a trained eye',
      'Activity often spreads from hidden harbourage',
      'Moisture, food access and gaps invite return visits',
      'A clear plan protects people, stock and structures',
    ],
    strategyTitle: extra.strategyTitle || 'Our Solution',
    strategyText:
      extra.strategyText ||
      'Inspection first, then targeted treatment, aftercare guidance and routine\u00A0follow-up.',
    visitTitle: extra.visitTitle || 'What Happens During A Visit',
    visitSteps: extra.visitSteps || [
      'Inspect the visible evidence',
      'Explain the proposed work',
      'Treat the agreed locations',
      'Review and prevent recurrence',
    ],
    prepTitle: extra.prepTitle || 'A Little Preparation Helps',
    prepTips: extra.prepTips || [
      'Keep affected areas accessible',
      'Note where you have seen activity',
      'Clear clutter around treatment zones if you can',
      'Share photos ahead of the visit when possible',
    ],
    formTitle: extra.formTitle || `Let's Discuss This Service.`,
    formMessageLabel:
      extra.formMessageLabel ||
      'What Signs of Pest Infestation Have You Observed?',
    formMessagePlaceholder:
      extra.formMessagePlaceholder ||
      'Tell us the property type, rooms affected and how long it has been going on',
    formButton: extra.formButton || 'Send enquiry',
    products: extra.products || null,
  }
}

function item(id, badge, title, desc, sectors, detailExtra, image) {
  return {
    id,
    badge,
    title,
    desc,
    sectors: sectors || ['Residential', 'Commercial', 'Industrial'],
    image:
      image ||
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=900&q=80',
    detail: detail(title, detailExtra),
  }
}

const SPECIALIST = 'SPECIALIST & OTHER SERVICES'

export const serviceGroups = [
  {
    id: 'termite',
    title: 'Termite',
    icon: 'termite',
    items: [
      item(
        'pre-construction-termite',
        SPECIALIST,
        'Pre-Construction Termite Treatment',
        'A preventive treatment applied to the soil and foundation before construction to create a protective barrier against termites and minimise future infestation risks.',
        null,
        null,
        asset('Termite Control', 'Pre-Construction Termite Treatment.png'),
      ),
      item(
        'post-construction-termite',
        SPECIALIST,
        'Post-Construction Termite Treatment',
        'A specialised treatment for existing buildings that targets termite activity through strategic drilling and chemical application to protect structural elements from damage.',
        null,
        null,
        asset('Termite Control', 'Post-Construction Termite Treatment.png'),
      ),
      item(
        'termite-during-renovation',
        SPECIALIST,
        'Termite Treatment During Renovation',
        'An effective termite protection solution carried out during renovation, targeting exposed surfaces, wooden structures and vulnerable areas before new materials are installed.',
        null,
        null,
        asset('Termite Control', 'Termite Treatment During Renovation.png'),
      ),
      item(
        'reticulation-termite',
        SPECIALIST,
        'Termite Reticulation System',
        'An integrated termite protection system featuring underground piping that allows termiticide to be distributed around the building foundation for ongoing preventive protection.',
        null,
        null,
        asset(
          'Termite Control/Reticulation Termite Treatment',
          'System.png',
        ),
      ),
    ],
  },
  {
    id: 'cockroach',
    title: 'Cockroach',
    icon: 'bug',
    items: [
      item(
        'gpc-cockroach',
        'GPC',
        'GPC Cockroach Control',
        'A targeted cockroach management treatment designed to address infestation in residential and commercial spaces through strategic application and effective pest control measures.',
        ['Residential', 'Commercial', 'Industrial', 'Offices'],
        {
          highlightTitle: 'Look Beyond Visible Pests. Target the Source.',
          products: [
            'General residual spray',
            'Cockroach gel bait',
            'Dust for voids',
            'Bait stations',
            'Sanitation advisory kit',
          ],
        },
        asset('Cockroach', 'GPC Cockroach Control.png'),
      ),
      item(
        'epc-cockroach',
        'EPC',
        'EPC Cockroach Control',
        'A specialised cockroach control solution that targets hiding and breeding areas, helping reduce pest activity and maintain cleaner, more hygienic indoor environments.',
        ['Residential', 'Commercial', 'Industrial', 'Offices'],
        {
          highlightTitle: 'Look Beyond Visible Pests. Target the Source.',
          products: [
            'Residual spray concentrate',
            'Crack & crevice gel',
            'Flushing agent',
            'Monitoring stations',
          ],
        },
        asset('Cockroach', 'EPC Cockroach Control.png'),
      ),
    ],
  },
  {
    id: 'crawling-pests',
    title: 'Crawling Pests',
    icon: 'bug',
    items: [
      item(
        'efpc-crawling-lizard',
        'EFPC',
        'EFPC Crawling Pests + Lizard Control',
        'Cockroaches, ants and other crawlers plus lizards.',
        null,
        null,
        asset('Crawling pests', 'EFPC Crawling Pests + Lizard Control.png'),
      ),
      item(
        'efpc-crawling-rat',
        'EFPC',
        'EFPC Crawling Pests + Rat Control',
        'Crawlers plus rodent control.',
        null,
        null,
        asset('Crawling pests', 'EFPC Crawling Pests + Rat Control.png'),
      ),
      item(
        'efpc-crawling-rat-lizard',
        'EFPC',
        'EFPC Crawling Pests + Rat + Lizard Control',
        'Crawlers, rats and lizards.',
        null,
        null,
        asset(
          'Crawling pests',
          'EFPC Crawling Pests + Rat + Lizard Control.png',
        ),
      ),
      item(
        'efpc-crawling-rat-lizard-mosquito',
        'EFPC',
        'EFPC Crawling Pests + Rat + Lizard + Mosquito Control',
        'The most complete EFPC package.',
        null,
        null,
        asset(
          'Crawling pests',
          'EFPC Crawling Pests + Rat + Lizard + Mosquito Control.png',
        ),
      ),
      item(
        'gpc-crawling-multi',
        'GPC',
        'GPC Crawling Pests + Rat + Lizards + Centipedes + Earthworms',
        'General package including centipedes and earthworms.',
        null,
        null,
        asset(
          'Crawling pests',
          'GPC Crawling Pests + Rat + Lizards + Centipedes + Earthworms.png',
        ),
      ),
      item(
        'gpc-lizard',
        'GPC',
        'GPC Lizard Control',
        'General lizard treatment.',
        null,
        null,
        asset('Crawling pests', 'GPC Lizard Control.png'),
      ),
      item(
        'gpc-silverfish',
        'GPC',
        'GPC Silverfish Control',
        'Protect books, paper and wardrobes.',
        ['Residential'],
        null,
        asset('Crawling pests', 'GPC Silverfish Control.png'),
      ),
    ],
  },
  {
    id: 'ants-spiders',
    title: 'Ants & Spiders',
    icon: 'ant',
    items: [
      item(
        'efpc-red-ant',
        'EFPC',
        'EFPC Red Ant Control',
        'Targets red ant colonies.',
        null,
        null,
        asset('Ants & spiders', 'EFPC Red Ant Control.png'),
      ),
      item(
        'gpc-black-ant',
        'GPC',
        'GPC Black Ant Control',
        'Targets black ant trails and nests.',
        null,
        null,
        asset('Ants & spiders', 'GPC Black Ant Control.png'),
      ),
      item(
        'cockroach-ant-spider',
        SPECIALIST,
        'Cockroaches + Ants + Spiders',
        'Single visit for all three common crawling pests.',
        null,
        null,
        asset('Ants & spiders', 'Cockroaches + Ants + Spiders.png'),
      ),
      item(
        'spider-control',
        SPECIALIST,
        'Spider Control Service',
        'Web removal plus residual treatment.',
        null,
        null,
        asset('Ants & spiders', 'Spider Control Service.png'),
      ),
    ],
  },
  {
    id: 'bedbugs-mites',
    title: 'Bed Bugs & Mites',
    icon: 'bed',
    items: [
      item(
        'gpc-bed-bug',
        'GPC',
        'GPC Bed Bug Control',
        'Chemical treatment for any property type.',
        ['Residential', 'Commercial'],
        null,
        asset('Bed bugs & mites', 'GPC Bed Bug Control.png'),
      ),
      item(
        'gpc-mite',
        'GPC',
        'GPC Mite Control',
        'Mite treatment for homes.',
        ['Residential'],
        null,
        asset('Bed bugs & mites', 'GPC Mite Control.png'),
      ),
      item(
        'steam-bed-bugs',
        SPECIALIST,
        'Steam Treatment For Bed Bugs',
        'Heat-based treatment for mattresses, seams and harbourages.',
        ['Residential', 'Commercial'],
        null,
        asset('Bed bugs & mites', 'Steam Treatment for Bed Bugs.png'),
      ),
    ],
  },
  {
    id: 'rodents',
    title: 'Rodents',
    icon: 'rat',
    items: [
      item(
        'gpc-rat-bait',
        'GPC',
        'GPC Rat Control with Bait Stations',
        'Station-based rodent programme.',
        null,
        null,
        asset('Rodents', 'GPC Rat Control with Bait Stations.png'),
      ),
    ],
  },
  {
    id: 'flies-mosquitoes-wasps',
    title: 'Flies, Mosquitoes & Wasps',
    icon: 'mosquito',
    items: [
      item(
        'efpc-sewer-fly',
        'EFPC',
        'EFPC Sewer Fly Control',
        'Sewer / drain fly treatment.',
        ['Residential'],
        null,
        asset('Flies, mosquitoes & wasps', 'EFPC Sewer Fly Control.png'),
      ),
      item(
        'efpc-mosquito',
        'EFPC',
        'EFPC Mosquito Control',
        'Breeding-site and outdoor mosquito care.',
        null,
        null,
        asset('Flies, mosquitoes & wasps', 'EFPC Mosquito Control.png'),
      ),
      item(
        'gpc-wasp',
        'GPC',
        'GPC Wasp Treatment',
        'Nest treatment for residential outdoor areas.',
        ['Residential'],
        null,
        asset('Flies, mosquitoes & wasps', 'GPC Wasp Treatment.png'),
      ),
      item(
        'fly-control',
        SPECIALIST,
        'Fly Control',
        'Fly prevention for food and shared spaces.',
        null,
        null,
        asset('Flies, mosquitoes & wasps', 'Fly Control.png'),
      ),
    ],
  },
  {
    id: 'bird-control',
    title: 'Bird Control',
    icon: 'bird',
    items: [
      item(
        'bird-spikes-repair',
        SPECIALIST,
        'Bird-Away Spikes — Repair',
        'Repair existing spike installations on ledges and edges.',
        null,
        null,
        asset('Bird control', 'Bird-Away Spikes — Repair.png'),
      ),
      item(
        'bird-framework-repair',
        SPECIALIST,
        'Bird-Away Framework System — Repair',
        'Repair of framework-based bird deterrent systems.',
        null,
        null,
        asset('Bird control', 'Bird-Away Framework System — Repair.png'),
      ),
      item(
        'bird-framework-new',
        SPECIALIST,
        'Bird-Away Framework System — New Installation',
        'New framework system install for roofs and structures.',
        null,
        null,
        asset(
          'Bird control',
          'Bird-Away Framework System — New Installation.png',
        ),
      ),
      item(
        'bird-without-framework-new',
        SPECIALIST,
        'Bird-Away System Without Framework — New Installation',
        'New install without full framework.',
        null,
        null,
        asset(
          'Bird control',
          'Bird-Away System Without Framework — New Installation.png',
        ),
      ),
      item(
        'bird-without-framework-repair',
        SPECIALIST,
        'Bird-Away System Without Framework — Repair',
        'Repair for systems installed without framework.',
        null,
        null,
        asset(
          'Bird control',
          'Bird-Away System Without Framework — Repair.png',
        ),
      ),
    ],
  },
  {
    id: 'other-services',
    title: 'Other Services',
    icon: 'shield',
    items: [
      item(
        'gpc-fungus',
        'GPC',
        'GPC Fungus Treatment',
        'Treatment for fungal growth.',
        ['Residential'],
        null,
        asset(
          'Other services',
          'Treat fungal growth on walls, ceilings and wood..png',
        ),
      ),
      item(
        'gpc-weed',
        'GPC',
        'GPC Weed Control',
        'Outdoor vegetation control.',
        ['Residential'],
        null,
        asset('Other services', 'GPC Weed Control.png'),
      ),
      item(
        'sanitization',
        SPECIALIST,
        'Sanitization Services',
        'Surface and area sanitization.',
        null,
        null,
        asset('Other services', 'Sanitization Services.png'),
      ),
      item(
        'invisible-grill',
        SPECIALIST,
        'Invisible Grills',
        'Near-invisible protective grills for windows and balconies.',
        ['Residential'],
        null,
        asset('Other services', 'Invisible Grills.png'),
      ),
    ],
  },
]

export const allSubServices = serviceGroups.flatMap((g) =>
  g.items.map((entry) => ({ ...entry, groupId: g.id, groupTitle: g.title })),
)

export function getSubServiceById(id) {
  return allSubServices.find((s) => s.id === id) || null
}

export function getRelatedSubServices(id, limit = 4) {
  const current = getSubServiceById(id)
  if (!current) return []
  return allSubServices
    .filter((s) => s.groupId === current.groupId && s.id !== id)
    .slice(0, limit)
}

export const totalSubServiceCount = allSubServices.length

/** Filter catalog items by services flow space id (residential/commercial/…). */
export function matchesServiceSpace(item, space) {
  if (!space) return true
  if (space === 'residential') return item.sectors.includes('Residential')
  if (space === 'commercial') return item.sectors.includes('Commercial')
  if (space === 'industrial') return item.sectors.includes('Industrial')
  // government — offices / public buildings (commercial + industrial tagged)
  return (
    item.sectors.includes('Commercial') ||
    item.sectors.includes('Industrial') ||
    item.sectors.includes('Offices')
  )
}

export function countServicesForSpace(space) {
  return allSubServices.filter((item) => matchesServiceSpace(item, space)).length
}
