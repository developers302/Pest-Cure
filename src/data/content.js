/** Display format: +91 XXXXX-XXXXX (5 digits, dash, 5 digits) */
export function formatPhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '')
  const local = digits.length >= 10 ? digits.slice(-10) : digits
  if (local.length !== 10) return raw || ''
  return `+91 ${local.slice(0, 5)}-${local.slice(5)}`
}

export const phones = [formatPhone('8510095200'), formatPhone('9999994060')]
export const email = 'info@pest-cure.com'
export const address =
  'F-5, Dewan House, Commercial Complex, Ajay Enclave, Subhash Nagar, New Delhi - 110018'
export const whatsapp = '918510095200'

export const addresses = [
  {
    title: 'Head Office',
    lines: [
      'F-5, Dewan House, Commercial Complex',
      'Ajay Enclave, Subhash Nagar',
      'New Delhi - 110018',
    ],
  },
  {
    title: 'Delhi NCR',
    lines: [
      'Serving Delhi, Noida, Gurugram',
      'Faridabad & Ghaziabad',
    ],
  },
  {
    title: 'Pan India',
    lines: ['Service network across India', 'Call us for your city'],
  },
]

export const officeLocations = [
  {
    title: 'Delhi (Corporate Office)',
    address:
      'F-5, Deewan House, Commercial Complex, Ajay Enclave, Subhash Nagar, New Delhi - 110018',
    contact: 'Mrs. Aparna',
    phone: formatPhone('8510095200'),
    email: 'info@pest-cure.com',
  },
  {
    title: 'Gurgaon Office',
    address:
      'E-206, Sushant Shopping Arcade, Sushant Lok-1, Nr Huda City Centre, Gurgaon - 122009',
    contact: 'Mr. Shiv Mahender',
    phone: formatPhone('7711999119'),
    email: 'gurgaon@pest-cure.com',
  },
  {
    title: 'Noida Office',
    address:
      'Pest-Cure Incorporation Shop #1, Atta, Sunheri Market, Sec 27, Noida, Uttar Pradesh',
    contact: 'Mr. Akshay Grover',
    phone: formatPhone('9212588589'),
    email: 'noida@pest-cure.com',
  },
  {
    title: 'Faridabad Office',
    address:
      'Pest-Cure Incorporation 1B/216, N.I.T., Faridabad, Near Fortis Hospital, Faridabad',
    contact: 'Mrs. Sheenu Gupta',
    phone: formatPhone('9311011194'),
    email: 'sheenugupta@pest-cure.com',
  },
  {
    title: 'Ludhiana (Punjab)',
    address:
      'Pest-Cure Incorporation, Indra Market, Gill Road, Ludhiana, Punjab - 141003',
    contact: 'Mrs. Kajal Gaur',
    phone: formatPhone('8860660698'),
    email: 'info@pest-cure.com',
  },
  {
    title: 'Jaipur (Rajasthan)',
    address:
      'Pest-Cure Incorporation, Royal Plaza, Vidhyadhar Nagar, Jaipur, Rajasthan - 302023',
    contact: 'Mrs. Payal Parvanda',
    phone: formatPhone('9717188802'),
    email: 'info@pest-cure.com',
  },
  {
    title: 'Mumbai (Maharashtra)',
    address:
      'Pest-Cure Incorporation, Uthalsar Naka, Thane West, Mumbai, Maharashtra - 400601',
    contact: 'Ms. Alka Ghai',
    phone: formatPhone('9910075305'),
    email: 'crt@pest-cure.com',
  },
]

export const footerServices = [
  { label: 'Residential', href: '/services' },
  { label: 'Commercial', href: '/services' },
  { label: 'Industrial', href: '/services' },
  { label: 'Government', href: '/services' },
  { label: 'Anti-Termite Treatment', href: '/services' },
  { label: 'Rat Management', href: '/services' },
]

export const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/pestcureinc',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/pest.cure/',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/pest-cure-incorporation/',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@pestcureincorporation',
  },
  {
    label: 'Google',
    href: 'https://www.google.com/search?q=pestcure',
  },
]

