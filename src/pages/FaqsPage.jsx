import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { api } from '../lib/api'

const filters = [
  { id: 'all', label: 'All' },
  { id: 'delivery', label: 'Delivery' },
  { id: 'product', label: 'Products' },
  { id: 'service', label: 'Services' },
  { id: 'payment', label: 'Payments' },
]

function matchesFilter(faq, filter) {
  if (filter === 'all') return true
  const blob = `${faq.question} ${faq.answer}`.toLowerCase()
  if (filter === 'delivery') return /deliver|pincode|km|ncr/.test(blob)
  if (filter === 'product') return /product|stock|safe/.test(blob)
  if (filter === 'service') return /service|treatment|book/.test(blob)
  if (filter === 'payment') return /pay|order|cart/.test(blob)
  return true
}

export default function FaqsPage() {
  const [faqs, setFaqs] = useState([])
  const [openId, setOpenId] = useState(null)
  const [error, setError] = useState('')
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    api('/faqs')
      .then((data) => {
        setFaqs(data.faqs || [])
        if (data.faqs?.[0]) setOpenId(data.faqs[0]._id)
      })
      .catch((err) => setError(err.message))
  }, [])

  const list = useMemo(() => {
    const query = q.trim().toLowerCase()
    const filtered = faqs.filter((faq) => matchesFilter(faq, filter))
    if (!query) return filtered
    const hits = []
    filtered.forEach((faq) => {
      const blob = `${faq.question} ${faq.answer}`.toLowerCase()
      if (blob.includes(query)) hits.push(faq)
    })
    return hits
  }, [faqs, q, filter])

  return (
    <div className="bg-[#F7F9F7]">
      <section className="bg-pc-forest-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 text-center sm:px-6 sm:py-10 lg:px-8">
          <p className="pc-eyebrow-light">Help</p>
          <h1 className="pc-heading-light mt-2 text-[28px] sm:text-[40px] lg:text-[52px]">FAQs</h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/85">
            Answers about delivery, products and how Pestcure works.
          </p>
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
          {filters.map((item) => (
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
