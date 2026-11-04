import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { api } from '../lib/api'

export default function FaqsPage() {
  const [faqs, setFaqs] = useState([])
  const [openId, setOpenId] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api('/faqs')
      .then((data) => {
        setFaqs(data.faqs || [])
        if (data.faqs?.[0]) setOpenId(data.faqs[0]._id)
      })
      .catch((err) => setError(err.message))
  }, [])

  return (
    <div className="bg-[#F7F9F7]">
      <section className="bg-pc-forest-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8">
          <p className="pc-eyebrow-light">Help</p>
          <h1 className="pc-heading-light mt-2">FAQs</h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/85">
            Answers about delivery, products and how Pestcure works.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        {error ? <p className="text-red-600">{error}</p> : null}
        <div className="space-y-3">
          {faqs.map((faq) => {
            const open = openId === faq._id
            return (
              <div
                key={faq._id}
                className="overflow-hidden rounded-2xl border border-black/5 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : faq._id)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                >
                  <span className="font-bold text-pc-forest-text">
                    {faq.question}
                  </span>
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
            )
          })}
        </div>
      </section>
    </div>
  )
}
