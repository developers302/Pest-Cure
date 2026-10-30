import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import ContactCTA from '../components/ContactCTA'
import StepIndicator from '../components/services/StepIndicator'
import SpaceStep from '../components/services/SpaceStep'
import TypeStep from '../components/services/TypeStep'
import ServicesStep from '../components/services/ServicesStep'
import { spaceBanners } from '../data/services'

export default function ServicesPage() {
  const location = useLocation()
  const [step, setStep] = useState(1)
  const [space, setSpace] = useState(null)
  const [spaceType, setSpaceType] = useState(null)

  // Always start at Space step when opening /services
  useEffect(() => {
    if (location.pathname === '/services') {
      setStep(1)
      setSpace(null)
      setSpaceType(null)
    }
  }, [location.key, location.pathname])

  const banner = space ? spaceBanners[space] : null

  return (
    <>
      <section className="relative z-20 bg-pc-forest-deep text-white">
        {banner ? (
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
            <img
              src={banner}
              alt=""
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-pc-forest-deep/55" />
          </div>
        ) : (
          <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden
          >
            <svg
              className="absolute -right-20 -top-24 h-[420px] w-[420px] opacity-20"
              viewBox="0 0 600 600"
              fill="none"
            >
              <circle
                cx="300"
                cy="300"
                r="260"
                stroke="#00AD3A"
                strokeWidth="1.5"
              />
              <circle
                cx="300"
                cy="300"
                r="190"
                stroke="#00AD3A"
                strokeWidth="1.5"
              />
              <circle
                cx="300"
                cy="300"
                r="120"
                stroke="#00AD3A"
                strokeWidth="1.5"
              />
            </svg>
          </div>
        )}

        <div className="relative mx-auto max-w-4xl px-4 pb-14 pt-10 text-center sm:px-6 sm:pb-10 sm:pt-12 lg:px-8">
          <h1 className="text-[36px] font-extrabold leading-[120%] tracking-[-0.03em] capitalize sm:text-[48px] lg:text-[56px]">
            Find The Right Pest Solution
          </h1>
          <p className="mt-3 text-base leading-relaxed text-white/85 sm:text-lg">
            Three quick steps to the service that fits your space.
          </p>
        </div>
      </section>

      {/* Sits on the green / light section line — never clipped */}
      <div className="relative z-30 -mt-7 flex justify-center px-4 sm:-mt-8 sm:px-6 lg:px-8">
        <div className="w-full max-w-xl">
          <StepIndicator current={step} />
        </div>
      </div>

      <section className="relative z-0 bg-[#F7F9F7] pt-10 pb-10 sm:pt-12 sm:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {step === 1 && (
            <SpaceStep
              onSelect={(id) => {
                setSpace(id)
                setSpaceType(null)
                setStep(2)
              }}
            />
          )}
          {step === 2 && space && (
            <TypeStep
              space={space}
              onBack={() => {
                setStep(1)
                setSpace(null)
                setSpaceType(null)
              }}
              onSelect={(type) => {
                setSpaceType(type)
                setStep(3)
              }}
            />
          )}
          {step === 3 && space && (
            <ServicesStep
              space={space}
              spaceType={spaceType}
              onBack={() => {
                setSpaceType(null)
                setStep(2)
              }}
            />
          )}
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
