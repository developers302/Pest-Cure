import { useEffect, useRef, useState } from 'react'
import { MapPin, Sparkles } from 'lucide-react'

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

/* ---------------------------------------------------------------
   Custom SVG cockroach (top view, faces RIGHT, always upright)
   --------------------------------------------------------------- */
// [attachX, attachY, endX, endY, side]  side: -1 = top legs, 1 = bottom legs
const ROACH_LEGS = [
  [47, 12, 55, 2, -1],
  [36, 11, 34, 1, -1],
  [25, 12, 14, 2, -1],
  [47, 20, 55, 30, 1],
  [36, 21, 34, 31, 1],
  [25, 20, 14, 30, 1],
]

function Cockroach() {
  return (
    <svg
      viewBox="0 0 76 32"
      width="68"
      height="29"
      role="img"
      aria-label="Cockroach"
      className="roach-body overflow-visible"
    >
      <defs>
        <linearGradient id="roachShell" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E08A2E" />
          <stop offset="0.55" stopColor="#B05A16" />
          <stop offset="1" stopColor="#7A3A0C" />
        </linearGradient>
        <linearGradient id="roachPronotum" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F0A24A" />
          <stop offset="1" stopColor="#A5530F" />
        </linearGradient>
      </defs>

      {/* ground shadow */}
      <ellipse cx="36" cy="30" rx="26" ry="2.2" fill="rgba(0,0,0,0.45)" />

      {/* antennae */}
      <path
        className="roach-antenna"
        d="M64 13 C 70 8, 74 4, 76 1"
        fill="none"
        stroke="#F3C27A"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        className="roach-antenna roach-antenna-b"
        d="M64 19 C 70 24, 74 28, 76 31"
        fill="none"
        stroke="#F3C27A"
        strokeWidth="1.1"
        strokeLinecap="round"
      />

      {/* legs */}
      {ROACH_LEGS.map(([ax, ay, ex, ey], i) => (
        <line
          key={i}
          x1={ax}
          y1={ay}
          x2={ex}
          y2={ey}
          stroke="#F3C27A"
          strokeWidth="1.8"
          strokeLinecap="round"
          className={i % 2 === 0 ? 'roach-leg roach-leg-a' : 'roach-leg roach-leg-b'}
          style={{ transformOrigin: `${ax}px ${ay}px` }}
        />
      ))}

      {/* abdomen / wings */}
      <ellipse
        cx="28"
        cy="16"
        rx="23"
        ry="9.5"
        fill="url(#roachShell)"
        stroke="#FFD9A0"
        strokeWidth="1"
      />
      {/* wing split + ribs */}
      <path d="M8 16 H48" stroke="#5A2A06" strokeWidth="1" opacity="0.8" />
      <path
        d="M16 9 Q22 16 16 23 M26 7.5 Q32 16 26 24.5 M36 8 Q41 16 36 24"
        fill="none"
        stroke="#5A2A06"
        strokeWidth="0.8"
        opacity="0.55"
      />
      {/* wing shine */}
      <ellipse cx="26" cy="12" rx="13" ry="2" fill="rgba(255,235,200,0.35)" />

      {/* pronotum (shield behind head) */}
      <ellipse
        cx="52"
        cy="16"
        rx="9"
        ry="7.5"
        fill="url(#roachPronotum)"
        stroke="#FFD9A0"
        strokeWidth="1"
      />
      <ellipse cx="52" cy="16" rx="4.8" ry="3.6" fill="#6B3207" opacity="0.7" />

      {/* head */}
      <circle cx="62" cy="16" r="4.4" fill="#5A2A06" stroke="#FFD9A0" strokeWidth="1" />
      <circle cx="63.6" cy="14.2" r="1.1" fill="#FFF3D6" />
      <circle cx="63.6" cy="17.8" r="1.1" fill="#FFF3D6" />
    </svg>
  )
}

/* ---------------------------------------------------------------
   Custom SVG termite (top view, faces RIGHT)
   --------------------------------------------------------------- */
