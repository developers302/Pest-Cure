import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import BannerHeading, { BannerSub } from '../components/BannerHeading'
import ScrollReveal from '../components/ScrollReveal'
import { api } from '../lib/api'

export default function FaqsPage() {
  const [faqs, setFaqs] = useState([])
  const [categories, setCategories] = useState([])
  const [openId, setOpenId] = useState(null)
  const [error, setError] = useState('')
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    Promise.all([api('/faqs'), api('/faqs/categories')])
      .then(([faqData, catData]) => {
        setFaqs(faqData.faqs || [])
        setCategories(catData.categories || [])
        if (faqData.faqs?.[0]) setOpenId(faqData.faqs[0]._id)
      })
      .catch((err) => setError(err.message))
  }, [])

  const tabs = useMemo(
    () => [{ id: 'all', label: 'All' }, ...categories.map((c) => ({ id: c.slug, label: c.name }))],
    [categories],
  )

  const list = useMemo(() => {
    const query = q.trim().toLowerCase()
    const filtered =
      filter === 'all'
        ? faqs
        : faqs.filter((faq) => String(faq.category || '') === filter)
    if (!query) return filtered
    return filtered.filter((faq) => {
      const blob = `${faq.question} ${faq.answer}`.toLowerCase()
      return blob.includes(query)
    })
  }, [faqs, q, filter])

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

      <section className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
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
              onClick={() => setFilter(item.id)}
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
                    <span className="font-bold text-pc-forest-text">{faq.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-pc-green transition ${open ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {open ? (
                    <p className="border-t border-black/5 px-5 py-4 text-sm leading-relaxed text-pc-body">
                      {faq.answer}
                    </p>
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
