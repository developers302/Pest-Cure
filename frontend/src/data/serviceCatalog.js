/** Master service catalog — category → sub-services (from Master Service List). */

const img = {
  termite:
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
  cockroach:
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80',
  combined:
    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80',
  ant: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80',
  spider:
    'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80',
  bedbug:
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80',
  lizard:
    'https://images.unsplash.com/photo-1504450874802-0ba2bcd9b5ae?w=1200&q=80',
  fly: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1200&q=80',
  mosquito:
    'https://images.unsplash.com/photo-1527090425802-80e7f72e4a7d?w=1200&q=80',
  steam:
    'https://images.unsplash.com/photo-1581578022573-37c6c4c4d1a0?w=1200&q=80',
  weed: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80',
  rat: 'https://images.unsplash.com/photo-1584556812952-905ffd0b261f?w=1200&q=80',
  wasp: 'https://images.unsplash.com/photo-1563281577-a7be47e20db9?w=1200&q=80',
  bird: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=1200&q=80',
  sanitization:
    'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=1200&q=80',
  grill:
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80',
}

function makeDetail(title, opts = {}) {
  const short = title.replace(/^(EFPC|GPC|EPC)\s+/i, '')
  return {
    intro:
      opts.intro ||
      `${title} — planned carefully for your space, with clear next steps and lasting care.`,
    highlightTitle:
      opts.highlightTitle || 'Look Beyond Visible Pests. Target the Source.',
    highlightText:
      opts.highlightText ||
      `We inspect how ${short.toLowerCase()} shows up in your property, then build a site-led plan that fits residential, commercial or industrial use.`,
    infoTitle: opts.infoTitle || 'Quiet activity. Visible impact.',
    infoBullets: opts.infoBullets || [
      'Early signs are easy to miss without a trained eye',
      'Activity often spreads from hidden harbourage',
      'Moisture, food access and gaps invite return visits',
      'A clear plan protects people, stock and structures',
    ],
    strategyTitle:
      opts.strategyTitle || 'Treat the affected areas with a site-led plan.',
    strategyText:
      opts.strategyText ||
      'Inspection first, then targeted treatment, aftercare guidance and routine follow-up.',
    visitTitle: opts.visitTitle || 'What happens during a visit.',
    visitSteps: opts.visitSteps || [
      'Inspect the visible evidence',
      'Explain the proposed work',
      'Treat the agreed locations',
      'Review and prevent recurrence',
    ],
    prepTitle: opts.prepTitle || 'A little preparation helps.',
    prepTips: opts.prepTips || [
      'Keep affected areas accessible',
      'Note where you have seen activity',
      'Clear clutter around treatment zones if you can',
      'Share photos ahead of the visit when possible',
    ],
    formTitle: opts.formTitle || `Let's discuss ${short.toLowerCase()}.`,
    formMessageLabel:
      opts.formMessageLabel ||
      'What Signs of Pest Infestation Have You Observed?',
    formMessagePlaceholder:
      opts.formMessagePlaceholder ||
      'Tell us the property type, rooms affected and how long it has been going on',
    formButton: opts.formButton || 'Send enquiry',
    products: opts.products || null,
  }
}

function sub(id, title, sectors, notes, image, detailOverride = {}) {
  return {
    id,
    title,
    sectors,
    notes:
      notes ||
      'Suitable across listed property types — we confirm fit during inspection.',
    image: image || img.combined,
    detail: makeDetail(title, detailOverride),
  }
}

