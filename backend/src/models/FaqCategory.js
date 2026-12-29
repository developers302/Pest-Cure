import mongoose from 'mongoose'

const faqCategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, unique: true },
    parent: { type: mongoose.Schema.Types.ObjectId, ref: 'FaqCategory', default: null },
    order: { type: Number, default: 0 },
  },
  { timestamps: true },
)

export const FaqCategory = mongoose.model('FaqCategory', faqCategorySchema)
