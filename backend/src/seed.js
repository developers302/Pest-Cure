import 'dotenv/config'
import { connectDB } from './config/db.js'
import { User } from './models/User.js'
import { Product } from './models/Product.js'
import { Review } from './models/Review.js'
import { Faq } from './models/Faq.js'
import { Blog } from './models/Blog.js'
import { blogPosts } from '../../src/data/blog.js'

await connectDB(process.env.MONGO_URI)

const email = process.env.ADMIN_EMAIL || 'info@pest-cure.com'
const password = process.env.ADMIN_PASSWORD || 'Pest Cure@123'

let admin = await User.findOne({ email })
if (!admin) {
  admin = await User.create({
    name: 'Pest Cure® Admin',
    email,
    password,
    role: 'admin',
    phone: '+918510095200',
  })
  console.log('Admin created:', email)
} else {
  admin.role = 'admin'
  admin.password = password
  await admin.save()
  console.log('Admin updated:', email)
}

const productCatalog = [
  {
    name: 'Eco Gel Cockroach Bait',
    slug: 'eco-gel-cockroach-bait',
    shortDescription:
      'A targeted cockroach bait solution for homes and workplaces.',
    description:
      'A targeted cockroach bait solution designed to help manage cockroach infestations in homes and workplaces, offering a convenient approach to pest management.',
    price: 499,
    compareAtPrice: 649,
    category: 'Cockroach Control',
    image: '/home/eco-friendly-pest-control.png',
    stock: 50,
    features: [
      'Easy and convenient application',
      'Targeted bait placement',
      'Suitable for use in cockroach-prone areas',
    ],
  },
  {
    name: 'Anti-Termite Concentrate',
    slug: 'anti-termite-concentrate',
    shortDescription: 'Soil and wood treatment concentrate.',
    description:
      'Concentrated anti-termite formulation for pre and post construction treatment. Dilute as per label instructions.',
    price: 1299,
    compareAtPrice: 1499,
    category: 'Termite Control',
    image: '/home/anti-termite-treatment.png',
    stock: 30,
    features: ['Pre & post construction', 'Strong barrier', 'Professional use'],
  },
  {
    name: 'Rat Bait Station Kit',
    slug: 'rat-bait-station-kit',
    shortDescription:
      'Tamper-resistant baiting solution for safe rodent control.',
    description:
      'A secure, tamper-resistant baiting solution designed to manage rodent activity by placing bait strategically while minimizing accidental access by children, pets and non-target animals.',
    price: 899,
    compareAtPrice: 1099,
    category: 'Rodent Control',
    image: '/home/rat-management.png',
    stock: 40,
    features: [
      'Tamper-Resistant Design',
      'Reusable Bait Stations',
      'Suitable for Indoor & Outdoor Use',
    ],
  },
  {
    name: 'Invisible Grills Starter Pack',
    slug: 'invisible-grill-starter-pack',
    shortDescription:
      'Balcony safety kit with open views, light and ventilation.',
    description:
      'A practical safety solution featuring essential components for installing invisible grills, offering secure balcony protection while maintaining open views, natural light and ventilation.',
    price: 2499,
    compareAtPrice: 2999,
    category: 'Safety',
    image: '/home/invisible-grill.png',
    stock: 20,
    features: [
      'Unobstructed Outdoor Views',
      'Enhanced Balcony Safety',
      'Durable & Weather-Resistant Design',
    ],
  },
]

for (const product of productCatalog) {
  await Product.findOneAndUpdate(
    { slug: product.slug },
    { $set: product },
    { upsert: true, new: true },
  )
}
console.log('Products upserted:', productCatalog.length)

if ((await Review.countDocuments()) === 0) {
  await Review.insertMany([
    {
      name: 'Anita Sharma',
      role: 'Homeowner',
      rating: 5,
      location: 'Subhash Nagar, Delhi',
      comment:
        'Pest Cure® handled our termite issue carefully and explained every step. The team was on time and professional.',
      isPublished: true,
    },
    {
      name: 'Rahul Mehta',
      role: 'Restaurant Owner',
      rating: 5,
      location: 'Gurugram',
      comment:
        'We needed reliable cockroach control for our kitchen. Results were clear within days and follow-up was excellent.',
      isPublished: true,
    },
    {
      name: 'Priya Nair',
      role: 'Facility Manager',
      rating: 4,
      location: 'Noida',
      comment:
        'Good communication and neat work across our office floors. Would recommend for corporate sites.',
      isPublished: true,
    },
  ])
  console.log('Sample reviews seeded')
}

const deliveryFaqAnswer =
  'We deliver across Delhi NCR and selected nearby areas. Enter your pincode at checkout to see the delivery charge for your location.'

await Faq.updateMany(
  {
    answer: {
      $regex: 'up to 10 km|11–50 km|51–100 km|Subhash Nagar.*100 km',
      $options: 'i',
    },
  },
  { $set: { answer: deliveryFaqAnswer } },
)

if ((await Faq.countDocuments()) === 0) {
  await Faq.insertMany([
    {
      question: 'Which areas do you deliver products to?',
      answer: deliveryFaqAnswer,
      order: 1,
    },
    {
      question: 'Are your products safe for homes with kids and pets?',
      answer:
        'We stock professional and eco-conscious products. Always follow label directions and keep treatments out of reach of children and pets.',
      order: 2,
    },
    {
      question: 'Can I book a service as well as buy products?',
      answer:
        'Yes. Browse Services for treatments, or shop Products for supplies. Our team can guide you to the right option.',
      order: 3,
    },
    {
      question: 'How do payments work?',
      answer:
        'Add items to cart, checkout with your delivery address, then complete payment on our secure payment step. You will receive an order confirmation after payment.',
      order: 4,
    },
  ])
  console.log('Sample FAQs seeded')
}

if ((await Blog.countDocuments()) === 0) {
  await Blog.insertMany(
    blogPosts.map((post) => ({
      ...post,
      isPublished: true,
      metaTitle: post.title,
      metaDescription: post.excerpt,
    })),
  )
  console.log('Sample blogs seeded')
}

console.log('Seed complete')
process.exit(0)
