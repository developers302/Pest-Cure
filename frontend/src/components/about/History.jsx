
import { useEffect, useRef, useState } from 'react'
import { MapPin, Sparkles } from 'lucide-react'

const milestones = [
  {
    year: '2001',
    title: 'The Beginning',
    text: 'Founded as Sapra Pest Control Services in a 50 sq ft room with 3 people and a dream.',
  },
  {
    year: '2009',
    title: 'Expansion',
    text: 'First office outside Delhi. Started Noida operations, then another in Gurgaon.',
  },
  {
    year: '2011',
    title: 'Industry Recognition',
    text: 'Registered with IPCA, raising our responsibility to the entire trade.',
  },
  {
    year: '2014',
    title: 'What Challenged Us, Ultimately Shaped Us',
    text: 'A journey that tested our strength, shaped our perspective and strengthened our resolve.',
  },
  {
    year: '2016',
    title: 'Green and Digital',
    text: 'Became a 100% eco-friendly company and moved fully online.',
  },
  {
    year: '2016',
    title: 'North India Expansion',
    text: 'From Delhi NCR, Pest Cure® is now available in 5 more states in North India.',
  },
  {
    year: '2019–21',
    title: 'Contribution to National Resilience',
    text: 'Supported COVID-19 patients and extended essential services to government departments during the pandemic.',
  },
  {
    year: '2022–24',
    title: 'National Trust',
    text: 'Trusted by INS (Navy), Indian Courts, AIIMS and Airport Authorities; crossed 50,000+ sites across India.',
  },
  {
    year: '2025',
    title: 'Global Standards & Clients',
    text: 'Introduced international treatment standards and a structured B2B ecosystem. Partnered as a consultant for the first international pest control project in Mauritius.',
  },
  {
    year: '2026–30',
    title: 'The Vision Ahead...',
    text: 'Becoming a 200-strong, fully tech-driven company, with 3 new service offices by 2030.',
  },
]

const CARD_WIDTH = 290
const CARD_GAP = 35
const STEP_WIDTH = CARD_WIDTH + CARD_GAP
const TRACK_WIDTH = milestones.length * STEP_WIDTH + 20

