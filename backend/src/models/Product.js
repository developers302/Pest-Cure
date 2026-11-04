import mongoose from 'mongoose'

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, default: '' },
    shortDescription: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    compareAtPrice: { type: Number, default: 0 },
    image: { type: String, default: '' },
    images: [{ type: String }],
    category: { type: String, default: 'General' },
    stock: { type: Number, default: 100 },
    isActive: { type: Boolean, default: true },
    features: [{ type: String }],
  },
  { timestamps: true },
)

export const Product = mongoose.model('Product', productSchema)
