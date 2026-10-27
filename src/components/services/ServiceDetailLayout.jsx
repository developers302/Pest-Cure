import { Link } from 'react-router-dom'
import { ArrowLeft, Check } from 'lucide-react'
import ContactCTA from '../ContactCTA'
import StepIndicator from './StepIndicator'
import ServiceEnquiryForm from './ServiceEnquiryForm'

export default function ServiceDetailLayout({
  title,
  image,
  sectors = [],
  detail,
  breadcrumbs = [],
  backTo = '/services',
  backLabel = 'Back',
  highlightTags = [],
  notes,
  children,
}) {
  const tags = highlightTags.length ? highlightTags : sectors.slice(0, 4)

  return (
    <>
      <section className="relative bg-pc-forest-deep text-white">
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden
        >
          <svg
            className="absolute -right-20 -top-24 h-[400px] w-[400px] opacity-20"
            viewBox="0 0 600 600"
            fill="none"
          >
            <circle
              cx="300"
              cy="300"
              r="250"
              stroke="#00AD3A"
              strokeWidth="1.5"
            />
            <circle
              cx="300"
              cy="300"
              r="180"
              stroke="#00AD3A"
              strokeWidth="1.5"
            />
          </svg>
        </div>
        <div className="relative mx-auto max-w-4xl px-4 pb-24 pt-14 text-center sm:px-6 sm:pb-28 sm:pt-16 lg:px-8">
          <h1 className="text-[36px] font-extrabold leading-[120%] tracking-[-0.03em] sm:text-[48px] lg:text-[56px]">
            Find the right pest solution
          </h1>
          <p className="mt-3 text-base leading-relaxed text-white/85 sm:text-lg">
            From your home or business, find the right solution for your space.
          </p>
        </div>
        <div className="relative z-10 mx-auto -mb-7 max-w-7xl px-4 sm:px-6 lg:px-8">
          <StepIndicator current={3} />
        </div>
      </section>

      <section className="bg-pc-mint-alt pt-14 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to={backTo}
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pc-green transition hover:text-pc-green-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </Link>

          <p className="text-sm text-pc-muted">
            {breadcrumbs.map((crumb, i) => (
              <span key={`${crumb.label}-${i}`}>
                {i > 0 ? <span className="mx-1.5">/</span> : null}
                {crumb.to ? (
                  <Link to={crumb.to} className="hover:text-pc-green">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="font-medium text-pc-forest-text">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </p>

          <h2 className="pc-heading mt-4">{title}</h2>
          <p className="pc-sub max-w-3xl">{detail.intro}</p>
          {notes ? (
            <p className="mt-2 max-w-3xl text-sm text-pc-muted">{notes}</p>
          ) : null}

          <div className="mt-8 overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm lg:grid lg:grid-cols-[1.15fr_0.85fr]">
            <div className="overflow-hidden">
              <img
                src={image}
                alt={title}
                className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto lg:min-h-[280px]"
              />
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-8">
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-pc-mint-soft px-3 py-1 text-xs font-semibold text-pc-forest-text"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-pc-green sm:text-2xl">
                {detail.highlightTitle}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-pc-body">
                {detail.highlightText}
              </p>
            </div>
          </div>

          <div className="mt-5 grid items-start gap-5 lg:grid-cols-[1fr_0.95fr]">
            <div className="space-y-5">
              <div className="rounded-2xl border border-black/5 bg-white p-6 sm:p-7">
                <h3 className="text-lg font-extrabold text-pc-forest-text">
                  {detail.infoTitle}
                </h3>
                {detail.infoBullets?.length ? (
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
                ) : null}
              </div>

              <div className="rounded-2xl bg-pc-green-mid p-6 text-white sm:p-7">
                <h3 className="text-lg font-extrabold">{detail.strategyTitle}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/90">
                  {detail.strategyText}
                </p>
              </div>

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
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pc-mint-soft text-xs font-bold text-pc-green">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>

              {detail.products?.length ? (
                <div className="rounded-2xl border border-black/5 bg-white p-6 sm:p-7">
                  <h3 className="text-lg font-extrabold text-pc-forest-text">
                    Products we use
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {detail.products.map((product) => (
                      <span
                        key={product}
                        className="rounded-full bg-[#EEF1EE] px-3 py-1.5 text-xs font-semibold text-pc-forest-text"
                      >
                        {product}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="space-y-5 lg:sticky lg:top-28">
              <ServiceEnquiryForm detail={detail} serviceTitle={title} />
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

          {children}
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
