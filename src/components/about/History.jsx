import { useEffect, useRef, useState } from 'react'

const milestones = [
  {
    year: '2001',
    title: 'The beginning',
    text: 'Founded as Sapra Pest Control Services in a 50 sq ft room with 3 people and a dream.',
  },
  {
    year: '2009',
    title: 'Expansion',
    text: 'First office outside Delhi. Started Noida operations, then another in Gurgaon.',
  },
  {
    year: '2011',
    title: 'Industry recognition',
    text: 'Registered with IPCA, raising our responsibility to the entire trade.',
  },
  {
    year: '2014',
    title: 'Rising from the ashes',
    text: 'After a tough phase, it never took a single day of service away.',
  },
  {
    year: '2016',
    title: 'Green and Digital',
    text: 'Became a 100% eco-friendly company and moved fully online.',
  },
  {
    year: '2016',
    title: 'North India expansion',
    text: 'From Delhi NCR, Pestcure is now available in 5 more states in North India.',
  },
  {
    year: '2019–21',
    title: 'Service to the nation',
    text: 'Serviced Covid patients and government departments during the pandemic.',
  },
  {
    year: '2022–24',
    title: 'National trust',
    text: 'Trusted by INS (Navy), Indian Courts, AIIMS and Airport Authorities; crossed 50,000+ sites across India.',
  },
  {
    year: '2025',
    title: 'Global standards & clients',
    text: 'Introduced international treatment standards and a structured B2B ecosystem. Partnered as a consultant for the first international pest control project in Mauritius.',
  },
  {
    year: '2026–30',
    title: 'The vision ahead...',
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

  const [active, setActive] = useState(false)
  const [progress, setProgress] = useState(0)
  const [isDesktop, setIsDesktop] = useState(false)
  const [maxTranslate, setMaxTranslate] = useState(0)

  // Detect desktop and mobile
  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')

    const updateMedia = () => setIsDesktop(media.matches)

    updateMedia()
    media.addEventListener('change', updateMedia)

    return () => {
      media.removeEventListener('change', updateMedia)
    }
  }, [])

  // Calculate horizontal timeline travel distance
  useEffect(() => {
    const viewport = viewportRef.current

    if (!isDesktop || !viewport) {
      setMaxTranslate(0)
      return
    }

    const calculateWidth = () => {
      const currentViewport = viewportRef.current
      if (!currentViewport) return

      setMaxTranslate(
        Math.max(0, TRACK_WIDTH - currentViewport.clientWidth)
      )
    }

    calculateWidth()

    const resizeObserver = new ResizeObserver(calculateWidth)
    resizeObserver.observe(viewport)

    window.addEventListener('resize', calculateWidth)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', calculateWidth)
    }
  }, [isDesktop])

  // Reveal cards when the section enters the viewport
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

  // Desktop horizontal timeline scroll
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

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [isDesktop, maxTranslate])

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#1F1F1F] text-white"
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
            <div className="mb-5">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-pc-green">
                Our Journey
              </p>

              <h2 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                25 years of growth
              </h2>

              <p className="mt-2 text-base text-white/75">
                Every milestone has shaped the Pestcure we are today.
              </p>
            </div>

            <div
              ref={viewportRef}
              className="relative h-[440px] overflow-hidden"
            >
              <div
                ref={trackRef}
                className="relative h-full will-change-transform"
                style={{
                  width: `${TRACK_WIDTH}px`,
                  transform: 'translate3d(0, 0, 0)',
                }}
              >
                {/* Timeline background */}
                <div className="absolute left-0 right-0 top-[210px] h-[36px] border-y border-[#28784B] bg-[#10291D]" />

                {/* Dashed timeline */}
                <div className="absolute left-0 right-0 top-[228px] border-t-2 border-dashed border-white/70" />

                {milestones.map((item, index) => {
                  const left = index * STEP_WIDTH + 10
                  const above = index % 2 === 0

                  return (
                    <div
                      key={`${item.year}-${index}`}
                      className="absolute top-0 h-full"
                      style={{
                        left: `${left}px`,
                        width: `${CARD_WIDTH}px`,
                      }}
                    >
                      {/* Larger gradient milestone card */}
                      <article
                        className={`absolute left-0 w-full overflow-hidden rounded-2xl border border-emerald-300/30 bg-gradient-to-br from-[#17633F] via-[#104A32] to-[#102B23] p-5 text-white shadow-[0_12px_30px_rgba(0,0,0,0.35)] transition-[opacity,transform] duration-500 ${
                          above ? 'top-0' : 'top-[250px]'
                        } ${
                          active
                            ? 'translate-y-0 opacity-100'
                            : 'translate-y-3 opacity-0'
                        }`}
                        style={{
                          minHeight: above ? '190px' : '180px',
                          transitionDelay: `${Math.min(index * 60, 400)}ms`,
                        }}
                      >
                        <span className="inline-flex rounded-full border border-emerald-200/30 bg-[#00AD3A] px-3 py-1 text-sm font-bold tracking-wide text-white shadow-sm">
                          {item.year}
                        </span>

                        <h3 className="mt-3 text-lg font-bold leading-snug text-white">
                          {item.title}
                        </h3>

                        <p className="mt-2 break-words text-sm leading-relaxed text-white/95">
                          {item.text}
                        </p>
                      </article>

                      {/* Card connector */}
                      <div
                        className={`absolute left-1/2 w-[2px] -translate-x-1/2 bg-emerald-200/60 ${
                          above
                            ? 'top-[190px] h-[20px]'
                            : 'top-[244px] h-[6px]'
                        }`}
                      />

                      {/* Timeline dot */}
                      <div className="absolute left-1/2 top-[229px] z-10 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#00AD3A] shadow-[0_0_0_4px_rgba(0,173,58,0.15)]" />
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Scroll progress */}
            <div className="mt-3 flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-white/65">
              <span className="shrink-0">Scroll to explore</span>

              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-[#00AD3A] transition-[width] duration-100"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE / TABLET VERTICAL TIMELINE */}
      {!isDesktop && (
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
          <div className="mb-8">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-pc-green">
              Our Journey
            </p>

            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              25 years of growth
            </h2>

            <p className="mt-3 text-base leading-relaxed text-white/75">
              Every milestone has shaped the Pestcure we are today.
            </p>
          </div>

          <div className="relative">
            {/* Vertical timeline line */}
            <div className="absolute bottom-5 left-[13px] top-3 w-[3px] rounded-full bg-white/15">
              <div
                className="h-full origin-top rounded-full bg-[#00AD3A]"
                style={{
                  transform: `scaleY(${active ? 1 : 0})`,
                  transition: 'transform 1.5s ease-out',
                }}
              />
            </div>

            <div className="space-y-5">
              {milestones.map((item, index) => (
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
                  <div className="relative z-10 mt-5 h-7 w-7 shrink-0 rounded-full border-2 border-white bg-[#00AD3A] shadow-[0_0_0_3px_rgba(0,173,58,0.15)]" />

                  {/* Mobile gradient card */}
                  <article className="min-w-0 flex-1 rounded-2xl border border-emerald-300/25 bg-gradient-to-br from-[#17633F] via-[#104A32] to-[#102B23] p-5 text-white shadow-lg sm:p-6">
                    <span className="inline-flex rounded-full border border-emerald-200/30 bg-[#00AD3A] px-3 py-1 text-sm font-bold text-white">
                      {item.year}
                    </span>

                    <h3 className="mt-3 text-lg font-bold leading-snug text-white sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 break-words text-base leading-relaxed text-white/95">
                      {item.text}
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
