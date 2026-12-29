import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import BannerHeading, { BannerSub } from '../components/BannerHeading'
import ScrollReveal from '../components/ScrollReveal'
import { api } from '../lib/api'
import { splitFaqAnswer } from '../lib/faqAnswer'

export default function FaqsPage() {
  const [faqs, setFaqs] = useState([])
  const [categories, setCategories] = useState([])
  const [openId, setOpenId] = useState(null)
  const [error, setError] = useState('')
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')
  const [subFilter, setSubFilter] = useState('all')

  useEffect(() => {
    Promise.all([api('/faqs'), api('/faqs/categories')])
      .then(([faqData, catData]) => {
        setFaqs(faqData.faqs || [])
        setCategories(catData.categories || [])
        if (faqData.faqs?.[0]) setOpenId(faqData.faqs[0]._id)
      })
      .catch((err) => setError(err.message))
  }, [])

  const mainCategories = useMemo(() => categories.filter((c) => !c.parent), [categories])

  const tabs = useMemo(
    () => [{ id: 'all', label: 'All' }, ...mainCategories.map((c) => ({ id: c.slug, label: c.name }))],
    [mainCategories],
  )

  const selectedCategory = mainCategories.find((c) => c.slug === filter)
  const subcategories = useMemo(
    () =>
      selectedCategory
        ? categories.filter((c) => c.parent === selectedCategory._id)
        : [],
    [categories, selectedCategory],
  )

  const list = useMemo(() => {
    const query = q.trim().toLowerCase()
    const filtered =
      filter === 'all'
        ? faqs
        : faqs.filter(
            (faq) =>
              String(faq.category || '') === filter &&
              (subFilter === 'all' || String(faq.subcategory || '') === subFilter),
          )
    if (!query) return filtered
    return filtered.filter((faq) => {
      const subcategory = categories.find((c) => c.slug === faq.subcategory)?.name || ''
      const blob = `${faq.question} ${faq.answer} ${subcategory}`.toLowerCase()
      return blob.includes(query)
    })
  }, [faqs, q, filter, subFilter, categories])

  return (
    <div className="bg-[#F7F9F7]">
      <section className="bg-pc-forest-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 text-center sm:px-6 sm:py-10 lg:px-8">
          <p className="pc-eyebrow-light">Help</p>
          <BannerHeading text="FAQs" align="center" className="mt-2" />
          <BannerSub align="center">
            Answers about products, services and how Pest Cure® works
          </BannerSub>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-pc-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search FAQs…"
            className="w-full rounded-full border border-black/10 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-pc-green"
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setFilter(item.id)
                setSubFilter('all')
              }}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${
                filter === item.id
                  ? 'bg-pc-green text-white'
                  : 'bg-white text-pc-forest-text'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {subcategories.length > 0 ? (
          <div
            className="mt-3 flex flex-wrap gap-2"
            role="group"
            aria-label={`${selectedCategory.name} subcategories`}
          >
            {[
              { id: 'all', label: `All ${selectedCategory.name}` },
              ...subcategories.map((sub) => ({ id: sub.slug, label: sub.name })),
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={subFilter === item.id}
                onClick={() => setSubFilter(item.id)}
                className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${
                  subFilter === item.id
                    ? 'border-pc-green bg-pc-mint text-pc-green'
                    : 'border-black/10 bg-white text-pc-forest-text'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        ) : null}

        {error ? <p className="mt-4 text-red-600">{error}</p> : null}
        <div className="mt-6 space-y-3">
          {list.map((faq, index) => {
            const open = openId === faq._id
            return (
              <ScrollReveal key={faq._id} delay={Math.min(index, 8) * 40}>
                <div className="overflow-hidden rounded-2xl border border-black/5 bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : faq._id)}
                    className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                  >
                    <span>
                      {faq.subcategory &&
                      categories.some((c) => c.slug === faq.subcategory) ? (
                        <span className="mb-1 block text-xs font-semibold text-pc-green">
                          {filter === 'all' ? (
                            <>
                              {categories.find((c) => c.slug === faq.category)?.name ||
                                faq.category}{' '}
                              ›{' '}
                            </>
                          ) : null}
                          {categories.find((c) => c.slug === faq.subcategory).name}
                        </span>
                      ) : null}
                      <span className="font-bold text-pc-forest-text">{faq.question}</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-pc-green transition ${open ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {open ? (
                    <div className="space-y-3 border-t border-black/5 px-5 py-4 text-sm leading-relaxed text-pc-body">
                      {splitFaqAnswer(faq.answer).map((paragraph) => (
                        <p key={paragraph.slice(0, 48)} className="whitespace-pre-line">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  ) : null}
                </div>
              </ScrollReveal>
            )
          })}
        </div>
        {!error && !list.length ? (
          <p className="mt-6 text-center text-pc-muted">No FAQs match this search.</p>
        ) : null}
      </section>
    </div>
  )
}