export default function History() {
  const sectionRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const mobileCardRefs = useRef([])

  const [active, setActive] = useState(false)
  const [progress, setProgress] = useState(0)
  const [isDesktop, setIsDesktop] = useState(false)
  const [maxTranslate, setMaxTranslate] = useState(0)
  const [viewportWidth, setViewportWidth] = useState(0)
  const [mobileCompleted, setMobileCompleted] = useState([])

  const activeMilestone = Math.min(
    milestones.length - 1,
    Math.round(progress * (milestones.length - 1))
  )

  // Completed milestones on desktop
  const desktopCompleted = Math.ceil(progress * milestones.length) - 1

  // Detect desktop or mobile
  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')

    const updateMedia = () => setIsDesktop(media.matches)

    updateMedia()
    media.addEventListener('change', updateMedia)

    return () => media.removeEventListener('change', updateMedia)
  }, [])

  // Calculate timeline width
  useEffect(() => {
    const viewport = viewportRef.current

    if (!isDesktop || !viewport) {
      setMaxTranslate(0)
      setViewportWidth(0)
      return
    }

    const calculateWidth = () => {
      const currentViewport = viewportRef.current
      if (!currentViewport) return

      const width = currentViewport.clientWidth

      setViewportWidth(width)
      setMaxTranslate(Math.max(0, TRACK_WIDTH - width))
    }

    calculateWidth()

    const observer = new ResizeObserver(calculateWidth)
    observer.observe(viewport)

    window.addEventListener('resize', calculateWidth)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', calculateWidth)
    }
  }, [isDesktop])

  // Reveal timeline when section appears
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.05 }
    )

    observer.observe(section)

    return () => observer.disconnect()
  }, [])

  // Mobile: mark milestones green when they enter the viewport
  useEffect(() => {
    if (isDesktop) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index)

            setMobileCompleted((previous) =>
              previous.includes(index)
                ? previous
                : [...previous, index]
            )
          }
        })
      },
      {
        threshold: 0.45,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    mobileCardRefs.current.forEach((card) => {
      if (card) observer.observe(card)
    })

    return () => observer.disconnect()
  }, [isDesktop, active])

  // Move timeline and logo with page scroll
  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current

    if (!isDesktop || !section || !track || maxTranslate <= 0) {
      if (track) {
        track.style.transform = 'translate3d(0, 0, 0)'
      }

      setProgress(0)
      return
    }

    let ticking = false

    const updateTimeline = () => {
      const sectionTop =
        section.getBoundingClientRect().top + window.scrollY

      const scrollDistance = Math.max(
        section.offsetHeight - window.innerHeight,
        1
      )

      const currentScroll = window.scrollY - sectionTop

      const nextProgress = Math.min(
        1,
        Math.max(0, currentScroll / scrollDistance)
      )

      track.style.transform = `translate3d(${
        -maxTranslate * nextProgress
      }px, 0, 0)`

      setProgress(nextProgress)
      ticking = false
    }

    const onScroll = () => {
      if (ticking) return

      ticking = true
      window.requestAnimationFrame(updateTimeline)
    }

    updateTimeline()

    window.addEventListener('scroll', onScroll, {
      passive: true,
    })

    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [isDesktop, maxTranslate])

  // Logo movement on road
  const LOGO_WIDTH = 200
  const logoTravel = Math.max(
    0,
    viewportWidth - LOGO_WIDTH - 40
  )

  const logoLeft = 14 + logoTravel * progress

  return (
    <section
      ref={sectionRef}
      className="relative overflow-clip bg-[#1F1F1F] text-white"
      style={
        isDesktop
          ? { height: `calc(100vh + ${maxTranslate}px)` }
          : undefined
      }
    >
      {/* DESKTOP HORIZONTAL TIMELINE */}
      {isDesktop && (
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-14">

            {/* Heading */}
            <div className="mb-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                Our Journey
              </div>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-pc-green sm:text-4xl lg:text-5xl">
                26 Years Of Growth
              </h2>

              <p className="mt-2 text-base text-white/65">
                Every milestone has shaped the Pest Cure® we are today
              </p>
            </div>

            {/* Road and timeline viewport */}
            <div
              ref={viewportRef}
              className="relative h-[440px] overflow-hidden rounded-2xl"
            >

              {/* Road glow */}
              <div className="pointer-events-none absolute inset-x-0 top-[190px] z-0 h-20 bg-emerald-500/[0.07] blur-2xl" />

              {/* Road */}
              <div className="pointer-events-none absolute inset-x-0 top-[210px] z-10 h-[36px] border-y border-white/20 bg-gradient-to-b from-[#383838] via-[#292929] to-[#343434] shadow-[0_0_24px_rgba(0,173,58,0.12)]">

                {/* Moving road dashes */}
                <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 overflow-hidden">
                  <div
                    className="road-dash-animation h-full w-full"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(90deg, rgba(255,255,255,0.9) 0px, rgba(255,255,255,0.9) 25px, transparent 25px, transparent 52px)',
                      backgroundSize: '52px 2px',
                      animation:
                        'pestcureRoadDashMove 3.5s linear infinite',
                    }}
                  />
                </div>
              </div>

              {/* Start marker */}
              <div className="pointer-events-none absolute left-2 top-[184px] z-30 flex flex-col items-center gap-1">
                <MapPin className="h-5 w-5 text-emerald-300 drop-shadow-[0_0_8px_rgba(0,173,58,0.8)]" />

                <span className="rounded-full border border-emerald-300/20 bg-[#153D2A] px-2 py-1 text-[10px] font-extrabold tracking-wide text-emerald-200">
                  START
                </span>
              </div>

              {/* Finish marker */}
              <div className="pointer-events-none absolute right-2 top-[184px] z-30 flex flex-col items-center gap-1">
                <MapPin className="h-5 w-5 text-emerald-300 drop-shadow-[0_0_8px_rgba(0,173,58,0.8)]" />

                <span className="rounded-full border border-emerald-300/20 bg-[#153D2A] px-2 py-1 text-[10px] font-extrabold tracking-wide text-emerald-200">
                  2030
                </span>
              </div>

              {/* Animated Pest Cure logo on road */}
              <div
                className="pointer-events-none absolute z-40 flex h-[36px] items-center justify-center"
                style={{
                  left: `${logoLeft}px`,
                  top: '210px',
                  width: `${LOGO_WIDTH}px`,
                  transition: 'left 0.08s linear',
                }}
              >
                <img
  src="/home/pestcure-white-logo.png"
  alt="Pest Cure®"
  className="h-[54px] w-full object-contain drop-shadow-[0_0_16px_rgba(0,173,58,0.85)]"
/>
              </div>

              {/* Moving milestone cards */}
              <div
                ref={trackRef}
                className="relative z-20 h-full will-change-transform"
                style={{
                  width: `${TRACK_WIDTH}px`,
                  transform: 'translate3d(0, 0, 0)',
                }}
              >
                {milestones.map((item, index) => {
                  const left = index * STEP_WIDTH + 10
                  const above = index % 2 === 0

                  const isCompleted =
                    index <= desktopCompleted && progress > 0

                  const isCurrent = index === activeMilestone

                  return (
                    <div
                      key={`${item.year}-${index}`}
                      className="absolute top-0 h-full"
                      style={{
                        left: `${left}px`,
                        width: `${CARD_WIDTH}px`,
                      }}
                    >

                      {/* Milestone card */}
                      <article
                        className={`absolute left-0 w-full overflow-hidden rounded-2xl border p-5 text-white transition-all duration-500 ${
                          above ? 'top-0' : 'top-[250px]'
                        } ${
                          isCompleted
                            ? 'border-emerald-300 bg-gradient-to-br from-pc-green via-[#078C42] to-[#075A32] shadow-[0_0_28px_rgba(0,173,58,0.32)]'
                            : 'border-emerald-300/20 bg-gradient-to-br from-[#17633F] via-[#104A32] to-[#102B23] shadow-[0_12px_30px_rgba(0,0,0,0.28)]'
                        } ${
                          isCurrent && isCompleted
                            ? 'ring-2 ring-emerald-200/50'
                            : ''
                        } ${
                          active
                            ? 'translate-y-0 opacity-100'
                            : 'translate-y-3 opacity-0'
                        }`}
                        style={{
                          minHeight: above ? '190px' : '180px',
                          transitionDelay: `${Math.min(index * 50, 300)}ms`,
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">

                          <span className={`inline-flex rounded-full border px-3 py-1 text-sm font-bold tracking-wide text-white shadow-sm ${
                            isCompleted
                              ? 'border-white/30 bg-[#075A32]'
                              : 'border-emerald-200/30 bg-pc-green'
                          }`}>
                            {item.year}
                          </span>

                          {isCompleted ? (
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#008D3B]">
                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                className="h-4 w-4"
                                stroke="currentColor"
                                strokeWidth="3"
                              >
                                <path
                                  d="M5 12.5L10 17L19 7"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          ) : (
                            <Sparkles className="h-4 w-4 shrink-0 text-emerald-200" />
                          )}
                        </div>

                        <h3 className="mt-3 text-lg font-bold leading-snug text-white">
                          {item.title}
                        </h3>

                        <p className="mt-2 break-words text-sm leading-relaxed text-white/90">
                          {item.text}
                        </p>
                      </article>

                      {/* Connector */}
                      <div
                        className={`absolute left-1/2 z-20 w-[2px] -translate-x-1/2 transition-colors duration-500 ${
                          above
                            ? 'top-[190px] h-[20px]'
                            : 'top-[244px] h-[6px]'
                        } ${
                          isCompleted
                            ? 'bg-[#35F58B] shadow-[0_0_8px_rgba(0,255,100,0.8)]'
                            : 'bg-emerald-200/50'
                        }`}
                      />

                      {/* Timeline dot */}
                      <div
                        className={`absolute left-1/2 top-[229px] z-30 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white transition-all duration-500 ${
                          isCompleted
                            ? 'scale-125 bg-pc-green shadow-[0_0_0_5px_rgba(0,173,58,0.22),0_0_18px_rgba(0,255,100,0.85)]'
                            : 'bg-[#167D43] shadow-[0_0_0_3px_rgba(0,173,58,0.12)]'
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Scroll progress */}
            <div className="mt-4 flex items-center gap-4">

              <span className="shrink-0 text-xs font-bold uppercase tracking-wider text-white/60">
                Scroll to explore
              </span>

              <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-pc-green via-[#35E879] to-[#A1FFC1] transition-[width] duration-100"
                  style={{
                    width: `${progress * 100}%`,
                    boxShadow: '0 0 12px rgba(0,173,58,0.45)',
                  }}
                />
              </div>

              <span className="shrink-0 text-xs font-extrabold tabular-nums text-emerald-300">
                {Math.round(progress * 100)}%
              </span>
            </div>

            {/* Current milestone label */}
            <div className="mt-3 flex items-center justify-between gap-3 text-xs text-white/50">
              <span>{milestones[activeMilestone].year}</span>

              <span className="text-right font-semibold text-emerald-200/80">
                {milestones[activeMilestone].title}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE VERTICAL TIMELINE */}
      {!isDesktop && (
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-8">

          {/* Mobile heading */}
          <div className="mb-8">

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-emerald-300">
              <Sparkles className="h-3.5 w-3.5" />
              Our Journey
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-pc-green sm:text-4xl">
              26 Years Of Growth
            </h2>

            <p className="mt-3 text-base leading-relaxed text-white/75">
              Every milestone has shaped the Pest Cure® we are today
            </p>
          </div>

          {/* Mobile vertical timeline */}
          <div className="relative">

            {/* Timeline line */}
            <div className="absolute bottom-5 left-[13px] top-3 w-[3px] rounded-full bg-white/15">
              <div
                className="h-full origin-top rounded-full bg-gradient-to-b from-pc-green via-emerald-300 to-pc-green"
                style={{
                  transform: `scaleY(${active ? 1 : 0})`,
                  transition: 'transform 1.5s ease-out',
                }}
              />
            </div>

            <div className="space-y-5">

              {milestones.map((item, index) => {
                const isCompleted = mobileCompleted.includes(index)

                return (
                  <div
                    key={`${item.year}-${index}`}
                    className={`relative flex gap-4 transition-[opacity,transform] duration-500 ${
                      active
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-3 opacity-0'
                    }`}
                    style={{
                      transitionDelay: `${Math.min(index * 60, 400)}ms`,
                    }}
                  >

                    {/* Timeline dot */}
                    <div
                      className={`relative z-10 mt-5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-white transition-all duration-500 ${
                        isCompleted
                          ? 'scale-110 bg-pc-green shadow-[0_0_0_5px_rgba(0,173,58,0.2),0_0_14px_rgba(0,255,100,0.6)]'
                          : 'bg-[#17633F] shadow-[0_0_0_4px_rgba(0,173,58,0.15)]'
                      }`}
                    >
                      {isCompleted ? (
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          className="h-4 w-4"
                          stroke="white"
                          strokeWidth="3"
                        >
                          <path
                            d="M5 12.5L10 17L19 7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      ) : (
                        <span className="h-2 w-2 rounded-full bg-white" />
                      )}
                    </div>

                    {/* Card */}
                    <article
                      ref={(element) => {
                        mobileCardRefs.current[index] = element
                      }}
                      data-index={index}
                      className={`min-w-0 flex-1 rounded-2xl border p-5 text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition-all duration-700 sm:p-6 ${
                        isCompleted
                          ? 'border-emerald-300 bg-gradient-to-br from-pc-green via-[#078C42] to-[#075A32] shadow-[0_0_22px_rgba(0,173,58,0.22)]'
                          : 'border-emerald-300/25 bg-gradient-to-br from-[#17633F] via-[#104A32] to-[#102B23]'
                      }`}
                    >

                      <div className="flex items-center justify-between gap-2">

                        <span className={`inline-flex rounded-full border px-3 py-1 text-sm font-bold text-white ${
                          isCompleted
                            ? 'border-white/30 bg-[#075A32]'
                            : 'border-emerald-200/30 bg-pc-green'
                        }`}>
                          {item.year}
                        </span>

                        {isCompleted && (
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#008D3B]">
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              className="h-4 w-4"
                              stroke="currentColor"
                              strokeWidth="3"
                            >
                              <path
                                d="M5 12.5L10 17L19 7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-lg font-bold leading-snug text-white sm:text-xl">
                        {item.title}
                      </h3>

                      <p className="mt-2 break-words text-base leading-relaxed text-white/90">
                        {item.text}
                      </p>
                    </article>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>{`
        @keyframes pestcureRoadDashMove {
          from {
            background-position: 0 0;
          }
          to {
            background-position: -52px 0;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .road-dash-animation {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  )
}