export const navLinks = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Product', href: '/products' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Certifications', href: '/certificates' },
  { label: 'Clients', href: '/clients' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const exploreLinks = [
  { label: 'About', href: '/about' },
 
  { label: 'Product', href: '/products' },
  { label: 'Reviews', href: '/reviews' },
 
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
]

export const footerMoreLinks = [
  { label: 'Careers', href: '/careers' },
  { label: 'Certifications', href: '/certificates' },
  { label: 'Clients', href: '/clients' },
  { label: 'Blog', href: '/blog' },
]

export const aboutStats = [
  { value: '26', label: 'Years of service' },
  { value: '60K', label: 'Happy customers' },
  { value: '4.9 ★', label: 'Average rating' },
  { value: 'Pan India', label: 'Service network' },
]

export const historyMilestones = [
  { year: '2001', text: 'Pest Cure founded in Delhi NCR', filled: true },
  { year: '2010', text: "Years that built PestCure's foundation", filled: true },
  { year: '2026', text: '26 years, Pan India', filled: true },
  { year: 'Add year', text: 'Milestone placeholder', filled: false },
]

export const futureGoals = [
  {
    num: '01',
    title: 'Grow PAN India',
    desc: 'Bring trusted pest care to more communities across India.',
  },
  {
    num: '02',
    title: 'A Greener Way Forward',
    desc: 'Advance responsible treatments that care for the environment.',
  },
  {
    num: '03',
    title: 'Smarter Technology',
    desc: 'Use better tools for precise, proactive pest management.',
  },
  {
    num: '04',
    title: 'Train Experts',
    desc: 'Build specialist skills through continuous team learning.',
  },
]

export const teamRoles = [
  { name: '[Name]', role: 'Leadership' },
  { name: '[Name]', role: 'Technical specialists' },
  { name: '[Name]', role: 'Customer care' },
  { name: '[Name]', role: 'Field technicians' },
]

export const services = [
  'Invisible Grill',
  'Eco-Friendly Pest Control',
  'Anti-Termite Treatment',
  'Rat Management',
  'General Pest Control',
]

export const features = [
  {
    title: 'Care, Embedded in Every Detail',
    desc: 'Eco-friendly solutions, tailored to your needs.',
    icon: 'shield',
  },
  {
    title: 'A Team Defined by Integrity.',
    desc: 'Trained specialists and a customer-first approach.',
    icon: 'users',
  },
  {
    title: 'A Commitment that Transcends Treatment',
    desc: 'Regular check-ups and ongoing service support.',
    icon: 'clipboard',
  },
]

const spaceDetail = (file) =>
  `/pestcure-homepage-different-space--image/${encodeURIComponent(file)}`

export const industries = [
  {
    slug: 'food-beverage-processing',
    name: 'Food & Beverage Processing',
    image: '/home/food-beverage-processing.png',
    detailImage: spaceDetail('Food & Beverage Processing.png'),
    clientCategory: 'industrial-and-warehouses',
    problem:
      'Processing floors, drains and storage attract cockroaches, flies and rodents that can reach product and packing lines.',
    solution:
      'Scheduled inspection, baiting and fly control around production, stores and waste areas — planned around your shifts so the line stays protected.',
    services: [
      { title: 'Cockroach Control', href: '/services/detail/gpc-cockroach', desc: 'Kitchen and packing-line programmes.' },
      { title: 'Rodent Management', href: '/services/detail/gpc-rat-bait', desc: 'Stations for stores, docks and waste areas.' },
      { title: 'Fly Control', href: '/services/detail/efpc-sewer-fly', desc: 'Drains and processing areas.' },
      { title: 'Sanitization', href: '/services/detail/gpc-fungus', desc: 'Hygiene support for production floors.' },
    ],
  },
  {
    slug: 'logistics',
    name: 'Logistics',
    image: '/home/logistics.png',
    detailImage: spaceDetail('Logistics.png'),
    clientCategory: 'industrial-and-warehouses',
    problem:
      'Warehouses and docks give rodents and crawling pests cover in pallets, docks and unused corners.',
    solution:
      'Perimeter monitoring, bait stations and regular checks at loading bays so stock and vehicles stay clear.',
    services: [
      { title: 'Rodent Management', href: '/services/detail/gpc-rat-bait', desc: 'Dock and warehouse baiting.' },
      { title: 'Crawling Pest Control', href: '/services/detail/efpc-crawling-rat', desc: 'Pallets, corners and unused bays.' },
      { title: 'Bird Deterrent', href: '/services/detail/bird-without-framework-repair', desc: 'Loading sheds and open roofs.' },
      { title: 'General Pest Control', href: '/services', desc: 'Full-site maintenance plans.' },
    ],
  },
  {
    slug: 'food-service',
    name: 'Food Service',
    image: '/home/food-service.png',
    detailImage: spaceDetail('Food Service.png'),
    clientCategory: 'hotels-and-hospitality',
    problem:
      'Kitchens, stores and waste rooms are the first places cockroaches and flies settle.',
    solution:
      'Kitchen-safe treatment, drain care and follow-up visits timed outside service hours.',
    services: [
      { title: 'Cockroach Control', href: '/services/detail/gpc-cockroach', desc: 'Gel and residual kitchen care.' },
      { title: 'Fly Control', href: '/services/detail/efpc-sewer-fly', desc: 'Drains and waste rooms.' },
      { title: 'Rodent Management', href: '/services/detail/gpc-rat-bait', desc: 'Stores and back-of-house.' },
      { title: 'Eco-Friendly Packages', href: '/services/detail/efpc-crawling-rat-lizard-mosquito', desc: 'Low-odour options for dining spaces.' },
    ],
  },
  {
    slug: 'residential',
    name: 'Residential',
    image: '/home/multifamily.png',
    detailImage: spaceDetail('Multifamily.png'),
    clientCategory: 'construction',
    problem:
      'Shared shafts, basements and one affected flat can spread pests across a whole building.',
    solution:
      'Society-wide inspection with treatment in common areas and the homes that need it, plus resident guidance.',
    services: [
      { title: 'Termite Treatment', href: '/services/detail/post-construction-termite', desc: 'Blocks and common structures.' },
      { title: 'Cockroach Control', href: '/services/detail/gpc-cockroach', desc: 'Flats and shared kitchens.' },
      { title: 'Rodent Management', href: '/services/detail/gpc-rat-bait', desc: 'Basements and shafts.' },
      { title: 'Invisible Grill', href: '/services/detail/invisible-grill', desc: 'Balcony and window safety.' },
    ],
  },
  {
    slug: 'government',
    name: 'Government',
    image: '/home/government.png',
    detailImage: spaceDetail('Government.png'),
    clientCategory: 'government-and-psu',
    problem:
      'Public buildings see heavy footfall, records rooms and canteens that hide termites, rodents and crawling insects.',
    solution:
      'Discreet, documented service for offices, records and staff areas, with visits that fit working hours.',
    services: [
      { title: 'Termite Treatment', href: '/services/detail/post-construction-termite', desc: 'Records rooms and older blocks.' },
      { title: 'Rodent Management', href: '/services/detail/gpc-rat-bait', desc: 'Stores and plant rooms.' },
      { title: 'General Pest Control', href: '/services', desc: 'Offices and canteens.' },
      { title: 'Sanitization', href: '/services/detail/gpc-fungus', desc: 'High-traffic public areas.' },
    ],
  },
  {
    slug: 'office-property',
    name: 'Office Property',
    image: '/home/office-property-management.png',
    detailImage: spaceDetail('Office Property Management.png'),
    clientCategory: 'corporate',
    problem:
      'Pantries, false ceilings and plant rooms let pests move between tenants without being seen on the floor.',
    solution:
      'Building-wide programmes for common areas, pantries and plant rooms, with reports your facility team can share.',
    services: [
      { title: 'Cockroach Control', href: '/services/detail/gpc-cockroach', desc: 'Pantries and washrooms.' },
      { title: 'Rodent Management', href: '/services/detail/gpc-rat-bait', desc: 'Plant rooms and basements.' },
      { title: 'Termite Treatment', href: '/services/detail/post-construction-termite', desc: 'Wooden interiors and basements.' },
      { title: 'Mosquito Control', href: '/services/detail/efpc-mosquito', desc: 'Terraces and landscaped edges.' },
    ],
  },
  {
    slug: 'health-care',
    name: 'Health Care',
    image: '/home/health-care.png',
    detailImage: spaceDetail('Health Care.png'),
    clientCategory: 'healthcare',
    problem:
      'Hospitals and clinics cannot risk pests near patients, stores or waste handling.',
    solution:
      'Low-odour, targeted care for non-critical zones, with methods chosen for sensitive sites.',
    services: [
      { title: 'Cockroach Control', href: '/services/detail/gpc-cockroach', desc: 'Stores and staff areas.' },
      { title: 'Rodent Management', href: '/services/detail/gpc-rat-bait', desc: 'Waste and utility zones.' },
      { title: 'Fly Control', href: '/services/detail/efpc-sewer-fly', desc: 'Drains and disposal rooms.' },
      { title: 'Sanitization', href: '/services/detail/gpc-fungus', desc: 'Shared non-critical surfaces.' },
    ],
  },
  {
    slug: 'retail',
    name: 'Retail',
    image: '/home/retail.png',
    detailImage: spaceDetail('Retail.png'),
    clientCategory: 'retail',
    problem:
      'Stock rooms, trial rooms and food counters hide insects that show up on the shop floor.',
    solution:
      'After-hours treatment and monitoring so the store stays presentable for customers.',
    services: [
      { title: 'Cockroach Control', href: '/services/detail/gpc-cockroach', desc: 'Stock and food counters.' },
      { title: 'Rodent Management', href: '/services/detail/gpc-rat-bait', desc: 'Back rooms and storage.' },
      { title: 'Fly Control', href: '/services/detail/efpc-sewer-fly', desc: 'Food courts and counters.' },
      { title: 'General Pest Control', href: '/services', desc: 'Mall and store programmes.' },
    ],
  },
  {
    slug: 'hospitality',
    name: 'Hospitality',
    image: '/home/hospitality.png',
    detailImage: spaceDetail('Hospitality.png'),
    clientCategory: 'hotels-and-hospitality',
    problem:
      'Guest rooms, kitchens and banquets need pest care that never becomes part of the guest experience.',
    solution:
      'Quiet room checks, kitchen programmes and fast response when a guest area needs attention.',
    services: [
      { title: 'Bed Bug Treatment', href: '/services/detail/steam-bed-bugs', desc: 'Guest rooms and mattresses.' },
      { title: 'Cockroach Control', href: '/services/detail/gpc-cockroach', desc: 'Kitchens and F&B.' },
      { title: 'Rodent Management', href: '/services/detail/gpc-rat-bait', desc: 'Back-of-house and stores.' },
      { title: 'Mosquito Control', href: '/services/detail/efpc-mosquito', desc: 'Gardens and outdoor dining.' },
    ],
  },
  {
    slug: 'education',
    name: 'Education',
    image: '/home/education.png',
    detailImage: spaceDetail('Education.png'),
    clientCategory: 'education',
    problem:
      'Canteens, stores and unused classrooms are common harbourage in schools and institutes.',
    solution:
      'Treatments planned around class hours, focused on kitchens, stores and wash areas.',
    services: [
      { title: 'Cockroach Control', href: '/services/detail/gpc-cockroach', desc: 'Canteens and hostels.' },
      { title: 'Rodent Management', href: '/services/detail/gpc-rat-bait', desc: 'Stores and basements.' },
      { title: 'Termite Treatment', href: '/services/detail/post-construction-termite', desc: 'Wooden furniture and blocks.' },
      { title: 'Mosquito Control', href: '/services/detail/efpc-mosquito', desc: 'Playgrounds and water points.' },
    ],
  },
  {
    slug: 'pharmaceutical',
    name: 'Pharmaceutical',
    image: '/home/pharmaceutical.png',
    detailImage: spaceDetail('Pharmaceutical.png'),
    clientCategory: 'healthcare',
    problem:
      'Clean rooms and stores need pest prevention that respects hygiene rules.',
    solution:
      'Documented monitoring and targeted control outside critical zones, with clear service records.',
    services: [
      { title: 'Rodent Management', href: '/services/detail/gpc-rat-bait', desc: 'Stores and periphery.' },
      { title: 'Cockroach Control', href: '/services/detail/gpc-cockroach', desc: 'Non-critical support areas.' },
      { title: 'Fly Control', href: '/services/detail/efpc-sewer-fly', desc: 'Waste and utility rooms.' },
      { title: 'Sanitization', href: '/services/detail/gpc-fungus', desc: 'Hygiene programmes with records.' },
    ],
  },
  {
    slug: 'other-industries',
    name: 'Other Industries',
    image: '/home/other-industries.png',
    detailImage: spaceDetail('Other Industries.png'),
    clientCategory: 'corporate',
    problem:
      'Every site is different — storage, staff areas and the outdoors each bring their own pest pressure.',
    solution:
      'A site visit first, then a plan matched to the building, the pest and how you work.',
    services: [
      { title: 'General Pest Control', href: '/services', desc: 'Custom plans after inspection.' },
      { title: 'Termite Treatment', href: '/services/detail/post-construction-termite', desc: 'Structures and wooden assets.' },
      { title: 'Rodent Management', href: '/services/detail/gpc-rat-bait', desc: 'Factories and yards.' },
      { title: 'Invisible Grill', href: '/services/detail/invisible-grill', desc: 'Openings and safety installs.' },
    ],
  },
]

export function getIndustry(slug) {
  return industries.find((item) => item.slug === slug) || null
}

export const serviceCards = [
  {
    title: 'Invisible Grill',
    desc: 'Experience safety that blends seamlessly with your space. Our invisible grills offer dependable protection, a modern finish, and clear, uninterrupted outdoor views.',
    image: '/home/invisible-grill.png',
    href: '/services/detail/invisible-grill',
  },
  {
    title: 'Eco-Friendly Pest Cure',
    desc: 'Our eco-friendly pest control solutions combine effective pest management practices with environmentally responsible methods to create cleaner, healthier, and more comfortable living spaces.',
    image: '/home/eco-friendly-pest-control.png',
    href: '/services/detail/efpc-crawling-rat-lizard-mosquito',
  },
  {
    title: 'Anti-Termite Treatment',
    desc: 'Protect your property from destructive termite activity with effective anti-termite treatments designed to safeguard wooden structures, furniture and building foundations from potential damage.',
    image: '/home/anti-termite-treatment.png',
    href: '/services/detail/post-construction-termite',
  },
  {
    title: 'Rat Management',
    desc: 'Safeguard your home and workplace with specialised rat management solutions designed to control infestations, minimise health and hygiene risks, and protect your valuable property.',
    image: '/home/rat-management.png',
    href: '/services/detail/gpc-rat-bait',
  },
]

export const whyChoose = [
  {
    slug: '25-years-experience',
    label: '26 Years Experience',
    icon: 'award',
    logo: '/why-choose-logo/Group%201000001772.jpeg',
    title: '26 Years Of Trusted Pest Care',
    intro:
      'Since 2001, Pestcure has protected homes and businesses across Delhi NCR and Pan India — with care that puts people and spaces\u00A0first.',
    points: [
      'Two decades of hands-on field experience',
      'Solutions shaped by real customer needs',
      'Delhi NCR roots with Pan India presence',
      'A team trained for homes and commercial sites',
    ],
  },
  {
    slug: 'iso-9001-certified',
    label: 'ISO 9001 Certified',
    icon: 'badge',
    logo: '/why-choose-logo/image%205.png',
    title: 'ISO 9001 Certified Quality',
    intro:
      'Our processes follow international quality standards so every visit is consistent, documented and\u00A0reliable.',
    points: [
      'Standardised service workflows',
      'Clear documentation and accountability',
      'Continuous improvement in how we work',
      'Quality you can verify, not just claim',
    ],
  },
  {
    slug: 'instant-response',
    label: 'Instant Response',
    icon: 'shield',
    logo: '/why-choose-logo/Group%201000001752.png',
    title: 'Instant Response When You Need Us',
    intro:
      'Quick, clear replies so you are never left waiting — from first enquiry to follow-up\u00A0support.',
    points: [
      'Fast acknowledgement of your enquiry',
      'Clear next steps shared early',
      'Help with scheduling without delay',
      'A real team ready to guide you',
    ],
  },
  {
    slug: '24-friendly-support',
    label: '24 Friendly Support',
    icon: 'clock',
    logo: '/why-choose-logo/image%206.png',
    title: '24 Friendly Support',
    intro:
      'Pest problems don’t wait for office hours. Reach our team for guidance, follow-ups and urgent help around the\u00A0clock.',
    points: [
      'Friendly guidance before and after treatment',
      'Help with scheduling and follow-ups',
      'Support you can count on',
      'A real team on the other end — not just a form',
    ],
  },
]

export function getWhyChooseBySlug(slug) {
  return whyChoose.find((item) => item.slug === slug)
}

export const processSteps = [
  {
    title: 'Enquiry Received & Registered',
    desc: 'We listen to your concern and register your enquiry.',
  },
  {
    title: 'Video-Call Or On-Site Survey',
    desc: 'Our team assesses your space in person or through a video call.',
  },
  {
    title: 'A Solution Tailored to Your Requirement.',
    desc: 'We determine the right approach for your location and needs.',
  },
  {
    title: 'A Detailed Proposal',
    desc: 'Review the treatment plan, pricing and applicable service terms.',
  },
  {
    title: 'Treatment Or Installation',
    desc: 'After approval, our team visits at the time agreed with you.',
  },
  {
    title: 'Regular Follow-ups',
    desc: 'We follow up to check how your pest control solution is working.',
  },
  {
    title: 'Contract Renewal',
    desc: 'As your contract ends, we offer renewal for continued care.',
  },
]

export const coteItems = [
  {
    
    title: 'Convenient',
    desc: "We believe professional pest management should fit seamlessly into your routine. Our streamlined processes, accessible services, and tailored solutions ensure a hassle-free experience with minimal disruption to your everyday operations.",
  },
  {
    
    title: 'Punctual',
    desc: 'We understand that time is an invaluable business asset. Our commitment to punctuality is reflected in prompt communication, disciplined scheduling, and timely service execution, ensuring every commitment receives the attention it deserves.',
  },
  {
    
    title: 'Trustworthy',
    desc: 'Trust forms the foundation of every lasting partnership. Through transparency, professional integrity, and consistent service standards, we build client relationships founded on accountability, confidence, and dependable expertise.',
  },
  {
   
    title: 'Effective',
    desc: 'Effective pest management requires more than temporary intervention. We combine technical expertise, innovative technologies, and carefully planned strategies to address specific challenges, deliver dependable outcomes, and support long-term protection.',
  },
]

export const clientLogos = [
  'HDFC Bank',
  "Godrej Nature's Basket",
  'Hero',
  'Blue Dart',
  'Walmart',
  'Havmor',
  'Footprints',
]

export const galleryImages = [
  '/gallary/gallery1.jpeg',
  '/gallary/gallery2.jpeg',
  '/gallary/gallery3.jpeg',
  '/gallary/gallery4.jpeg',
  '/gallary/gallery5.jpeg',
  '/gallary/gallery6.jpeg',
]

export const dummy = {
  hero: '/home/hero.png',
  aboutTeam: '/home/our-team.jpeg',
  missionVision: '/Mission-Vision-background-image.png',
  process: '/home/treatment-professional.png',
  footerTeam: '/home/our-team.jpeg',
  logo: '/home/Pestcure%20logo%20new.png',
  whyChoose: '/home/why-choose.png',
  cert: '/home/why-choose.png',
}
