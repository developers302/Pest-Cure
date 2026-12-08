import { useMemo, useState } from 'react'
import { X } from 'lucide-react'
import ScrollReveal from '../components/ScrollReveal'
import { certificates } from '../data/certificates'

const ALL_ID = 'all'

export default function CertificatesPage() {
  const [active, setActive] = useState(ALL_ID)
  const [preview, setPreview] = useState(null)

  const tabs = useMemo(
    () => [
      { id: ALL_ID, label: 'All' },
      ...certificates.map((item) => ({
        id: item.title,
        label: item.title.replace(' Certificate', '').replace(' Certified Organization', ''),
      })),
    ],
    [],
  )

  const visible = useMemo(() => {
    if (active === ALL_ID) return certificates
    return certificates.filter((item) => item.title === active)
  }, [active])

  return (
    <>
      <section className="relative bg-pc-forest-deep text-white">
        <div className="relative mx-auto max-w-4xl px-4 py-8 text-center sm:px-6 sm:py-9 lg:px-8">
          <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-pc-green">
            Certifications
          </p>

          <h1 className="mt-3 whitespace-nowrap text-[22px] font-extrabold leading-[120%] tracking-[-0.03em] sm:text-[34px] lg:text-[44px]">
            Accreditations That Reflect Our Professional Standards.
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-base text-white/85 sm:text-lg">
            Professional Accreditations and Quality Certifications That Reflect
            Our Commitment to Excellence.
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

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((item, index) => (
              <ScrollReveal key={item.src} delay={(index % 4) * 50} direction="scale">
                <button
                  type="button"
                  onClick={() => setPreview(item)}
                  className="group overflow-hidden rounded-2xl border border-black/5 bg-white text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex aspect-[4/3] items-center justify-center bg-pc-mint p-4">
                    <img
                      src={item.src}
                      alt={item.title}
                      className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>

                  <div className="border-t border-black/5 p-4">
                    <p className="text-sm font-bold text-pc-forest-text">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-pc-green">
                      View Certificate →
                    </p>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {preview ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4"
          onClick={() => setPreview(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-auto rounded-2xl bg-white p-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreview(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-pc-mint p-2 text-pc-forest-text transition hover:bg-pc-green hover:text-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="mb-3 pr-10 text-lg font-extrabold text-pc-forest-text">
              {preview.title}
            </p>

            <img
              src={preview.src}
              alt={preview.title}
              className="mx-auto max-h-[75vh] w-auto max-w-full object-contain"
            />
          </div>
        </div>
      ) : null}
    </>
  )
}