function Termite() {
  return (
    <svg
      viewBox="0 0 48 22"
      width="42"
      height="19"
      role="img"
      aria-label="Termite"
      className="termite-body overflow-visible"
    >
      <ellipse cx="22" cy="20" rx="16" ry="1.6" fill="rgba(0,0,0,0.4)" />

      {/* legs */}
      {[
        [30, 8, 34, 1],
        [22, 8, 20, 1],
        [14, 8, 8, 1],
        [30, 14, 34, 21],
        [22, 14, 20, 21],
        [14, 14, 8, 21],
      ].map(([ax, ay, ex, ey], i) => (
        <line
          key={i}
          x1={ax}
          y1={ay}
          x2={ex}
          y2={ey}
          stroke="#F4E4BE"
          strokeWidth="1.3"
          strokeLinecap="round"
          className={i % 2 === 0 ? 'roach-leg roach-leg-b' : 'roach-leg roach-leg-a'}
          style={{ transformOrigin: `${ax}px ${ay}px` }}
        />
      ))}

      {/* antennae */}
      <path d="M43 9 Q46 5 48 3" stroke="#F4E4BE" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M43 13 Q46 17 48 19" stroke="#F4E4BE" strokeWidth="1" fill="none" strokeLinecap="round" />

      {/* abdomen */}
      <ellipse cx="13" cy="11" rx="12" ry="6.2" fill="#F1DCA8" stroke="#8A5A2B" strokeWidth="0.9" />
      <path d="M7 5.6 V16.4 M12 4.9 V17.1 M17 5.2 V16.8" stroke="#B88A4E" strokeWidth="0.7" />
      {/* thorax */}
      <ellipse cx="29" cy="11" rx="6" ry="4.6" fill="#E3C27F" stroke="#8A5A2B" strokeWidth="0.9" />
      {/* head */}
      <circle cx="38.5" cy="11" r="4.4" fill="#C98E45" stroke="#8A5A2B" strokeWidth="0.9" />
      <circle cx="40.2" cy="9.6" r="0.9" fill="#2A1606" />
      <circle cx="40.2" cy="12.4" r="0.9" fill="#2A1606" />
    </svg>
  )
}

