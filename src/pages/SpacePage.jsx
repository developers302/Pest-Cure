import { Link, Navigate, useParams } from 'react-router-dom'
import { Check, TriangleAlert } from 'lucide-react'
import { getIndustry } from '../data/content'
import { clientCategories } from '../data/clients'
import ScrollReveal from '../components/ScrollReveal'

export default function SpacePage() {
  const { slug } = useParams()
  const space = getIndustry(slug)
  if (!space) return <Navigate to="/home" replace />
  if (space.slug !== slug) return <Navigate to={`/spaces/${space.slug}`} replace />

  const category =
    clientCategories.find((c) => c.id === space.clientCategory) ||
    clientCategories.find((c) =>
      c.label.toLowerCase().includes(
        (space.clientCategory || '').split('-')[0] || '',
      ),
    )
  const heroImage = space.detailImage || space.image
  const solutions = space.solutions || []

  return (
    <div className="bg-[#F7F6F2]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-neutral-900/65" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-pc-green">
              Space Solutions
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              {space.name}
            </h1>
            {space.subtitle ? (
              <p className="mt-3 max-w-2xl text-sm font-medium text-pc-green sm:text-base">
                {space.subtitle}
              </p>
            ) : null}
            <p className="mt-4 max-w-xl text-white/85">
              Common problems we see in this space, and the Pest Cure solutions
              we deliver.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-2 lg:px-8">
        <ScrollReveal direction="left">
          <article className="h-full rounded-3xl border border-red-100 bg-white p-6 sm:p-8">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-red-600">
              <TriangleAlert className="h-4 w-4 shrink-0" strokeWidth={2.5} />
              Common problems
            </p>
            <p className="mt-3 text-lg leading-relaxed text-pc-forest-text">
              {space.problem}
            </p>
          </article>
        </ScrollReveal>
        <ScrollReveal direction="right" delay={80}>
          <article className="h-full rounded-3xl border border-black/5 bg-white p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wide text-pc-green">
              Pest Cure solutions
            </p>
            {solutions.length ? (
              <ul className="mt-4 space-y-3">
                {solutions.map((item) => (
                  <li
                    key={item}
                    className="flex gap-2.5 text-base leading-relaxed text-pc-forest-text"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pc-mint-soft text-pc-green">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : space.solution ? (
              <p className="mt-3 text-lg leading-relaxed text-pc-forest-text">
                {space.solution}
              </p>
            ) : null}
            <Link
              to="/contact"
              className="mt-6 inline-flex rounded-full bg-pc-green px-6 py-3 text-sm font-semibold text-white hover:bg-pc-green-dark"
            >
              Talk to our team
            </Link>
          </article>
        </ScrollReveal>
      </section>

      {category ? (
        <section className="bg-[#F7F9F7] py-6 sm:py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-pc-green">
                Client category
              </p>
              <h2 className="mt-2 text-[28px] font-extrabold tracking-[-0.03em] text-pc-forest-text sm:text-[36px]">
                {category.label}
              </h2>
              <p className="mt-2 text-pc-muted">
                Trusted partners in {category.label}.
              </p>
            </ScrollReveal>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {category.logos.map((item, index) => (
                <ScrollReveal key={item.src} delay={(index % 5) * 40} direction="scale">
                  <div
                    className="flex aspect-[5/3] items-center justify-center rounded-2xl border border-black/5 bg-white p-4 shadow-sm"
                    title={item.name}
                  >
                    <img
                      src={item.src}
                      alt={item.name}
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                    />
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  )
}
