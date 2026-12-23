const img = (file) => `/testimonials/${encodeURIComponent(file)}`

export const testimonialCategories = [
  { id: 'all', label: 'All Testimonials' },
  { id: 'treatments', label: 'Pest Control Treatments' },
  { id: 'commercial', label: 'Food, Schools & Commercial' },
  { id: 'residential', label: 'Residential & Real Estate' },
  { id: 'excellence', label: 'Service Excellence & Team' },
  { id: 'letters', label: 'Client Appreciation Letters' },
]

export const testimonialLetters = [
  {
    id: 'rat-control',
    title: 'Effective Rat Control',
    category: 'treatments',
    featured: true,
    src: img('Effective Rat Control_page-0001.jpg'),
  },
  {
    id: 'termite-treatment',
    title: 'Hassle Free Termite Treatment',
    category: 'treatments',
    featured: true,
    src: img('Hassle Free Termite Treatment_page-0001.jpg'),
  },
  {
    id: 'food-industry',
    title: 'Food Industry',
    category: 'commercial',
    featured: true,
    src: img('Food Industry_page-0001.jpg'),
  },
  {
    id: 'school-pest-control',
    title: 'Pest Control in School',
    category: 'commercial',
    featured: true,
    src: img('Pest Control IN SCHOOL_page-0001.jpg'),
  },
  {
    id: 'interior-design',
    title: 'Interior Design Industry',
    category: 'commercial',
    src: img('Pest Control Services  Interior Design Industry_page-0001.jpg'),
  },
  {
    id: 'luxury-heights',
    title: 'Luxury Heights',
    category: 'residential',
    src: img('Luxary Heights - Testimonial_page-0001.jpg'),
  },
  {
    id: 'disciplined-team',
    title: 'Disciplined & Efficient Team',
    category: 'excellence',
    src: img('Disciplined and Efficient Team_page-0001.jpg'),
  },
  {
    id: 'timely-delivery',
    title: 'Timely Delivery of Projects',
    category: 'excellence',
    src: img('Timely Delivery of Projects_page-0001.jpg'),
  },
  {
    id: 'kundan-lal',
    title: 'Kundan Lal & Sons',
    category: 'letters',
    src: img('Kundan lal and sons - Testimonial_page-0001.jpg'),
  },
  {
    id: 'tanvi-sangal',
    title: 'Tanvi Sangal (Indiavalle)',
    category: 'letters',
    src: img('Testimonial - Tanvi Sangal (Indiavalle)_page-0001.jpg'),
  },
  ...Array.from({ length: 18 }, (_, i) => {
    const num = String(i + 1).padStart(4, '0')
    return {
      id: `letter-${i + 1}`,
      title: `Client Appreciation Letter #${i + 1}`,
      category: 'letters',
      src: img(`Testimonials1_page-${num}.jpg`),
    }
  }),
]