export default function History() {
  const sectionRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)

  const [active, setActive] = useState(false)
  const [progress, setProgress] = useState(0)
  const [isDesktop, setIsDesktop] = useState(false)
  const [maxTranslate, setMaxTranslate] = useState(0)
  const [viewportWidth, setViewportWidth] = useState(0)

  const activeMilestone = Math.min(
    milestones.length - 1,
    Math.round(progress * (milestones.length - 1))
  )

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

  // Move timeline and insects with page scroll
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

  // Keep insects within the road viewport
  const INSECT_WIDTH = 124 // termite + gap + cockroach
  const insectTravel = Math.max(0, viewportWidth - INSECT_WIDTH - 40)
  const insectLeft = 14 + insectTravel * progress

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

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                25 years of growth
              </h2>

              <p className="mt-2 text-base text-white/65">
                Every milestone has shaped the Pestcure we are today.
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
                {/* Continuously moving road dashes */}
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

              {/* Cockroach + termite running on the road (always upright, facing right) */}
              <div
                className="pointer-events-none absolute z-40"
                style={{
                  left: `${insectLeft}px`,
                  top: '213px',
                  height: '30px',
                }}
              >
                <div className="flex h-full items-center gap-3">
                  {/* Termite chasing from behind */}
                  <div className="termite-run">
                    <Termite />
                  </div>

                  {/* Cockroach running ahead */}
                  <div className="roach-run">
                    <Cockroach />
                  </div>
                  {/* <div className="roach-run">
  <img
    src="\public\home\running_rat_transparent (1).webp""
    alt="Running cockroach"
    className="w-[68px] h-[40px] object-contain"
  />
</div> */}
                </div>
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
                        className={`absolute left-0 w-full overflow-hidden rounded-2xl border p-5 text-white transition-all duration-300 ${
                          above ? 'top-0' : 'top-[250px]'
                        } ${
                          isCurrent
                            ? 'border-emerald-300/80 bg-gradient-to-br from-[#1B7949] via-[#10583A] to-[#102B23] shadow-[0_0_28px_rgba(0,173,58,0.2)]'
                            : 'border-emerald-300/20 bg-gradient-to-br from-[#17633F] via-[#104A32] to-[#102B23] shadow-[0_12px_30px_rgba(0,0,0,0.28)]'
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
                          <span className="inline-flex rounded-full border border-emerald-200/30 bg-[#00AD3A] px-3 py-1 text-sm font-bold tracking-wide text-white shadow-sm">
                            {item.year}
                          </span>

                          {isCurrent && (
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
                        className={`absolute left-1/2 z-20 w-[2px] -translate-x-1/2 transition-colors duration-300 ${
                          above
                            ? 'top-[190px] h-[20px]'
                            : 'top-[244px] h-[6px]'
                        } ${
                          isCurrent
                            ? 'bg-emerald-300 shadow-[0_0_8px_rgba(0,173,58,0.8)]'
                            : 'bg-emerald-200/50'
                        }`}
                      />

                      {/* Timeline dot */}
                      <div
                        className={`absolute left-1/2 top-[229px] z-30 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white transition-all duration-300 ${
                          isCurrent
                            ? 'scale-125 bg-[#00AD3A] shadow-[0_0_0_5px_rgba(0,173,58,0.18),0_0_18px_rgba(0,173,58,0.85)]'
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
                  className="h-full rounded-full bg-gradient-to-r from-[#00AD3A] via-[#35E879] to-[#A1FFC1] transition-[width] duration-100"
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

            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              25 years of growth
            </h2>

            <p className="mt-3 text-base leading-relaxed text-white/75">
              Every milestone has shaped the Pestcure we are today.
            </p>
          </div>

          {/* Vertical timeline */}
          <div className="relative">
            <div className="absolute bottom-5 left-[13px] top-3 w-[3px] rounded-full bg-white/15">
              <div
                className="h-full origin-top rounded-full bg-gradient-to-b from-[#00AD3A] via-emerald-300 to-[#00AD3A]"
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
                  <div className="relative z-10 mt-5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-white bg-[#00AD3A] shadow-[0_0_0_4px_rgba(0,173,58,0.15),0_0_14px_rgba(0,173,58,0.3)]">
                    <span className="h-2 w-2 rounded-full bg-white" />
                  </div>

                  {/* Card */}
                  <article className="min-w-0 flex-1 rounded-2xl border border-emerald-300/25 bg-gradient-to-br from-[#17633F] via-[#104A32] to-[#102B23] p-5 text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)] sm:p-6">
                    <span className="inline-flex rounded-full border border-emerald-200/30 bg-[#00AD3A] px-3 py-1 text-sm font-bold text-white">
                      {item.year}
                    </span>

                    <h3 className="mt-3 text-lg font-bold leading-snug text-white sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-2 break-words text-base leading-relaxed text-white/90">
                      {item.text}
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>{`
        @keyframes pestcureRoadDashMove {
          from { background-position: 0 0; }
          to   { background-position: -52px 0; }
        }

        /* body bobbing while running (no tilting, stays upright) */
        @keyframes roachBob {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-1.5px); }
        }

        /* quick dash-and-pause scurry, like a real roach */
        @keyframes roachScurry {
          0%, 100% { transform: translateX(0); }
          30%      { transform: translateX(5px); }
          45%      { transform: translateX(5px); }
          70%      { transform: translateX(1px); }
        }

        @keyframes legSwing {
          0%, 100% { transform: rotate(-16deg); }
          50%      { transform: rotate(16deg); }
        }

        @keyframes antennaWave {
          0%, 100% { transform: rotate(-5deg); }
          50%      { transform: rotate(6deg); }
        }

        .roach-run {
          animation: roachScurry 1.6s ease-in-out infinite;
          filter: drop-shadow(0 0 5px rgba(255, 190, 110, 0.55))
                  drop-shadow(0 1px 1px rgba(0, 0, 0, 0.8));
        }

        .termite-run {
          animation: roachScurry 1.6s ease-in-out infinite;
          animation-delay: 0.18s;
          filter: drop-shadow(0 0 4px rgba(255, 235, 190, 0.5))
                  drop-shadow(0 1px 1px rgba(0, 0, 0, 0.8));
        }

        .roach-body {
          animation: roachBob 0.32s ease-in-out infinite;
        }

        .termite-body {
          animation: roachBob 0.4s ease-in-out infinite reverse;
        }

        .roach-leg-a { animation: legSwing 0.32s ease-in-out infinite; }
        .roach-leg-b { animation: legSwing 0.32s ease-in-out infinite reverse; }

        .roach-antenna {
          transform-origin: 64px 16px;
          animation: antennaWave 0.9s ease-in-out infinite;
        }
        .roach-antenna-b { animation-direction: reverse; }

        @media (prefers-reduced-motion: reduce) {
          .road-dash-animation,
          .roach-run,
          .termite-run,
          .roach-body,
          .termite-body,
          .roach-leg,
          .roach-antenna {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  )
}
