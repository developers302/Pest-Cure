import { useEffect, useRef, useState } from 'react'
import { historyMilestones } from '../../data/content'

const LOGO_SRC = '/home/Pestcure%20logo%20new.png'
const DURATION_MS = 4200

const endIndex = Math.max(
  historyMilestones.findIndex((m) => m.year === '2026'),
  0,
)
const endPct =
  historyMilestones.length > 1
    ? (endIndex / (historyMilestones.length - 1)) * 100
    : 100

export default function History() {
  const sectionRef = useRef(null)
  const [active, setActive] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <p className="pc-eyebrow">History</p>
        <h2 className="pc-heading">25 years of growth</h2>

        <div className="relative mt-14 pb-2">
          {/* Desktop track — full length; green fill + logo only to 2026 */}
          <div className="pointer-events-none absolute left-[0.875rem] right-[0.875rem] top-3.5 hidden md:block">
            <div className="relative h-[3px] overflow-visible rounded-full bg-pc-mint-soft">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-pc-green-mid via-pc-green to-pc-green transition-[width] ease-out"
                style={{
                  width: active ? `${endPct}%` : '0%',
                  transitionDuration: `${DURATION_MS}ms`,
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />

              <div
                className="absolute top-1/2 h-8 w-16 -translate-y-1/2 rounded-full bg-pc-green/20 blur-md transition-all ease-out"
                style={{
                  left: active ? `calc(${endPct}% - 2rem)` : '0%',
                  opacity: active ? 0.7 : 0,
                  transitionDuration: `${DURATION_MS}ms`,
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />

              <div
                className="absolute top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center transition-all ease-out"
                style={{
                  left: active ? `${endPct}%` : '0%',
                  opacity: active ? 1 : 0,
                  transitionDuration: `${DURATION_MS}ms`,
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <div className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-pc-green bg-white shadow-[0_6px_18px_rgba(0,173,58,0.35)]">
                  <img
                    src={LOGO_SRC}
                    alt=""
                    className="h-7 w-7 object-contain mix-blend-multiply"
                  />
                  <span className="absolute -right-2 top-1/2 h-0 w-0 -translate-y-1/2 border-y-[5px] border-y-transparent border-l-[8px] border-l-pc-green drop-shadow-sm" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-10 md:grid-cols-4 md:gap-6">
            {historyMilestones.map((item, index) => {
              const delay = 350 + index * 650
              const isEndStop = item.year === '2026'
              return (
                <div
                  key={`${item.year}-${index}`}
                  className={`relative flex flex-col transition-all ease-out md:items-center md:text-center ${
                    active
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-5 opacity-0'
                  }`}
                  style={{
                    transitionDuration: '900ms',
                    transitionDelay: active ? `${delay}ms` : '0ms',
                  }}
                >
                  <div className="relative z-10 mb-4 flex items-center gap-3 md:flex-col md:gap-0">
                    <span
                      className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-pc-green transition-transform duration-700 ${
                        item.filled ? 'bg-pc-green' : 'bg-white'
                      } ${active ? 'scale-100' : 'scale-50'} ${
                        isEndStop && active
                          ? 'ring-4 ring-pc-green/20'
                          : ''
                      }`}
                      style={{ transitionDelay: active ? `${delay + 80}ms` : '0ms' }}
                    >
                      {item.filled ? (
                        <span
                          className={`absolute inset-0 rounded-full bg-pc-green/35 ${
                            active ? 'animate-[pc-pulse_2.4s_ease-out_infinite]' : ''
                          }`}
                          style={{ animationDelay: `${delay + 200}ms` }}
                        />
                      ) : null}
                    </span>

                    <div className="md:mt-5">
                      <p className="font-bold text-pc-green">{item.year}</p>
                      <p className="mt-1 max-w-[14rem] text-sm leading-snug text-pc-muted md:mx-auto">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Mobile: logo travels 2001 → 2026 */}
          <div className="pointer-events-none absolute bottom-6 left-[13px] top-2 w-[3px] md:hidden">
            <div className="relative h-full overflow-visible rounded-full bg-pc-mint-soft">
              <div
                className="absolute inset-x-0 top-0 rounded-full bg-gradient-to-b from-pc-green-mid via-pc-green to-pc-green transition-[height] ease-out"
                style={{
                  height: active ? `${endPct}%` : '0%',
                  transitionDuration: `${DURATION_MS}ms`,
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
              <div
                className="absolute left-1/2 z-20 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-pc-green bg-white shadow-[0_6px_16px_rgba(0,173,58,0.35)] transition-all ease-out"
                style={{
                  top: active ? `${endPct}%` : '0%',
                  opacity: active ? 1 : 0,
                  transitionDuration: `${DURATION_MS}ms`,
                  transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                <img
                  src={LOGO_SRC}
                  alt=""
                  className="h-6 w-6 object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pc-pulse {
          0% { transform: scale(1); opacity: 0.5; }
          70% { transform: scale(2); opacity: 0; }
          100% { transform: scale(2); opacity: 0; }
        }
      `}</style>
    </section>
  )
}
