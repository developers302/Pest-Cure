
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Check } from 'lucide-react'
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
  wizard = null,
  children,
}) {
  const navigate = useNavigate()
  const tags = highlightTags.length
    ? highlightTags
    : sectors.slice(0, 4)

  const onStepClick = (id) => {
    if (id === 3) return // already on a service detail
    if (id === 1) {
      navigate('/services', {
        state: { restore: true, step: 1, space: null, spaceType: null },
      })
      return
    }
    // Type — return to the same space's property types (Flat / Villa / …)
    if (wizard?.space) {
      navigate('/services', {
        state: {
          restore: true,
          step: 2,
          space: wizard.space,
          spaceType: null,
        },
      })
      return
    }
    navigate('/services', { state: { restore: true, step: 1 } })
  }

  return (
    <>
      {/* PAGE HEADER */}
      <section className="relative z-20 isolate min-h-[160px] overflow-hidden bg-pc-forest-deep text-white sm:min-h-[200px] lg:min-h-[260px]">
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          {image ? (
            <img
              src={image}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          ) : null}
          <div className="absolute inset-0 bg-pc-forest-deep/55" />
        </div>

        <div className="relative mx-auto flex min-h-[160px] max-w-4xl flex-col items-center justify-center px-4 py-8 text-center sm:min-h-[200px] sm:px-6 sm:py-10 lg:min-h-[260px] lg:px-8 lg:py-12">
          {breadcrumbs?.length > 1 ? (
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-pc-green">
              {breadcrumbs
                .slice(0, -1)
                .map((c) => c.label)
                .filter(Boolean)
                .join(' · ')}
            </p>
          ) : null}
          <h1 className="text-[28px] font-extrabold leading-[120%] tracking-[-0.03em] capitalize sm:text-[40px] lg:text-[48px]">
            {title || 'Find The Right Pest Solution'}
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/85 sm:mt-3 sm:text-base">
            From your home or business, find the right solution for your space.
          </p>
        </div>
      </section>

      {/* Sits on the green / light section line — never clipped */}
      <div className="relative z-30 -mt-6 flex justify-center px-4 sm:-mt-7 sm:px-6 lg:px-8">
        <div className="w-full max-w-xl">
          <StepIndicator current={3} onStepClick={onStepClick} />
        </div>
      </div>

      {/* SERVICE DETAILS */}
      <section className="relative z-0 bg-pc-mint-alt pb-8 pt-6 sm:pb-10 sm:pt-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* BACK LINK */}
          <Link
            to={backTo}
            className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-pc-green transition hover:text-pc-green-dark"
          >
            <ArrowLeft className="h-4 w-4" />
            {backLabel}
          </Link>

          {/* BREADCRUMBS */}
          <p className="text-sm text-pc-muted">
            {breadcrumbs.map((crumb, i) => (
              <span key={`${crumb.label}-${i}`}>
                {i > 0 ? (
                  <span className="mx-1.5">/</span>
                ) : null}

                {crumb.to ? (
                  <Link
                    to={crumb.to}
                    className="hover:text-pc-green"
                  >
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

          {/* PAGE TITLE */}
          <h2 className="pc-heading mt-4 capitalize">{title}</h2>

          <p className="pc-sub max-w-5xl text-pretty sm:whitespace-normal">
            {detail.intro}
          </p>

          {notes ? (
            <p className="mt-2 max-w-5xl text-sm text-pretty text-pc-muted">
              {notes}
            </p>
          ) : null}

          {/* TWO-COLUMN LAYOUT */}
          <div className="mt-8 grid grid-cols-1 items-start gap-5 lg:grid-cols-2">

            {/* LEFT COLUMN */}
            <div className="min-w-0 space-y-5">

              {/* IMAGE */}
              <div className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  className="block aspect-[16/9] w-full object-cover object-center"
                />
              </div>

              {/* THE PROBLEM */}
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

                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              {/* OUR SOLUTION */}
              <div className="rounded-2xl bg-pc-green-mid p-6 text-white sm:p-7">
                <h3 className="text-lg font-extrabold">
                  {detail.strategyTitle}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/90">
                  {detail.strategyText}
                </p>
              </div>

              {/* WHAT HAPPENS DURING A VISIT */}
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

                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* PRODUCTS */}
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

            {/* RIGHT COLUMN */}
            <div className="min-w-0 space-y-5">

              {/* HIGHLIGHT CONTENT */}
              <div className="group flex flex-col justify-center rounded-2xl border border-black/5 bg-white p-6 shadow-sm transition hover:border-pc-green hover:bg-pc-green hover:shadow-lg sm:p-8">
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-pc-mint-soft px-3 py-1 text-xs font-semibold text-pc-forest-text transition group-hover:bg-white/20 group-hover:text-white"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="mt-5 text-xl font-extrabold capitalize text-pc-green transition group-hover:text-white sm:text-2xl">
                  {detail.highlightTitle}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-pretty text-pc-body transition group-hover:text-white/90">
                  {detail.highlightText}
                </p>
              </div>

              {/* ENQUIRY FORM */}
              <ServiceEnquiryForm
                detail={detail}
                serviceTitle={title}
              />

              {/* PREPARATION TIPS */}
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
                        <Check
                          className="h-3 w-3"
                          strokeWidth={3}
                        />
                      </span>

                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* ADDITIONAL CONTENT */}
          {children}
        </div>
      </section>

      {/* CONTACT CTA */}
    </>
  )
}
