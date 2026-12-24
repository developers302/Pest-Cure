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
    contact: 'Aparna',
    phone: formatPhone('8510095200'),
    email: 'info@pest-cure.com',
  },
  {
    title: 'Gurgaon (Haryana)',
    address:
      'E-206, Sushant Shopping Arcade, Sushant Lok-1, Nr Huda City Centre, Gurgaon, Haryana - 122009',
    contact: 'Shiv Mahender',
    phone: formatPhone('7711999119'),
    email: 'gurgaon@pest-cure.com',
  },
  {
    title: 'Noida (Uttar Pradesh)',
    address:
      'Pest Cure® Incorporation Shop #1, Atta, Sunheri Market, Sec 27, Noida, Uttar Pradesh',
    contact: 'Akshay Grover',
    phone: formatPhone('9212588589'),
    email: 'noida@pest-cure.com',
  },
  {
    title: 'Faridabad (Haryana)',
    address:
      'Pest Cure® Incorporation 1B/216, N.I.T., Faridabad, Near Fortis Hospital, Faridabad, Haryana',
    contact: 'Sheenu Gupta',
    phone: formatPhone('9311011194'),
    email: 'info@pest-cure.com',
  },
  {
    title: 'Ludhiana (Punjab)',
    address:
      'Pest Cure® Incorporation, Indra Market, Gill Road, Ludhiana, Punjab - 141003',
    contact: 'Kajal Gaur',
    phone: formatPhone('8860660698'),
    email: 'info@pest-cure.com',
  },
  {
    title: 'Jaipur (Rajasthan)',
    address:
      'Pest Cure® Incorporation, Royal Plaza, Vidhyadhar Nagar, Jaipur, Rajasthan - 302023',
    contact: 'Payal Parvanda',
    phone: formatPhone('9717188802'),
    email: 'info@pest-cure.com',
  },
  {
    title: 'Mumbai (Maharashtra)',
    address:
      'Pest Cure® Incorporation, Uthalsar Naka, Thane West, Mumbai, Maharashtra - 400601',
    contact: 'Alka Ghai',
    phone: formatPhone('9910075305'),
    email: 'crt@pest-cure.com',
  },
]

/** Google Play app listing — update when the live store URL is ready */
export const playStoreUrl =
  'https://play.google.com/store/apps/details?id=com.pestcure.app'
export const playStoreQr = '/crisp-google-play-badge.png'

export const reviewPlatforms = [
  {
    id: 'gmb',
    label: 'Google My Business',
    href: 'https://www.google.com/search?q=Pest+Cure+Incorporation',
    desc: 'Read and share reviews on Google',
  },
  {
    id: 'justdial',
    label: 'Justdial',
    href: 'https://www.justdial.com/Delhi/Pest-Cure-Incorporation-Near-Miraj-Cinema-Ajay-Enclave-Subhash-Nagar/011PJDYPDL44765_BZDET',
    desc: 'Find Pest Cure® ratings on Justdial',
  },
  {
    id: 'bni',
    label: 'BNI',
    href: 'https://bni-gurgaon.in/en-IN/memberdetails?encryptedMemberId=ch2%2FBA8r%2B5BReZdnps8W4g%3D%3D&name=Ranjan++Sapra',
    desc: 'Connect with Ranjan Sapra on BNI Gurgaon',
  },
]

export const reviewGallery = [
  '/gallary/gallery1.jpeg',
  '/gallary/gallery2.jpeg',
  '/gallary/gallery3.jpeg',
  '/gallary/gallery4.jpeg',
  '/gallary/gallery5.jpeg',
  '/gallary/gallery6.jpeg',
]

export const careerGallery = [
  { src: '/gallary/gallery1.jpeg', label: 'Awards' },
  { src: '/gallary/gallery2.jpeg', label: 'Achievements' },
  { src: '/gallary/gallery3.jpeg', label: 'Team Events' },
  { src: '/gallary/gallery4.jpeg', label: 'Celebrations' },
  { src: '/gallary/gallery5.jpeg', label: 'Field Wins' },
  { src: '/gallary/gallery6.jpeg', label: 'Culture' },
]

export const careerRoles = [
  'Technician',
  'Sales Executive',
  'Operations',
  'Customer Care',
  'Supervisor',
  'Manager',
  'Other',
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
    href: 'https://www.google.com/search?q=Pest Cure',
  },
]

