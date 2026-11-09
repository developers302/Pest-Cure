import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { getIndustry } from '../data/content'
import { clientCategories } from '../data/clients'
import ScrollReveal from '../components/ScrollReveal'

export default function SpacePage() {
  const { slug } = useParams()
  const space = getIndustry(slug)
  if (!space) return <Navigate to="/home" replace />

  const category = clientCategories.find((c) => c.id === space.clientCategory)
  const heroImage = space.detailImage || space.image

  return (
    <div className="bg-[#F7F6F2]">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt=""
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-pc-forest-deep/72" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-pc-green">
              {space.name}
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Care built for this space.
            </h1>
            <p className="mt-4 max-w-xl text-white/85">
              The problem we see most often, the services we deliver here, and the clients we already serve in this category.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-2 lg:px-8">
        <ScrollReveal direction="left">
          <article className="h-full rounded-3xl border border-black/5 bg-white p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wide text-pc-green">
              The problem
            </p>
            <p className="mt-3 text-lg leading-relaxed text-pc-forest-text">
              {space.problem}
            </p>
          </article>
        </ScrollReveal>
        <ScrollReveal direction="right" delay={80}>
          <article className="h-full rounded-3xl border border-black/5 bg-white p-6 sm:p-8">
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
        </ScrollReveal>
      </section>

      {space.services?.length ? (
        <section className="bg-white py-6 sm:py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-pc-green">
                Services we deliver
              </p>
              <h2 className="mt-2 text-[28px] font-extrabold tracking-[-0.03em] text-pc-forest-text sm:text-[36px]">
                What we can do in {space.name}
              </h2>
              <p className="mt-2 max-w-2xl text-pc-muted">
                These are the treatments and programmes we commonly run for this kind of space.
              </p>
            </ScrollReveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {space.services.map((service, index) => (
                <ScrollReveal key={service.title} delay={index * 70}>
                  <Link
                    to={service.href}
                    className="group flex h-full flex-col rounded-2xl border border-black/5 bg-[#F7F9F7] p-5 transition hover:-translate-y-1 hover:border-pc-green/40 hover:bg-white hover:shadow-md"
                  >
                    <h3 className="text-lg font-bold text-pc-forest-text group-hover:text-pc-green">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm text-pc-muted">
                      {service.desc}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-pc-green">
                      View service
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}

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
                {category.logos.length} clients in {category.label}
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
