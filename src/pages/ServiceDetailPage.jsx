import { Link, Navigate, useParams } from 'react-router-dom'
import { Check } from 'lucide-react'
import ContactCTA from '../components/ContactCTA'
import StepIndicator from '../components/services/StepIndicator'
import { pestServices } from '../data/services'
import { getServiceDetail } from '../data/serviceDetails'

const fieldClass =
  'w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-pc-forest-text outline-none transition placeholder:text-pc-muted focus:border-pc-green'

export default function ServiceDetailPage() {
  const { slug } = useParams()
  const service = pestServices.find((s) => s.id === slug)
  const detail = getServiceDetail(slug)

  if (!service || !detail) return <Navigate to="/services" replace />

  return (
    <>
      {/* Hero */}
      <section className="relative bg-pc-forest-deep text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <svg
            className="absolute -right-20 -top-24 h-[400px] w-[400px] opacity-20"
            viewBox="0 0 600 600"
            fill="none"
          >
            <circle cx="300" cy="300" r="250" stroke="#00AD3A" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="180" stroke="#00AD3A" strokeWidth="1.5" />
          </svg>
        </div>
        <div className="relative mx-auto max-w-4xl px-4 pb-24 pt-14 text-center sm:px-6 sm:pb-28 sm:pt-16 lg:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Find the right pest solution
          </h1>
          <p className="mt-3 text-white/85">
            From your home or business, find the right solution for your space.
          </p>
        </div>
        <div className="relative z-10 mx-auto -mb-7 max-w-7xl px-4 sm:px-6 lg:px-8">
          <StepIndicator current={3} />
        </div>
      </section>

      <section className="bg-pc-mint-alt pt-14 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-pc-muted">
            <Link to="/home" className="hover:text-pc-green">
              Home
            </Link>
            <span className="mx-1.5">›</span>
            <Link to="/services" className="hover:text-pc-green">
              Services
            </Link>
            <span className="mx-1.5">›</span>
            <span className="font-medium text-pc-forest-text">{service.title}</span>
          </p>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-pc-forest-text sm:text-4xl">
            {service.title}
          </h2>
          <p className="mt-3 max-w-3xl text-pc-muted">{detail.intro}</p>

          {/* Image + highlight */}
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <div className="overflow-hidden rounded-2xl">
              <img
                src={service.image}
                alt={service.title}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center rounded-2xl border border-pc-green/25 bg-white p-6 sm:p-8">
              <h3 className="text-xl font-extrabold text-pc-green sm:text-2xl">
                {detail.highlightTitle}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-pc-body">
                {detail.highlightText}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-pc-mint-soft px-3 py-1 text-xs font-semibold text-pc-forest-text"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Info + form */}
          <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1fr_0.95fr]">
            <div className="space-y-5">
              <div className="rounded-2xl border border-black/5 bg-white p-6 sm:p-7">
                <h3 className="text-lg font-extrabold text-pc-forest-text">
                  {detail.infoTitle}
                </h3>
                <ul className="mt-4 space-y-3">
                  {detail.infoBullets.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-pc-body"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pc-green" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-pc-green-mid p-6 text-white sm:p-7">
                <h3 className="text-lg font-extrabold">{detail.strategyTitle}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/90">
                  {detail.strategyText}
                </p>
              </div>
            </div>

            {/* Unique form per service */}
            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-7">
              <h3 className="text-xl font-extrabold text-pc-forest-text">
                {detail.formTitle}
              </h3>
              <p className="mt-1 text-sm text-pc-muted">
                Enquire about <span className="font-semibold">{service.title}</span>
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-6 space-y-4"
              >
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-pc-forest-text">
                    Full name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-pc-forest-text">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-pc-forest-text">
                    {detail.formMessageLabel}{' '}
                    <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder={detail.formMessagePlaceholder}
                    className={`${fieldClass} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-pc-green px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-pc-green-dark"
                >
                  {detail.formButton}
                </button>
              </form>
            </div>
          </div>

          {/* Visit + prep */}
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-black/5 bg-white p-6 sm:p-7">
              <h3 className="text-lg font-extrabold text-pc-forest-text">
                {detail.visitTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {detail.visitSteps.map((step, i) => (
                  <li
                    key={step}
                    className="flex gap-3 text-sm leading-relaxed text-pc-body"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pc-mint-soft text-xs font-bold text-pc-green">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-black/5 bg-white p-6 sm:p-7">
              <h3 className="text-lg font-extrabold text-pc-forest-text">
                {detail.prepTitle}
              </h3>
              <ul className="mt-4 space-y-3">
                {detail.prepTips.map((tip) => (
                  <li
                    key={tip}
                    className="flex gap-3 text-sm leading-relaxed text-pc-body"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pc-mint-soft text-pc-green">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
