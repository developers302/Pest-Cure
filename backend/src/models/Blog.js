import mongoose from 'mongoose'

const blockSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['paragraph', 'image', 'bullets', 'quote'],
      default: 'paragraph',
    },
    html: { type: String, default: '' },
    image: { type: String, default: '' },
    caption: { type: String, default: '' },
    items: [{ type: String }],
  },
  { _id: false },
)

const sectionSchema = new mongoose.Schema(
  {
    id: { type: String, default: '' },
    heading: { type: String, default: '' },
    paragraphs: [{ type: String }],
    bullets: [{ type: String }],
    pullQuote: { type: String, default: '' },
    blocks: { type: [blockSchema], default: [] },
  },
  { _id: false },
)

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    excerpt: { type: String, default: '' },
    category: { type: String, default: 'general' },
    categoryLabel: { type: String, default: 'Prevention' },
    date: { type: String, default: '' },
    readTime: { type: String, default: '5 min read' },
    author: { type: String, default: 'Pest Cure Technical Team' },
    image: { type: String, default: '' },
    heroImage: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    isPublished: { type: Boolean, default: true },
    metaTitle: { type: String, default: '' },
    metaDescription: { type: String, default: '' },
    sections: { type: [sectionSchema], default: [] },
  },
  { timestamps: true },
)

export const Blog = mongoose.model('Blog', blogSchema)
