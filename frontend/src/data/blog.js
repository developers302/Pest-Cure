export const blogCategories = [
  { id: 'all', label: 'All', icon: 'grid' },
  { id: 'termite', label: 'Termite Control', icon: 'bug' },
  { id: 'rat', label: 'Rat Control', icon: 'rat' },
  { id: 'bedbug', label: 'Bed Bugs', icon: 'bed' },
  { id: 'cockroach', label: 'Cockroaches', icon: 'bug' },
  { id: 'mosquito', label: 'Mosquito', icon: 'bug' },
  { id: 'general', label: 'Prevention', icon: 'shield' },
]

export const blogPosts = [
  {
    slug: 'why-the-roaches-you-see-are-never-the-real-problem',
    title: 'Why the cockroaches you see are never the real problem',
    excerpt:
      'What you spot at night is only a fraction of the colony. Here’s how infestations really grow — and what actually stops them.',
    category: 'cockroach',
    categoryLabel: 'Cockroaches',
    date: 'July 04, 2023',
    readTime: '6 min read',
    author: 'Pest Cure® Technical Team',
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80',
    featured: true,
    sections: [
      {
        id: 'what-you-see',
        heading: 'What you see is only the surface',
        paragraphs: [
          'If you’ve spotted a cockroach in the kitchen, it’s easy to assume the problem is small. In reality, the ones you see are usually scouts — a tiny part of a much larger colony hiding in dark, warm, damp spaces.',
          'Cockroaches prefer cracks behind appliances, under sinks, inside cabinets and wall voids. By the time one walks across your counter, dozens more may already be settled nearby.',
        ],
      },
      {
        id: 'why-sprays-fail',
        heading: 'Why surface sprays fail',
        paragraphs: [
          'Quick sprays may kill what is visible, but they rarely reach the nest. Worse, poorly timed chemicals can scatter insects deeper into walls and neighbouring units.',
        ],
        bullets: [
          'Sprays treat activity, not the breeding source',
          'Residue alone rarely stops eggs and nymphs',
          'Incomplete treatment often means a fast return',
        ],
        pullQuote:
          'Surface sprays only treat what’s visible. The problem doesn’t just start in your kitchen — it starts where they hide.',
      },
      {
        id: 'what-works',
        heading: 'What actually works',
        paragraphs: [
          'Effective cockroach control starts with inspection: finding harbourage points, moisture sources and food access. Then a tailored plan — often gel baiting, monitoring and follow-ups — targets the colony, not just the sightings.',
          'At Pest Cure®, we focus on safer, eco-conscious methods that fit your home or business, with check-ups so results last.',
        ],
      },
      {
        id: 'when-to-call',
        heading: 'When to call a professional',
        paragraphs: [
          'Repeated sightings, droppings, egg cases or a musty odour are signs the infestation is established. Early professional care is usually simpler, safer and more cost-effective than waiting.',
        ],
      },
    ],
  },
  {
    slug: 'termite-signs-homeowners-miss',
    title: 'Termite signs homeowners often miss',
    excerpt:
      'Mud tubes, hollow wood and subtle swarmers — early clues that protect your structure before damage spreads.',
    category: 'termite',
    categoryLabel: 'Termite Control',
    date: 'August 12, 2023',
    readTime: '5 min read',
    author: 'Pest Cure® Technical Team',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80',
    featured: false,
    sections: [
      {
        id: 'early-signs',
        heading: 'Early signs to watch for',
        paragraphs: [
          'Termites work quietly. Soft timber, blistering paint, discarded wings near windows or pencil-thin mud tubes along foundations are common early warnings.',
        ],
        bullets: [
          'Hollow-sounding wood when tapped',
          'Mud tubes on walls or foundations',
          'Swarmers after rains',
        ],
      },
      {
        id: 'why-act-fast',
        heading: 'Why acting early matters',
        paragraphs: [
          'Once colonies establish, structural repair costs rise quickly. A professional inspection maps risk zones and recommends pre- or post-construction treatment suited to your property.',
        ],
        pullQuote:
          'Termites don’t announce themselves loudly — the quiet damage is what costs the most later.',
      },
      {
        id: 'protection',
        heading: 'Protection that lasts',
        paragraphs: [
          'Barrier treatments, monitoring and scheduled check-ups help keep structures protected. Pest Cure® teams tailor anti-termite care for homes and commercial sites across India.',
        ],
      },
    ],
  },
  {
    slug: 'rat-proofing-your-kitchen',
    title: 'Rat-proofing your kitchen without the panic',
    excerpt:
      'Practical steps to seal entry points, cut food access and know when DIY isn’t enough.',
    category: 'rat',
    categoryLabel: 'Rat Control',
    date: 'September 02, 2023',
    readTime: '4 min read',
    author: 'Pest Cure® Technical Team',
    image:
      'https://images.unsplash.com/photo-1556911220-bff31c87540b?w=1200&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=1600&q=80',
    featured: false,
    sections: [
      {
        id: 'entry-points',
        heading: 'Start with entry points',
        paragraphs: [
          'Rats need only a small gap. Check pipes, drains, vents, door thresholds and gaps behind appliances. Sealing these is half the battle.',
        ],
      },
      {
        id: 'food-water',
        heading: 'Cut food and water access',
        paragraphs: [
          'Store food in sealed containers, fix leaks and keep bins closed overnight. Clean crumbs under fridges and stoves regularly.',
        ],
        bullets: [
          'Seal gaps around pipes',
          'Store pet food securely',
          'Fix dripping taps and pipes',
        ],
        pullQuote:
          'If food and shelter stay easy to find, traps alone won’t finish the job.',
      },
      {
        id: 'call-help',
        heading: 'When to get help',
        paragraphs: [
          'Gnaw marks, droppings in multiple rooms or night-time scurrying usually mean an established route. Professional rat management combines inspection, exclusion and safe control methods.',
        ],
      },
    ],
  },
  {
    slug: 'bed-bugs-travel-myths',
    title: 'Bed bugs: travel myths vs what actually spreads them',
    excerpt:
      'Hotels aren’t the only risk. How bed bugs hitch rides — and how to respond calmly and correctly.',
    category: 'bedbug',
    categoryLabel: 'Bed Bugs',
    date: 'October 18, 2023',
    readTime: '5 min read',
    author: 'Pest Cure® Technical Team',
    image:
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80',
    heroImage:
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1600&q=80',
    featured: false,
    sections: [
      {
        id: 'how-spread',
        heading: 'How bed bugs really spread',
        paragraphs: [
          'They hitch on luggage, used furniture, clothing and shared walls. You don’t need a “dirty” home — they look for blood meals and hiding spots near beds and sofas.',
        ],
      },
      {
        id: 'what-to-do',
        heading: 'What to do if you suspect them',
        paragraphs: [
          'Don’t scatter belongings across rooms. Wash and heat-dry fabrics where possible, reduce clutter around the bed, and get a professional inspection before heavy DIY chemical use.',
        ],
        pullQuote:
          'Moving rooms or tossing mattresses too early can spread bed bugs further through the home.',
      },
      {
        id: 'treatment',
        heading: 'Treatment that reaches hiding spots',
        paragraphs: [
          'Effective bed bug care targets seams, frames, headboards and nearby furniture — often with follow-up visits. Pest Cure® plans treatments around your space and schedule.',
        ],
      },
    ],
  },
]

export function getPostBySlug(slug) {
  return blogPosts.find((p) => p.slug === slug)
}
