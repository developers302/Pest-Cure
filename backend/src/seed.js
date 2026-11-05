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
const password = process.env.ADMIN_PASSWORD || 'pestcure@123'

let admin = await User.findOne({ email })
if (!admin) {
  admin = await User.create({
    name: 'Pestcure Admin',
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

if ((await Product.countDocuments()) === 0) {
  await Product.insertMany([
    {
      name: 'Eco Gel Cockroach Bait',
      slug: 'eco-gel-cockroach-bait',
      shortDescription: 'Targeted gel bait for kitchens and cabinets.',
      description:
        'Professional-grade cockroach gel bait for homes and commercial kitchens. Apply in cracks and crevices for lasting control.',
      price: 499,
      compareAtPrice: 649,
      category: 'Cockroach Control',
      image: '/home/eco-friendly-pest-control.png',
      stock: 50,
      features: ['Low odour', 'Kitchen safe when used as directed', 'Long residual'],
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
      shortDescription: 'Tamper-resistant stations with bait.',
      description:
        'Complete rodent station kit for homes, warehouses and societies. Place along walls and entry points.',
      price: 899,
      compareAtPrice: 1099,
      category: 'Rodent Control',
      image: '/home/rat-management.png',
      stock: 40,
      features: ['Tamper resistant', 'Reusable stations', 'Indoor / outdoor'],
    },
    {
      name: 'Invisible Grill Starter Pack',
      slug: 'invisible-grill-starter-pack',
      shortDescription: 'Near-invisible balcony safety grill kit.',
      description:
        'Starter pack components for invisible grill installation on windows and balconies. Professional fitting recommended.',
      price: 2499,
      compareAtPrice: 2999,
      category: 'Safety',
      image: '/home/invisible-grill.png',
      stock: 20,
      features: ['Near invisible', 'Child & pet safety', 'Rust resistant'],
    },
  ])
  console.log('Sample products seeded')
}

if ((await Review.countDocuments()) === 0) {
  await Review.insertMany([
    {
      name: 'Anita Sharma',
      role: 'Homeowner',
      rating: 5,
      location: 'Subhash Nagar, Delhi',
      comment:
        'Pestcure handled our termite issue carefully and explained every step. The team was on time and professional.',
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
