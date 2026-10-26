import { historyMilestones } from '../../data/content'

export default function History() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-pc-green">
          History
        </p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-pc-forest-text sm:text-4xl">
          25 years of growth
        </h2>

        <div className="relative mt-14">
          {/* Line */}
          <div className="absolute left-0 right-0 top-3.5 hidden h-px bg-black/10 md:block" />

          <div className="grid gap-10 md:grid-cols-4 md:gap-6">
            {historyMilestones.map((item) => (
              <div key={item.year} className="relative flex flex-col md:items-start">
                <div className="relative z-10 mb-4 flex items-center gap-3 md:block">
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-pc-green ${
                      item.filled ? 'bg-pc-green' : 'bg-white'
                    }`}
                  />
                  <div className="md:mt-5">
                    <p className="font-bold text-pc-green">{item.year}</p>
                    <p className="mt-1 max-w-[14rem] text-sm leading-snug text-pc-muted">
                      {item.text}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
