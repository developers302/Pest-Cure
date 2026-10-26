import { useState } from 'react'
import ContactCTA from '../components/ContactCTA'
import StepIndicator from '../components/services/StepIndicator'
import SpaceStep from '../components/services/SpaceStep'
import TypeStep from '../components/services/TypeStep'
import ServicesStep from '../components/services/ServicesStep'

export default function ServicesPage() {
  const [step, setStep] = useState(1)
  const [space, setSpace] = useState(null)
  const [spaceType, setSpaceType] = useState(null)

  const heroTitle =
    step === 3 ? 'All our pest control services' : 'Find the right pest solution'
  const heroSub =
    step === 3
      ? 'Safe, eco-friendly solutions for homes and businesses, Pan India.'
      : 'Three quick steps to the service that fits your space.'

  return (
    <>
      <section className="relative bg-pc-forest-deep text-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          <svg
            className="absolute -right-20 -top-24 h-[420px] w-[420px] opacity-20"
            viewBox="0 0 600 600"
            fill="none"
          >
            <circle cx="300" cy="300" r="260" stroke="#00AD3A" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="190" stroke="#00AD3A" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="120" stroke="#00AD3A" strokeWidth="1.5" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-4xl px-4 pb-24 pt-16 text-center sm:px-6 sm:pb-28 sm:pt-20 lg:px-8">
          {step === 3 ? (
            <p className="mb-3 text-sm text-pc-green">
              Services &gt;{' '}
              {space === 'commercial'
                ? 'Commercial'
                : space === 'residential'
                  ? 'Residential'
                  : 'All services'}
            </p>
          ) : null}
          <h1 className="text-[36px] font-extrabold leading-[120%] tracking-[-0.03em] sm:text-[48px] lg:text-[56px]">
            {heroTitle}
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-white/85">{heroSub}</p>
        </div>

        <div className="relative z-10 mx-auto -mb-7 max-w-7xl px-4 sm:px-6 lg:px-8">
          <StepIndicator current={step} />
        </div>
      </section>

      <section className="bg-pc-mint-alt pt-16 pb-16 sm:pt-20 sm:pb-20">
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
          {step === 2 && (
            <TypeStep
              space={space}
              onBack={() => {
                setStep(1)
                setSpace(null)
              }}
              onSelect={(type) => {
                setSpaceType(type)
                setStep(3)
              }}
            />
          )}
          {step === 3 && (
            <ServicesStep
              space={space}
              spaceType={spaceType}
              onBack={() => setStep(2)}
            />
          )}
        </div>
      </section>

      <ContactCTA />
    </>
  )
}
