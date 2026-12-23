import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowDown, Check, TriangleAlert } from 'lucide-react'
import BannerHeading, { BannerSub } from '../components/BannerHeading'
import ClientLogo from '../components/ClientLogo'
import ScrollReveal from '../components/ScrollReveal'
import { getIndustry } from '../data/content'
import { clientCategories } from '../data/clients'

export default function SpacePage() {
  const { slug } = useParams()
  const space = getIndustry(slug)
  if (!space) return <Navigate to="/home" replace />
  if (space.slug !== slug) return <Navigate to={`/spaces/${space.slug}`} replace />

  const category =
    clientCategories.find((c) => c.id === space.clientCategory) || null
  const clientTitle = space.clientLabel || category?.label || 'Our Clients'
  const logos = category?.logos || []
  const heroImage = space.detailImage || space.image
  const solutions = space.solutions || []
  const problems = space.problems?.length
    ? space.problems
    : space.problem
      ? [space.problem]
      : []

  const scrollToCards = () => {
    document
      .getElementById('space-challenge-cards')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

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
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-pc-green sm:text-base">
              Space Solutions
            </p>
            <BannerHeading text={space.name} className="mt-3" />
            {space.subtitle ? (
              <BannerSub className="text-pc-green">{space.subtitle}</BannerSub>
            ) : null}
          </ScrollReveal>
        </div>
      </section>

      <section
        id="space-challenges"
        className="mx-auto max-w-7xl scroll-mt-28 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      >
        <ScrollReveal>
          <h2 className="pc-heading mx-auto max-w-full text-center text-[clamp(1.05rem,2.05vw,1.75rem)] xl:whitespace-nowrap">

          The common Problems we see & the pest control Solutions we provide 
          </h2>
        </ScrollReveal>

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={scrollToCards}
            aria-label="Show common pest challenges and solutions"
            className="relative flex h-9 w-9 items-center justify-center"
          >
            <span
              className="absolute h-5 w-5 rounded-full bg-[#00AD3A]/50 blur-lg animate-pulse"
              aria-hidden
            />
            <span
              className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full border border-white/90 bg-gradient-to-b from-[#C9A84B] to-white shadow-[0_0_10px_rgba(0,173,58,0.55)] animate-[arrowFloat_1.4s_ease-in-out_infinite]"
            >
              <ArrowDown className="h-4 w-4 text-black" strokeWidth={3} />
            </span>
            <style>{`
              @keyframes arrowFloat {
                0%, 100% { transform: translateY(0); opacity: 1; }
                50% { transform: translateY(4px); opacity: 0.65; }
              }
            `}</style>
          </button>
        </div>

        <div id="space-challenge-cards" className="mt-6 grid scroll-mt-28 gap-4 lg:grid-cols-2">
          <ScrollReveal direction="left">
            <article className="h-full rounded-3xl border border-red-100 bg-white p-6 sm:p-8">
              <p className="text-sm font-bold uppercase tracking-wide text-red-600 sm:text-base">
                Common problems
              </p>
              {problems.length ? (
                <ul className="mt-4 space-y-3">
                  {problems.map((item) => (
                    <li
                      key={item}
                      className="flex gap-2.5 text-base leading-relaxed text-pc-forest-text"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600">
                        <TriangleAlert className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                      <span>{item}</span>
                      
                    </li>

                  ))}
                </ul>
              ) : null}
              <Link
  to="/contact"
  className="mt-6 inline-flex items-center gap-2 rounded-full bg-pc-green px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-pc-green-dark hover:shadow-lg animate-pulse"
>
Are you also facing the same problem? Contact us Now! 
  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
    →
  </span>
</Link>
            </article>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={80}>
            <article className="h-full rounded-3xl border border-black/5 bg-white p-6 sm:p-8">
              <p className="text-sm font-bold uppercase tracking-wide text-pc-#0B6B3A sm:text-base">
                Pest Cure® solutions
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
              {/* <Link
                to="/contact"
                className="mt-6 inline-flex rounded-full bg-pc-green px-6 py-3 text-sm font-semibold text-white hover:bg-pc-green-dark"
              >
                Talk to our team
              </Link> */}
            </article>
          </ScrollReveal>
        </div>
      </section>

      {logos.length ? (
        <section className="bg-[#F7F9F7] py-6 sm:py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <p className="pc-eyebrow">
                Our Valuable Clients
              </p>
              <h2 className="mt-2 text-[32px] font-extrabold tracking-[-0.03em] text-pc-forest-text sm:text-[40px]">
              Trusted partners we serve in this industry
              </h2>
              {/* <p className="mt-2 text-pc-muted">
                Trusted partners we serve in this space.
              </p> */}
            </ScrollReveal>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {logos.map((item, index) => (
                <ScrollReveal key={item.src} delay={(index % 5) * 40} direction="scale">
                  <ClientLogo src={item.src} name={item.name} />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  )
}