export const serviceCategories = [
  {
    id: 'termite-control',
    title: 'Termite Control',
    group: 'Wood & building care',
    desc: 'Targeted treatment for wood and termite-prone areas in homes and sites.',
    icon: 'termite',
    sectors: ['Residential', 'Commercial', 'Industrial'],
    image: img.termite,
    detail: makeDetail('Termite Control', {
      intro:
        'Protect timber and structures with a clear, site-led termite plan — from inspection to lasting prevention.',
      highlightTitle: 'Look beneath the surface. Plan for the source.',
      highlightText:
        'Termites work quietly. We check risk points, explain findings and treat the areas that matter for your property type.',
      infoTitle: 'Quiet activity. Visible damage.',
      infoBullets: [
        'Mud tubes along walls and foundations',
        'Hollow-sounding or damaged wood',
        'Discarded wings near windows and doors',
        'Risk during construction, renovation and post-build stages',
      ],
      strategyTitle: 'Treat the affected areas with a site-led plan.',
      strategyText:
        'Whether pre-construction, post-construction, renovation or reticulation — we match the method to the stage of your building.',
      formTitle: "Let's discuss termite signs.",
    }),
    subServices: [
      sub(
        'pre-construction',
        'Pre-Construction Termite Treatment',
        ['Residential', 'Commercial', 'Industrial'],
        'A preventive treatment applied to the soil and foundation before construction to create a protective barrier against termites and minimise future infestation risks.',
        img.termite,
      ),
      sub(
        'post-construction',
        'Post-Construction Termite Treatment',
        ['Residential', 'Commercial', 'Industrial'],
        'A specialised treatment for existing buildings that targets termite activity through strategic drilling and chemical application to protect structural elements from damage.',
        img.termite,
      ),
      sub(
        'during-renovation',
        'Termite Treatment During Renovation',
        ['Residential', 'Commercial', 'Industrial'],
        'An effective termite protection solution carried out during renovation, targeting exposed surfaces, wooden structures and vulnerable areas before new materials are installed.',
        img.termite,
      ),
      sub(
        'reticulation-system',
        'Termite Reticulation System',
        ['Residential', 'Commercial', 'Industrial'],
        'An integrated termite protection system featuring underground piping that allows termiticide to be distributed around the building foundation for ongoing preventive protection.',
        img.termite,
      ),
    ],
  },
  {
    id: 'cockroach-control',
    title: 'Cockroach Gel Treatment',
    group: 'Cockroach control',
    desc: 'Focused gel placements for cockroaches — plus EPC and GPC options for heavier activity.',
    icon: 'bug',
    sectors: ['Residential', 'Commercial', 'Industrial', 'Offices'],
    image: img.cockroach,
    detail: makeDetail('Cockroach Gel Treatment', {
      intro:
        'Precise gel baiting for kitchens and wet areas — small placements that target where cockroaches hide.',
      highlightTitle: 'Look Beyond Visible Pests. Target the Source.',
      highlightText:
        'Gel is applied in cracks, corners and harbourage points — so treatment reaches the colony, not only the cockroaches you see.',
      infoTitle: 'Hidden pests. Familiar places.',
      infoBullets: [
        'Kitchens, under sinks and behind appliances',
        'Warm, moist corners and cabinet voids',
        'Night-time activity you may only glimpse',
        'Trails that return if the colony is left untreated',
      ],
      strategyTitle: 'Treat the hiding places, not just the sightings.',
      strategyText:
        'Inspection first, then targeted treatment, aftercare guidance and routine follow-up.',
      visitTitle: 'What happens during a visit',
      visitSteps: [
        'Inspect kitchens and wet-area harbourage',
        'Place gel in agreed treatment points',
        'Guide you on cleaning and follow-up timing',
        'Review results and plan next steps if needed',
      ],
      formTitle: "Let's discuss cockroach signs.",
      formMessageLabel:
        'What Signs of Pest Infestation Have You Observed?',
      formMessagePlaceholder:
        'e.g. kitchen, bathroom, how often, day or night sightings',
      formButton: 'Send enquiry',
    }),
    subServices: [
      sub(
        'epc-cockroach',
        'EPC Cockroach Control',
        ['Residential', 'Commercial', 'Industrial', 'Offices'],
        'A specialised cockroach control solution that targets hiding and breeding areas, helping reduce pest activity and maintain cleaner, more hygienic indoor environments.',
        img.cockroach,
        {
          intro:
            'A specialised cockroach control solution that targets hiding and breeding areas, helping reduce pest activity and maintain cleaner, more hygienic indoor environments.',
          highlightTitle: 'Look Beyond Visible Pests. Target the Source.',
          highlightText:
            'When gel alone is not enough, EPC uses a stronger residual plan suited to kitchens, shared spaces and persistent colonies.',
          infoTitle: 'The problem',
          infoBullets: [
            'Heavy or returning cockroach activity',
            'Large kitchens and multi-room spread',
            'Commercial or office wet areas under pressure',
            'Sightings that continue after basic treatment',
          ],
          strategyTitle: 'Our solution',
          strategyText:
            'Inspection first, then targeted treatment, aftercare guidance and routine follow-up.',
          visitTitle: 'What happens during a visit',
          visitSteps: [
            'Survey the property and risk zones',
            'Explain the EPC treatment plan',
            'Apply residual spray in agreed areas',
            'Check access points and share aftercare',
          ],
          products: [
            'Residual spray concentrate',
            'Crack & crevice gel',
            'Flushing agent',
            'Monitoring stations',
          ],
          formTitle: "Let's discuss EPC cockroach care.",
          formButton: 'Send EPC enquiry',
        },
      ),
      sub(
        'gpc-cockroach',
        'GPC Cockroach Control',
        ['Residential', 'Commercial', 'Industrial', 'Offices'],
        'A targeted cockroach management treatment designed to address infestation in residential and commercial spaces through strategic application and effective pest control measures.',
        img.cockroach,
        {
          intro:
            'A targeted cockroach management treatment designed to address infestation in residential and commercial spaces through strategic application and effective pest control measures.',
          highlightTitle: 'Look Beyond Visible Pests. Target the Source.',
          highlightText:
            'GPC suits regular maintenance and moderate activity — clear treatment, sensible products and simple aftercare.',
          infoTitle: 'The problem',
          infoBullets: [
            'Occasional kitchen or bathroom sightings',
            'Routine upkeep for homes and offices',
            'Moderate activity after hygiene gaps',
            'Prevention before a small issue grows',
          ],
          strategyTitle: 'Our solution',
          strategyText:
            'Inspection first, then targeted treatment, aftercare guidance and routine follow-up.',
          visitTitle: 'What happens during a visit',
          visitSteps: [
            'Inspect common cockroach harbourage',
            'Apply general pest treatment as agreed',
            'Place gel where it supports the plan',
            'Share cleaning and monitoring tips',
          ],
          products: [
            'General residual spray',
            'Cockroach gel bait',
            'Dust for voids',
            'Bait stations',
            'Sanitation advisory kit',
          ],
          formTitle: "Let's discuss GPC cockroach care.",
          formButton: 'Send GPC enquiry',
        },
      ),
    ],
  },
  {
    id: 'combined-pest-control',
    title: 'Combined Pest Control',
    group: 'Multi-pest packages',
    desc: 'Bundled plans for crawling pests, rats, lizards and mosquitoes together.',
    icon: 'shield',
    sectors: ['Residential', 'Commercial', 'Industrial'],
    image: img.combined,
    detail: makeDetail('Combined Pest Control', {
      intro:
        'One plan covering multiple pests — useful when several issues show up in the same space.',
      formTitle: "Let's plan a combined treatment.",
    }),
    subServices: [
      sub(
        'efpc-crawling-lizard',
        'EFPC Crawling Pests + Lizard Control',
        ['Residential', 'Commercial', 'Industrial'],
        undefined,
        img.lizard,
      ),
      sub(
        'efpc-crawling-rat-lizard-mosquito',
        'EFPC Crawling Pests + Rat + Lizard + Mosquito Control',
        ['Residential', 'Commercial', 'Industrial'],
        undefined,
        img.combined,
      ),
      sub(
        'efpc-crawling-rat',
        'EFPC Crawling Pests + Rat Control',
        ['Residential', 'Commercial', 'Industrial'],
        undefined,
        img.rat,
      ),
      sub(
        'efpc-crawling-rat-lizard',
        'EFPC Crawling Pests + Rat + Lizard Control',
        ['Residential', 'Commercial', 'Industrial'],
        undefined,
        img.combined,
      ),
      sub(
        'gpc-crawling-multi',
        'GPC Crawling Pests + Rat + Lizards + Centipedes + Earthworms',
        ['Residential', 'Commercial', 'Industrial'],
        undefined,
        img.combined,
      ),
    ],
  },
  {
    id: 'single-pest-control',
    title: 'Single-Pest Control',
    group: 'Targeted pest care',
    desc: 'Focused treatments for one pest type — ants, spiders, bed bugs, flies and more.',
    icon: 'bug',
    sectors: ['Residential', 'Commercial', 'Industrial'],
    image: img.ant,
    detail: makeDetail('Single-Pest Control', {
      intro:
        'Choose a focused treatment when you know the pest — precise care without unnecessary extras.',
      formTitle: "Let's discuss your pest issue.",
    }),
    subServices: [
      sub('efpc-red-ant', 'EFPC Red Ant Control', ['Residential', 'Commercial', 'Industrial'], undefined, img.ant),
      sub('cockroach-ant-spider', 'Cockroaches + Ants + Spiders', ['Residential', 'Commercial', 'Industrial'], undefined, img.combined),
      sub('spider-control', 'Spider Control Service', ['Residential', 'Commercial', 'Industrial'], undefined, img.spider),
      sub('gpc-bed-bug', 'GPC Bed Bug Control', ['Residential', 'Commercial'], undefined, img.bedbug),
      sub('gpc-lizard', 'GPC Lizard Control', ['Residential', 'Commercial', 'Industrial'], undefined, img.lizard),
      sub('gpc-mite', 'GPC Mite Control', ['Residential'], 'Mostly residential interiors and soft furnishings.', img.bedbug),
      sub('efpc-silverfish', 'EFPC Silverfish Control', ['Residential'], 'Often homes with books, wardrobes and damp corners.', img.combined),
      sub('gpc-black-ant', 'GPC Black Ant Control', ['Residential', 'Commercial', 'Industrial'], undefined, img.ant),
      sub('fly-control', 'Fly Control', ['Residential', 'Commercial', 'Industrial'], undefined, img.fly),
      sub('efpc-mosquito', 'EFPC Mosquito Control', ['Residential', 'Commercial', 'Industrial'], undefined, img.mosquito),
    ],
  },
  {
    id: 'specialist-treatment',
    title: 'Specialist Treatment',
    group: 'Specialist care',
    desc: 'Steam, fungus and sewer-fly specialist treatments for tougher indoor issues.',
    icon: 'flame',
    sectors: ['Residential', 'Commercial'],
    image: img.steam,
    detail: makeDetail('Specialist Treatment', {
      intro:
        'Specialist methods for bed bugs, fungus and sewer flies — chosen when standard treatment is not enough.',
      formTitle: "Let's discuss a specialist visit.",
    }),
    subServices: [
      sub('steam-bed-bugs', 'Steam Treatment for Bed Bugs', ['Commercial', 'Residential'], 'Useful for mattresses, seams and sensitive spaces.', img.steam),
      sub('gpc-fungus', 'GPC Fungus Treatment', ['Residential'], 'Indoor fungus concerns in damp residential spaces.', img.steam),
      sub('efpc-sewer-fly', 'EFPC Sewer Fly Control', ['Residential'], 'Drains and wet areas where sewer flies breed.', img.fly),
    ],
  },
  {
    id: 'outdoor-vegetation-control',
    title: 'Outdoor / Vegetation Control',
    group: 'Outdoor care',
    desc: 'Weed control for gardens, edges and outdoor residential spaces.',
    icon: 'shield',
    sectors: ['Residential'],
    image: img.weed,
    detail: makeDetail('Outdoor / Vegetation Control', {
      intro: 'Outdoor weed management for residential plots, edges and open areas.',
      formTitle: "Let's discuss outdoor weed care.",
    }),
    subServices: [
      sub('gpc-weed', 'GPC Weed Control', ['Residential'], 'Residential gardens, edges and open plots.', img.weed),
    ],
  },
  {
    id: 'rodent-control',
    title: 'Rodent Control',
    group: 'Rodent care',
    desc: 'Rat control with bait stations for homes, workplaces and industrial sites.',
    icon: 'rat',
    sectors: ['Residential', 'Commercial', 'Industrial'],
    image: img.rat,
    detail: makeDetail('Rodent Control', {
      intro:
        'Rodent control with bait stations and entry-point awareness for lasting protection.',
      formTitle: "Let's discuss rodent signs.",
    }),
    subServices: [
      sub(
        'gpc-rat-bait',
        'GPC Rat Control with Bait Stations',
        ['Residential', 'Commercial', 'Industrial'],
        'Homes, warehouses, godowns and commercial premises.',
        img.rat,
      ),
    ],
  },
  {
    id: 'stinging-insect-control',
    title: 'Stinging-Insect Control',
    group: 'Stinging insects',
    desc: 'Wasp treatment for nests and outdoor risk zones around the home.',
    icon: 'bug',
    sectors: ['Residential'],
    image: img.wasp,
    detail: makeDetail('Stinging-Insect Control', {
      intro: 'Careful wasp nest treatment for residential outdoor and wall areas.',
      formTitle: "Let's discuss wasp activity.",
    }),
    subServices: [
      sub('gpc-wasp', 'GPC Wasp Treatment', ['Residential'], 'Residential eaves, walls and garden structures.', img.wasp),
    ],
  },
  {
    id: 'bird-deterrent',
    title: 'Bird Deterrent / Repair / Installation',
    group: 'Bird management',
    desc: 'Bird-Away spikes and framework systems — new install or repair.',
    icon: 'bird',
    sectors: ['Residential', 'Commercial', 'Industrial'],
    image: img.bird,
    detail: makeDetail('Bird Deterrent', {
      intro:
        'Humane bird deterrents for ledges, roofs and outdoor structures — install or repair.',
      formTitle: "Let's discuss bird issues.",
    }),
    subServices: [
      sub('bird-spikes-repair', 'Bird-Away Spikes — Repair', ['Residential', 'Commercial', 'Industrial'], undefined, img.bird),
      sub(
        'bird-framework',
        'Bird-Away Framework System (Repair & New Installation)',
        ['Residential', 'Commercial', 'Industrial'],
        undefined,
        img.bird,
      ),
      sub(
        'bird-without-framework',
        'Bird-Away System Without Framework (Repair & New Installation)',
        ['Residential', 'Commercial', 'Industrial'],
        undefined,
        img.bird,
      ),
    ],
  },
  {
    id: 'hygiene-sanitization',
    title: 'Hygiene / Sanitization',
    group: 'Hygiene care',
    desc: 'Sanitization services for homes, workplaces and shared facilities.',
    icon: 'spray',
    sectors: ['Residential', 'Commercial', 'Industrial'],
    image: img.sanitization,
    detail: makeDetail('Hygiene / Sanitization', {
      intro: 'Surface sanitization for cleaner, healthier residential and commercial spaces.',
      formTitle: "Let's plan sanitization.",
    }),
    subServices: [
      sub(
        'sanitization',
        'Sanitization Services',
        ['Residential', 'Commercial', 'Industrial'],
        'Homes, offices, warehouses and high-touch commercial areas.',
        img.sanitization,
      ),
    ],
  },
  {
    id: 'safety-protective-installation',
    title: 'Safety / Protective Installation',
    group: 'Home safety',
    desc: 'Invisible grills installation for residential balconies and openings.',
    icon: 'shield',
    sectors: ['Residential'],
    image: img.grill,
    detail: makeDetail('Invisible Grills', {
      intro:
        'Invisible grills for residential balconies and openings — protection without blocking the view.',
      formTitle: "Let's discuss invisible grills.",
    }),
    subServices: [
      sub(
        'invisible-grill',
        'Invisible Grills',
        ['Residential'],
        'Residential: villas, independent houses, builder floors, duplexes, penthouses, bungalows.',
        img.grill,
      ),
    ],
  },
]

export function getCategory(slug) {
  const alias =
    slug === 'general-pest-control' ? 'cockroach-control' : slug
  return serviceCategories.find((c) => c.id === alias) || null
}

export function getSubService(categorySlug, subSlug) {
  const category = getCategory(categorySlug)
  if (!category) return null
  const subItem = category.subServices.find((s) => s.id === subSlug)
  if (!subItem) return null
  return { category, subService: subItem }
}

/** Flat list for wizard cards (categories). */
export const pestServices = serviceCategories.map((c) => ({
  id: c.id,
  title: c.title,
  desc: c.desc,
  icon: c.icon,
  tags: c.sectors.filter((s) => s === 'Residential' || s === 'Commercial' || s === 'Industrial' || s === 'Offices'),
  solid: false,
  image: c.image,
  subCount: c.subServices.length,
}))
