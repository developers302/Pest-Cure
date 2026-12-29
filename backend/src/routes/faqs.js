import { Router } from 'express'
import mongoose from 'mongoose'
import { Faq } from '../models/Faq.js'
import { FaqCategory } from '../models/FaqCategory.js'
import { protect, adminOnly } from '../middleware/auth.js'

const router = Router()

function slugify(name = '') {
  return String(name)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

async function ensureDefaultCategories() {
  const count = await FaqCategory.countDocuments()
  if (count > 0) return
  await FaqCategory.insertMany([
    { name: 'Products', slug: 'product', order: 1 },
    { name: 'Services', slug: 'service', order: 2 },
    { name: 'Payments', slug: 'payment', order: 3 },
  ])
}

async function resolveParent(parent, currentId = null) {
  if (parent == null || parent === '') return null
  if (typeof parent !== 'string' || !mongoose.isValidObjectId(parent)) {
    throw new Error('Invalid parent category')
  }
  if (currentId && String(parent) === String(currentId)) {
    throw new Error('A category cannot be its own parent')
  }
  const category = await FaqCategory.findById(parent)
  if (!category) throw new Error('Parent category not found')
  if (category.parent) {
    throw new Error('Subcategories must belong to a main category')
  }
  return category
}

async function uniqueSubcategorySlug(base) {
  let slug = base
  let suffix = 2
  while (await FaqCategory.exists({ slug })) {
    slug = `${base}-${suffix}`
    suffix += 1
  }
  return slug
}

async function checkDuplicateSubcategory(name, parent, currentId = null) {
  if (!parent) return
  const siblings = await FaqCategory.find({ parent: parent._id })
  const duplicate = siblings.some(
    (item) =>
      String(item._id) !== String(currentId || '') &&
      item.name.toLowerCase() === name.toLowerCase(),
  )
  if (duplicate) {
    throw new Error(`“${name}” already exists under ${parent.name}`)
  }
}

async function validateFaqCategory(category, subcategory) {
  if (subcategory != null && typeof subcategory !== 'string') {
    throw new Error('Invalid subcategory')
  }
  if (typeof category === 'string' && category) {
    const main = await FaqCategory.findOne({ slug: category })
    if (main?.parent) {
      throw new Error('Select a main category for this FAQ')
    }
  }
  if (!subcategory) return ''
  if (typeof category !== 'string' || !category) {
    throw new Error('Select a category before selecting a subcategory')
  }
  const [main, sub] = await Promise.all([
    FaqCategory.findOne({ slug: category }),
    FaqCategory.findOne({ slug: subcategory }),
  ])
  if (!main || !sub || !sub.parent || String(sub.parent) !== String(main._id)) {
    throw new Error('The selected subcategory does not belong to this category')
  }
  return sub.slug
}

function errorMessage(err) {
  if (err.code === 11000) return 'A category with this name already exists'
  return err.message
}

function normalizeAnswer(value) {
  return String(value || '')
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean)
    .join('\n\n')
}

