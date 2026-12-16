import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { X } from 'lucide-react'
import StepIndicator from '../components/services/StepIndicator'
import SpaceStep from '../components/services/SpaceStep'
import TypeStep from '../components/services/TypeStep'
import ServicesStep from '../components/services/ServicesStep'
import {
  getSpaceLabel,
  spaceBanners,
  spaceOptions,
} from '../data/services'

const SERVICE_VIDEO = '/Service-video-banner.mp4'
const WIZARD_KEY = 'pc_services_wizard'

function readWizard() {
  try {
    const raw = sessionStorage.getItem(WIZARD_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

function writeWizard(data) {
  try {
    sessionStorage.setItem(WIZARD_KEY, JSON.stringify(data))
  } catch {
    /* ignore */
  }
}

export default function ServicesPage() {
  const location = useLocation()
  const videoRef = useRef(null)
  const [step, setStep] = useState(1)
  const [space, setSpace] = useState(null)
  const [spaceType, setSpaceType] = useState(null)
  const [spacePrompt, setSpacePrompt] = useState(null) // 'type' | 'services' | null
  const hydrated = useRef(false)

  const goSpace = () => {
    setStep(1)
    setSpace(null)
    setSpaceType(null)
    setSpacePrompt(null)
    sessionStorage.removeItem(WIZARD_KEY)
  }

  const goType = (spaceId = space) => {
    if (!spaceId) {
      setSpacePrompt('type')
      return
    }
    setSpace(spaceId)
    setSpaceType(null)
    setStep(2)
    setSpacePrompt(null)
  }

  const goServices = (spaceId = space) => {
    if (!spaceId) {
      setSpacePrompt('services')
      return
    }
    if (!spaceType || space !== spaceId) {
      // Need a type for this space first
      setSpace(spaceId)
      setSpaceType(null)
      setStep(2)
      setSpacePrompt(null)
      return
    }
    setStep(3)
    setSpacePrompt(null)
  }

  const onStepClick = (id) => {
    if (id === 1) goSpace()
    else if (id === 2) goType()
    else if (id === 3) goServices()
  }

  const onPickSpaceFromPrompt = (id) => {
    const intent = spacePrompt
    setSpace(id)
    setSpaceType(null)
    setSpacePrompt(null)
    if (intent === 'services') {
      // Still need type before services list
      setStep(2)
    } else {
      setStep(2)
    }
  }

  // Restore wizard after Back from service detail (or fresh visit → step 1)
  useEffect(() => {
    if (location.pathname !== '/services') return

    const fromState = location.state
    if (fromState?.restore) {
      // Detail → Type: keep the same space, show that space's types
      if (fromState.step === 1 || !fromState.space) {
        setStep(1)
        setSpace(null)
        setSpaceType(null)
        sessionStorage.removeItem(WIZARD_KEY)
      } else {
        const nextStep = fromState.step || 3
        const nextType =
          nextStep === 2 ? null : fromState.spaceType || null
        setSpace(fromState.space)
        setSpaceType(nextType)
        setStep(nextStep)
        writeWizard({
          step: nextStep,
          space: fromState.space,
          spaceType: nextType,
        })
      }
      hydrated.current = true
      return
    }

    if (!hydrated.current) {
      const saved = readWizard()
      if (saved?.space && saved?.step > 1) {
        setSpace(saved.space)
        setSpaceType(saved.spaceType || null)
        setStep(saved.step)
        hydrated.current = true
        return
      }
    }

    // Fresh entry to /services (menu/link) without restore → start over
    if (!fromState?.restore && hydrated.current === false) {
      setStep(1)
      setSpace(null)
      setSpaceType(null)
      writeWizard(null)
      sessionStorage.removeItem(WIZARD_KEY)
    }
    hydrated.current = true
  }, [location.key, location.pathname, location.state])

  useEffect(() => {
    if (step > 1 && space) {
      writeWizard({ step, space, spaceType })
    }
  }, [step, space, spaceType])

  useEffect(() => {
    if (step !== 1) return
    const video = videoRef.current
    if (!video) return
    video.muted = true
    video.defaultMuted = true
    video.setAttribute('muted', '')
    video.setAttribute('playsinline', '')
    const play = () => {
      const p = video.play()
      if (p?.catch) p.catch(() => {})
    }
    play()
    const onVisible = () => {
      if (document.visibilityState === 'visible') play()
    }
    document.addEventListener('visibilitychange', onVisible)
    window.addEventListener('touchstart', play, { once: true, passive: true })
    return () => {
      document.removeEventListener('visibilitychange', onVisible)
      window.removeEventListener('touchstart', play)
    }
  }, [step])

  const spaceMeta = spaceOptions.find((item) => item.id === space)
  const bannerImage =
    spaceType?.image ||
    (space ? spaceBanners[space] || spaceMeta?.image : null)
  const bannerTitle =
    step === 1
      ? 'Find The Right Pest Solution'
      : spaceType?.title
        ? `${spaceType.title}`
        : getSpaceLabel(space)
  const bannerSub =
    step === 1
      ? 'Three quick steps to the service that fits your space.'
      : spaceType
        ? `Services suited to ${spaceType.title} in ${getSpaceLabel(space)}.`
        : `Choose your property type for ${getSpaceLabel(space)}.`

  const bannerShell =
    step === 1
      ? 'min-h-[200px] sm:min-h-[260px] lg:min-h-[380px] xl:min-h-[420px]'
      : 'min-h-[160px] sm:min-h-[200px] lg:min-h-[260px] xl:min-h-[280px]'
  const bannerPad =
    step === 1
      ? 'px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14'
      : 'px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12'

  return (
    <>
      <section
        className={`relative z-20 isolate overflow-hidden bg-pc-forest-deep text-white ${bannerShell}`}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
          {step === 1 ? (
            <video
              ref={videoRef}
              className="absolute inset-0 h-full w-full object-cover object-center"
              src={SERVICE_VIDEO}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              disablePictureInPicture
            />
          ) : (
            <img
              src={bannerImage}
              alt=""
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
          )}
          <div className="absolute inset-0 bg-pc-forest-deep/50" />
        </div>

        <div
          className={`relative mx-auto flex max-w-4xl flex-col items-center justify-center text-center ${bannerShell} ${bannerPad}`}
        >
          {step === 3 && spaceType ? (
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-pc-green">
              {getSpaceLabel(space)}
            </p>
          ) : null}
          <h1 className="text-[28px] font-extrabold leading-[120%] tracking-[-0.03em] capitalize sm:text-[40px] lg:text-[48px]">
            {bannerTitle}
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/90 sm:mt-3 sm:text-base">
            {bannerSub}
          </p>
        </div>
      </section>

      <div className="relative z-30 -mt-6 flex justify-center px-4 sm:-mt-7 sm:px-6 lg:px-8">
        <div className="w-full max-w-xl">
          <StepIndicator current={step} onStepClick={onStepClick} />
        </div>
      </div>

      <section className="relative z-0 bg-[#F7F9F7] pb-8 pt-5 sm:pb-10 sm:pt-7">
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
              onBack={goSpace}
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
              onBack={() => goType(space)}
            />
          )}
        </div>
      </section>

      {spacePrompt ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 px-4">
          <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl sm:p-7">
            <button
              type="button"
              onClick={() => setSpacePrompt(null)}
              className="absolute right-4 top-4 rounded-full p-1.5 text-pc-muted hover:bg-pc-mint hover:text-pc-forest-text"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-pc-green-mid">
              Choose a space
            </p>
            <h2 className="mt-2 text-xl font-extrabold text-pc-forest-text sm:text-2xl">
              {spacePrompt === 'services'
                ? 'Which space services do you want to see?'
                : 'Which space property types do you want to see?'}
            </h2>
            <p className="mt-2 text-sm text-pc-muted">
              Pick a space first — we’ll open the matching type list.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {spaceOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onPickSpaceFromPrompt(opt.id)}
                  className="rounded-2xl border border-pc-green-mid/25 bg-pc-mint/40 px-4 py-3.5 text-left transition hover:border-pc-green-mid hover:bg-pc-mint"
                >
                  <span className="block text-sm font-extrabold text-pc-forest-text">
                    {opt.title}
                  </span>
                  <span className="mt-1 block text-xs text-pc-muted">
                    {opt.desc}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
