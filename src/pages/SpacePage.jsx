import { Link, Navigate, useParams } from 'react-router-dom'
import { getIndustry } from '../data/content'
import { clientCategories } from '../data/clients'

export default function SpacePage() {
  const { slug } = useParams()
  const space = getIndustry(slug)
  if (!space) return <Navigate to="/home" replace />

  const category = clientCategories.find((c) => c.id === space.clientCategory)

  return (
    <div className="bg-[#F7F6F2]">
      <section className="border-b border-black/5 bg-[#F3F1EC]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-pc-green">
              {space.name}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-[#303030] sm:text-5xl">
              Care built for this space.
            </h1>
            <p className="mt-4 max-w-xl text-pc-muted">
              The problem we see most often, how we handle it, and the clients we already serve in this category.
            </p>
          </div>
          <img
            src={space.image}
            alt={space.name}
            className="aspect-[16/10] w-full rounded-3xl object-cover"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
        <article className="rounded-3xl border border-black/5 bg-white p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-wide text-pc-green">
            The problem
          </p>
          <p className="mt-3 text-lg leading-relaxed text-pc-forest-text">
            {space.problem}
          </p>
        </article>
        <article className="rounded-3xl border border-black/5 bg-white p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-wide text-pc-green">
            Our solution
          </p>
          <p className="mt-3 text-lg leading-relaxed text-pc-forest-text">
            {space.solution}
          </p>
          <Link
            to="/contact"
            className="mt-6 inline-flex rounded-full bg-pc-green px-6 py-3 text-sm font-semibold text-white hover:bg-pc-green-dark"
          >
            Talk to our team
          </Link>
        </article>
      </section>

      {category ? (
        <section className="bg-[#F7F9F7] py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-pc-green">
              Client category
            </p>
            <h2 className="mt-2 text-[28px] font-extrabold tracking-[-0.03em] text-pc-forest-text sm:text-[36px]">
              {category.label}
            </h2>
            <p className="mt-2 text-pc-muted">
              {category.logos.length} clients in {category.label}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {category.logos.map((item) => (
                <div
                  key={item.src}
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
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  )
}