router.get('/categories', async (_req, res) => {
  try {
    await ensureDefaultCategories()
    const categories = await FaqCategory.find().sort({ order: 1, name: 1 })
    res.json({ categories })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/categories', protect, adminOnly, async (req, res) => {
  try {
    const name = String(req.body.name || '').trim()
    if (!name) return res.status(400).json({ message: 'Category name is required' })
    const parent = await resolveParent(req.body.parent)
    await checkDuplicateSubcategory(name, parent)
    const slug = parent
      ? await uniqueSubcategorySlug(
          `${parent.slug}-${slugify(req.body.slug || name) || 'subcategory'}`,
        )
      : slugify(req.body.slug || name)
    const category = await FaqCategory.create({
      name,
      slug,
      parent: parent?._id || null,
      order: Number(req.body.order) || 0,
    })
    res.status(201).json({ category })
  } catch (err) {
    res.status(400).json({ message: errorMessage(err) })
  }
})

router.put('/categories/:id', protect, adminOnly, async (req, res) => {
  try {
    const existing = await FaqCategory.findById(req.params.id)
    if (!existing) return res.status(404).json({ message: 'Category not found' })

    const updates = {}
    if (req.body.name != null) {
      updates.name = String(req.body.name).trim()
      if (!updates.name) return res.status(400).json({ message: 'Category name is required' })
    }
    if (req.body.order != null) updates.order = Number(req.body.order) || 0

    const parentChanged =
      req.body.parent !== undefined &&
      String(req.body.parent || '') !== String(existing.parent || '')
    let parent = existing.parent ? await FaqCategory.findById(existing.parent) : null

    if (parentChanged) {
      parent = await resolveParent(req.body.parent, existing._id)
      if (parent && (await FaqCategory.exists({ parent: existing._id }))) {
        return res.status(400).json({
          message: 'This category has subcategories and cannot become a subcategory',
        })
      }
      updates.parent = parent?._id || null
    }

    await checkDuplicateSubcategory(updates.name || existing.name, parent, existing._id)

    // Keep existing slugs on rename so linked FAQs retain their category.
    if (req.body.slug != null) updates.slug = slugify(req.body.slug)
    const newSlug = updates.slug ?? existing.slug
    if (!newSlug) return res.status(400).json({ message: 'Category slug is required' })
    if (
      newSlug !== existing.slug &&
      (await FaqCategory.exists({ slug: newSlug, _id: { $ne: existing._id } }))
    ) {
      return res.status(400).json({ message: 'A category with this name already exists' })
    }

    const category = await FaqCategory.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    })

    if (existing.parent) {
      if (parent) {
        await Faq.updateMany(
          { subcategory: existing.slug },
          { $set: { category: parent.slug, subcategory: newSlug } },
        )
      } else {
        await Faq.updateMany(
          { subcategory: existing.slug },
          { $set: { category: newSlug, subcategory: '' } },
        )
      }
    } else if (parent) {
      await Faq.updateMany(
        { category: existing.slug },
        { $set: { category: parent.slug, subcategory: newSlug } },
      )
    } else if (newSlug !== existing.slug) {
      await Faq.updateMany({ category: existing.slug }, { $set: { category: newSlug } })
    }

    res.json({ category })
  } catch (err) {
    res.status(400).json({ message: errorMessage(err) })
  }
})

router.delete('/categories/:id', protect, adminOnly, async (req, res) => {
  try {
    const category = await FaqCategory.findById(req.params.id)
    if (!category) return res.status(404).json({ message: 'Category not found' })

    if (category.parent) {
      await Faq.updateMany(
        { subcategory: category.slug },
        { $set: { subcategory: '' } },
      )
      await category.deleteOne()
    } else {
      await Faq.updateMany(
        { category: category.slug },
        { $set: { category: '', subcategory: '' } },
      )
      await FaqCategory.deleteMany({ parent: category._id })
      await category.deleteOne()
    }
    res.json({ message: 'Category deleted' })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.get('/', async (req, res, next) => {
  if (req.query.all === '1') {
    return protect(req, res, () => adminOnly(req, res, next))
  }
  next()
}, async (req, res) => {
  const filter = req.query.all === '1' ? {} : { isPublished: true }
  if (req.query.category) filter.category = String(req.query.category)
  if (req.query.subcategory) filter.subcategory = String(req.query.subcategory)
  const faqs = await Faq.find(filter).sort({ order: 1, createdAt: -1 })
  res.json({ faqs })
})

router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const subcategory = await validateFaqCategory(req.body.category, req.body.subcategory)
    const answer = normalizeAnswer(req.body.answer)
    if (!answer) return res.status(400).json({ message: 'Answer is required' })
    const faq = await Faq.create({ ...req.body, answer, subcategory })
    res.status(201).json({ faq })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const existing = await Faq.findById(req.params.id)
    if (!existing) return res.status(404).json({ message: 'FAQ not found' })

    const updates = { ...req.body }
    if (updates.answer !== undefined) {
      updates.answer = normalizeAnswer(updates.answer)
      if (!updates.answer) return res.status(400).json({ message: 'Answer is required' })
    }
    const category = updates.category !== undefined ? updates.category : existing.category
    const categoryChanged = category !== existing.category

    if (categoryChanged || updates.subcategory !== undefined) {
      const subcategory =
        updates.subcategory !== undefined
          ? updates.subcategory
          : categoryChanged
            ? ''
            : existing.subcategory
      updates.subcategory = await validateFaqCategory(category, subcategory)
    }

    const faq = await Faq.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    })
    if (!faq) return res.status(404).json({ message: 'FAQ not found' })
    res.json({ faq })
  } catch (err) {
    res.status(400).json({ message: err.message })
  }
})

router.delete('/:id', protect, adminOnly, async (req, res) => {
  const faq = await Faq.findByIdAndDelete(req.params.id)
  if (!faq) return res.status(404).json({ message: 'FAQ not found' })
  res.json({ message: 'FAQ deleted' })
})

export default router
