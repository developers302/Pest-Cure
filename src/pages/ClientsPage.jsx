import { useMemo, useState } from 'react'
import ScrollReveal from '../components/ScrollReveal'
import { clientCategories } from '../data/clients'

const ALL_ID = 'all'

export default function ClientsPage() {
  const [active, setActive] = useState(ALL_ID)

  const tabs = useMemo(
    () => [{ id: ALL_ID, label: 'All Clients' }, ...clientCategories],
    [],
  )

  const category = useMemo(() => {
    if (active === ALL_ID) {
      return {
        id: ALL_ID,
        label: 'All Clients',
        logos: clientCategories.flatMap((c) => c.logos),
      }
    }
    return clientCategories.find((c) => c.id === active) || clientCategories[0]
  }, [active])

  return (
    <>
      <section className="relative bg-pc-forest-deep text-white">
        <div className="relative mx-auto max-w-4xl px-4 py-8 text-center sm:px-6 sm:py-9 lg:px-8">
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-pc-green">
            Our Clients
          </p>
          <h1 className="mt-3 text-[36px] font-extrabold leading-[120%] tracking-[-0.03em] sm:text-[48px] lg:text-[56px]">
            We Safeguard the Spaces Our Partners Count On.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/85 sm:text-lg">
            Trusted across industries — from banking and healthcare to hospitality
            and government.
          </p>
        </div>
      </section>

      <section className="bg-[#F7F9F7] py-6 sm:py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const isActive = tab.id === active
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActive(tab.id)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-pc-green text-white'
                      : 'border border-black/10 bg-white text-pc-forest-text hover:border-pc-green/40'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <div className="mt-8 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-[28px] font-extrabold tracking-[-0.03em] text-pc-forest-text sm:text-[36px]">
                {category.label}
              </h2>
              <p className="mt-2 text-pc-muted">
                {active === ALL_ID
                  ? 'Trusted partners across every sector we serve.'
                  : 'Trusted partners across this sector.'}
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {category.logos.map((item, index) => (
              <ScrollReveal key={`${item.src}-${index}`} delay={(index % 5) * 40} direction="scale">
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
    </>
  )
}