export const navLinks = [
  { label: 'Home', href: '/home' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'All Services', href: '/all-services' },
  { label: 'Product', href: '/products' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Certifications', href: '/certificates' },
  { label: 'Clients', href: '/clients' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export const exploreLinks = [
  { label: 'Home', href: '/home' },
  { label: 'About', href: '/about' },
  { label: 'Product', href: '/products' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
]

export const footerMoreLinks = [
  { label: 'All Services', href: '/all-services' },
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
  { year: '2001', text: 'Pest Cure® founded in Delhi NCR', filled: true },
  { year: '2010', text: "Years that built Pest Cure®'s foundation", filled: true },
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

const teamPhoto = (file) => {
  if (!file) return null
  const safe = String(file).toLowerCase().replace(/\s+/g, '-')
  return `/p-team/${safe}`
}

/** Full team — ordered by designation (highest first); photos from /public/p team */
export const teamRoles = [
  { name: 'Anu Awasthi', role: '', photo: teamPhoto('Anu.jpeg') },
  { name: 'Sheenu Gupta', role: 'Project Head', photo: teamPhoto('Sheenu.png') },
  { name: 'Alka Ghai', role: 'Business Development Manager', photo: null },
  { name: 'Praveen Kumar', role: 'Sales Manager', photo: teamPhoto('Praveen.png') },
  { name: 'Barkha Monga', role: 'Accounts Manager', photo: null },
  { name: 'Deepika Gulia', role: 'Customer Care Manager', photo: teamPhoto('Deepika.jpeg') },
  {
    name: 'Dharam Mathur',
    role: 'Customer Relationship Manager',
    photo: teamPhoto('Dharam.png'),
  },
  {
    name: 'Rinku Panday',
    role: 'Customer Relationship Manager',
    photo: teamPhoto('Rinku.png'),
  },
  {
    name: 'Vijay Dhingra',
    role: 'Customer Relationship Manager',
    photo: teamPhoto('Vijay.png'),
  },
  { name: 'Dharmender Kumar', role: 'Senior Supervisor', photo: null },
  {
    name: 'Ravinder Kaur',
    role: 'Senior Executive Finance & Collection',
    photo: teamPhoto('Ravinder.png'),
  },
  {
    name: 'Aparna Ghai',
    role: 'Business Development Executive',
    photo: teamPhoto('Aparna.png'),
  },
  {
    name: 'Payal Parvanda',
    role: 'Business Development Executive',
    photo: teamPhoto('Payal.png'),
  },
  { name: 'Kajal Gaur', role: 'Tender Executive', photo: teamPhoto('Kajal.png') },
  {
    name: 'Sahil Gera',
    role: 'Admin & Accounts Executive',
    photo: teamPhoto('Sahil.png'),
  },
  { name: 'Shiv Mahender', role: 'Branch & Accounts Executive', photo: null },
  { name: 'Sunny Mehta', role: 'Branch Executive', photo: null },
  { name: 'Upender Kumar', role: 'Branch Executive', photo: null },
  {
    name: 'Ajeet Kumar',
    role: 'Customer Care Executive',
    photo: teamPhoto('Ajeet.png'),
  },
  { name: 'Divya Kapoor', role: 'Customer Care Executive', photo: null },
  { name: 'Garima', role: 'Customer Care Executive', photo: teamPhoto('Garima.png') },
  { name: 'Komal Kaur', role: 'Customer Care Executive', photo: teamPhoto('Komal.png') },
  {
    name: 'Sufiyan Saifi',
    role: 'Customer Care Executive',
    photo: teamPhoto('Sufiyan.png'),
  },
  { name: 'Anand Mandal', role: 'Supervisor', photo: null },
  { name: 'Gautam Kumar', role: 'Supervisor', photo: teamPhoto('Gautam.png') },
  { name: 'Ravi Kushwaha', role: 'Supervisor', photo: teamPhoto('Ravi.png') },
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
    title: ' Team Defined by Integrity',
    desc: 'Trained specialists and a customer-first approach.',
    icon: 'users',
  },
  {
    title: 'Commitment that Transcends Treatment',
    desc: 'Regular check-ups and ongoing service support.',
    icon: 'clipboard',
  },
]

const spaceDetail = (file) =>
  `/pestcure-homepage-different-space--image/${file}`

export const industries = [
  {
    slug: 'food-processing-manufacturing',
    name: 'Food Processing & Food Manufacturing',
    image: '/home/food-beverage-processing.png',
    detailImage: spaceDetail('food-and-beverage-processing.png'),
    clientCategory: 'food-processing',
    clientLabel: 'Food Processing & Food Manufacturing',
    problem:
      'Crawling insects in work and storage areas. Stored-product pests affecting raw materials and finished goods. Rodent activity in storage and production spaces. Fly problems around waste collection and disposal areas. Pest activity near packaging and raw material handling zones.',
    problems: [
      'Crawling insects in work and storage areas.',
      
      'Rodent activity in storage and production spaces.',
      'Fly problems around waste collection and disposal areas.',
      'Pest activity near packaging and raw material handling zones.',
      'Stored-product pests affecting raw materials and finished goods.',
    ],
    solutions: [
      
      'Flying insect management',
      
      'Stored-product pest monitoring',
      'Cockroach and crawling insect control',
      'Integrated pest management programs',
      'Rodent control and monitoring systems',
     
      'Structural pest-proofing and preventive recommendations',
    ],
  },
  {
    slug: 'corporate-offices-commercial',
    name: 'Corporate Offices & Commercial Buildings',
    image: '/home/office-property-management.png',
    detailImage: spaceDetail('office-property-management.png'),
    clientCategory: 'corporate',
    problem:
      'Flies around waste bins and disposal areas. Mosquito breeding in wet areas and common building spaces. Rodent activity in false ceilings, server rooms and storage areas. Ant infestations around pantry counters and food storage spaces.',
    problems: [
      'Flies around waste bins and disposal areas',
      'Mosquito breeding in wet areas and common building spaces',
      'Rodent activity in false ceilings, server rooms and storage areas',
      'Ant infestations around pantry counters and food storage spaces',
    ],
    solutions: [
      'Scheduled general pest management',
      'Rodent baiting and monitoring stations',
      'Cockroach gel treatment and targeted applications',
      'Inspection of pantry, washroom and service areas',
      'Entry-point identification and pest-proofing recommendations',
    ],
  },
  {
    slug: 'hotels-resorts-hospitality',
    name: 'Hotels, Resorts & Hospitality',
    image: '/home/hospitality.png',
    detailImage: spaceDetail('hospitality.png'),
    clientCategory: 'hotels-and-hospitality',
    problem:
      'Bed bugs in guest rooms and bedding areas. Cockroaches in kitchens and food preparation areas. Flies around food, dustbins and waste areas. Rodents in storage and service areas. Mosquitoes around gardens and wet areas. Pest activity in pantries and other service areas.',
    problems: [
      'Bed bugs in guest rooms and bedding areas',
      'Cockroaches in kitchens and food preparation areas',
      'Flies around food, dustbins and waste areas',
      'Rodents in storage and service areas',
      'Mosquitoes around gardens and wet areas',
      'Pest activity in pantries and other service areas',
    ],
    solutions: [
      'Bed bug inspection and targeted treatment',
      'Kitchen and food service pest management',
      'Rodent monitoring and exclusion',
      'Fly-control devices and monitoring',
      'Room-wise inspection and discreet service scheduling',
    ],
  },
  {
    slug: 'hospitals-healthcare',
    name: 'Hospitals & Healthcare Facilities',
    image: '/home/health-care.png',
    detailImage: spaceDetail('health-care.png'),
    clientCategory: 'healthcare',
    problem:
      'Cockroach activity in kitchens, utility rooms and storage areas. Ant infestations around food preparation and utility spaces. Flies around waste collection and disposal zones. Rodent movement around storage zones and building surroundings. Mosquito breeding around drains, still water and around the building.',
    problems: [
      'Cockroach activity in kitchens, utility rooms and storage areas',
      'Ant infestations around food preparation and utility spaces',
      'Flies around waste collection and disposal zones',
      'Rodent movement around storage zones and building surroundings',
      'Mosquito breeding around drains, still water and around the building',
    ],
    solutions: [
      'Site-specific integrated pest management',
      'Targeted treatment with appropriate precautions',
      'Rodent monitoring and entry-point control',
      'Drain, waste and moisture-related inspection',
      'Service records and preventive recommendations',
    ],
  },
  {
    slug: 'warehouses-logistics',
    name: 'Warehouses & Logistics Centres',
    image: '/home/logistics.png',
    detailImage: spaceDetail('logistics.png'),
    clientCategory: 'industrial-and-warehouses',
    subtitle: 'Storage facilities | Distribution centres | Godowns',
    problem:
      'Rodent activity around storage areas and building surroundings. Flying insects in loading and working areas. Insects damaging stored goods and packaged products. Cockroach and crawling insect activity in work areas. Pest entry through loading doors and entry points. Pest activity around waste collection and high-risk storage areas.',
    problems: [
      'Rodent activity around storage areas and building surroundings',
      'Flying insects in loading and working areas',
      'Insects damaging stored goods and packaged products',
      'Cockroach and crawling insect activity in work areas',
      'Pest entry through loading doors and entry points',
      'Pest activity around waste collection and high-risk storage areas',
    ],
    solutions: [
      'Rodent control and perimeter monitoring',
      'Flying insect management',
      'Stored-product pest inspection',
      'Cockroach and crawling insect control',
      'Pest-proofing of loading bays and entry points',
      'Monitoring of high-risk storage and waste areas',
    ],
  },
  {
    slug: 'schools-colleges-universities',
    name: 'Schools, Colleges & Universities',
    image: '/home/education.png',
    detailImage: spaceDetail('education.png'),
    clientCategory: 'education',
    subtitle: 'Educational institutions | Hostels | Campus facilities',
    problem:
      'Cockroaches and ants in classrooms, canteens and washrooms. Rodents and mice in storage rooms and utility areas. Termites damaging wooden furniture, doors and cupboards. Mosquitoes around gardens, playgrounds and stagnant water. Birds nesting on rooftops, balconies and open structures. Pest activity around classrooms, canteens and living quarters.',
    problems: [
      'Cockroaches and ants in classrooms, canteens and washrooms',
      'Rodents and mice in storage rooms and utility areas',
      'Termites damaging wooden furniture, doors and cupboards',
      'Mosquitoes around gardens, playgrounds and stagnant water',
      'Birds nesting on rooftops, balconies and open structures',
      'Pest activity around classrooms, canteens and living quarters',
    ],
    solutions: [
      'General pest control in classrooms and administrative blocks',
      'Termite inspection and treatment',
      'Rodent control in stores and utility areas',
      'Mosquito management in outdoor and landscaped areas',
      'Bird control for rooftops and open structures',
      'Preventive pest management during vacations and closures',
    ],
  },
  {
    slug: 'shopping-malls-retail',
    name: 'Shopping Malls & Retail Spaces',
    image: '/home/retail.png',
    detailImage: spaceDetail('retail.png'),
    clientCategory: 'retail',
    subtitle: 'Shopping centres | Showrooms | Food courts',
    problem:
      'Cockroaches and crawling insects in shops, pantries and washrooms. Rodents and mice in storage rooms and service corridors. Flies around food courts, restaurants and dustbins. Mosquitoes in outdoor areas and near standing water. Birds gathering on rooftops, balconies and entrances. Waste around food, rubbish and loading areas.',
    problems: [
      'Cockroaches and crawling insects in shops, pantries and washrooms',
      'Rodents and mice in storage rooms and service corridors',
      'Flies around food courts, restaurants and dustbins',
      'Mosquitoes in outdoor areas and near standing water',
      'Birds gathering on rooftops, balconies and entrances',
      'Waste around food, rubbish and loading areas',
    ],
    solutions: [
      'Cockroach and crawling insect control',
      'Rodent monitoring in stores and service corridors',
      'Fly control in food courts',
      'Mosquito management in outdoor areas',
      'Bird control for building facades and rooftops',
      'Pest management for waste disposal and loading areas',
    ],
  },
  {
    slug: 'government-buildings-institutions',
    name: 'Government Buildings & Institutions',
    image: '/home/government.png',
    detailImage: spaceDetail('government.png'),
    clientCategory: 'government-and-psu',
    subtitle: 'Government offices | Public buildings | Archives',
    problem:
      'Cockroaches and other insects in offices and common areas. Termites damaging wooden furniture, doors and building structures. Rodents and mice in record rooms, storage areas and offices. Birds gathering on rooftops, balconies and building edges. Mosquitoes and flies around buildings and common areas. Pest problems in buildings that remain closed or receive less regular maintenance.',
    problems: [
      'Cockroaches and other insects in offices and common areas',
      'Termites damaging wooden furniture, doors and building structures',
      'Rodents and mice in record rooms, storage areas and offices',
      'Birds gathering on rooftops, balconies and building edges',
      'Mosquitoes and flies around buildings and common areas',
      'Pest problems in buildings that remain closed or receive less regular maintenance',
    ],
    solutions: [
      'General pest management for offices and common areas',
      'Termite control for buildings and wooden structures',
      'Rodent control for record rooms and storage',
      'Bird control for rooftops and building elevations',
      'Mosquito and fly management',
      'Preventive maintenance with service records',
    ],
  },
  {
    slug: 'construction-real-estate',
    name: 'Construction & Renovation',
    image: '/home/other-industries.png',
    detailImage: spaceDetail('other-industries.png'),
    clientCategory: 'construction',
    subtitle: 'Builders | Developers | New construction projects',
    problem:
      'Termite damaging wooden materials and structures. Termite activity in soil and around building foundations. Termites entering in newly constructed and existing buildings. Birds nesting on newly constructed and open spaces. Pest activity in buildings before final handover. Risk of pest entry through gaps, openings and unfinished areas.',
    problems: [
      'Termite damaging wooden materials and structures',
      'Termite activity in soil and around building foundations',
      'Termites entering in newly constructed and existing buildings',
      'Birds nesting on newly constructed and open spaces',
      'Pest activity in buildings before final handover',
      'Risk of pest entry through gaps, openings and unfinished areas',
    ],
    solutions: [
      'Pre-construction anti-termite treatment',
      'Post-construction termite control',
      'Soil and foundation treatment as per project specifications',
      'Termite inspection and remedial treatment',
      'Bird netting and invisible grill installation',
      'Pest control before property handover',
    ],
  },
]

/** Old space slugs → current slugs (name/category sync after rename) */
const industryAliases = {
  'food-beverage-processing': 'food-processing-manufacturing',
  'office-property': 'corporate-offices-commercial',
  hospitality: 'hotels-resorts-hospitality',
  'health-care': 'hospitals-healthcare',
  logistics: 'warehouses-logistics',
  education: 'schools-colleges-universities',
  retail: 'shopping-malls-retail',
  government: 'government-buildings-institutions',
  'other-industries': 'construction-real-estate',
  residential: 'construction-real-estate',
  pharmaceutical: 'hospitals-healthcare',
  'food-service': 'hotels-resorts-hospitality',
}

export function getIndustry(slug) {
  const resolved = industryAliases[slug] || slug
  return industries.find((item) => item.slug === resolved) || null
}

export const serviceCards = [
  {
    title: 'Eco-Friendly Pest Control',
    desc: 'Safe pest control service that combines effective treatment with responsible methods for cleaner, healthier living spaces.',
    image: '/home/eco-friendly-pest-control.png',
    href: '/services/detail/efpc-crawling-rat-lizard-mosquito',
  },
  {
    title: 'Invisible Grills',
    desc: 'Experience safety that blends seamlessly with your space. Our invisible grills offer dependable protection, a modern finish, and clear, uninterrupted outdoor views.',
    image: '/home/invisible-grill.png',
    href: '/services/detail/invisible-grill',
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
    logo: '/why-choose-logo/group-1000001772.jpeg',
    title: '26 Years Of Trusted Pest Care',
    intro:
      'Since 2001, Pest Cure® has protected homes and businesses across Pan India — with care that puts people and spaces\u00A0first',
    points: [
      'Two decades of hands-on field experience',
      'Solutions shaped by real customer needs',
      'Pan India presence',
      'A team trained for homes and commercial sites',
    ],
  },
  {
    slug: 'iso-9001-certified',
    label: 'ISO 9001 Certified',
    icon: 'badge',
    logo: '/why-choose-logo/image-5.png',
    title: 'ISO 9001 Certified Quality',
    intro:
      'Our processes follow international quality standards so every visit is consistent, documented and\u00A0reliable',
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
    logo: '/why-choose-logo/group-1000001752.png',
    title: 'Instant Response When You Need Us',
    intro:
      'Quick, clear replies so you are never left waiting — from first enquiry to follow-up\u00A0support',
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
    logo: '/why-choose-logo/image-6.png',
    title: '24 Friendly Support',
    intro:
      'Pest problems don’t wait for office hours, reach our team for guidance, follow-ups and urgent help around the\u00A0clock',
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
    title: 'A Solution Tailored to Your Requirement',
    desc: 'We identify the right solution to suit your requirement.',
  },
  {
    title: 'A Detailed Proposal',
    desc: 'Review the treatment plan, pricing and applicable service terms.',
  },
  {
    title: 'Treatment / Installation',
    desc: 'Once approved, we plan an effective treatment / product installation.',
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
  logo: '/home/pestcure-logo-new.png',
  whyChoose: '/home/why-choose.png',
  cert: '/home/why-choose.png',
}
