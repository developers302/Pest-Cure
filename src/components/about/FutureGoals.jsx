import { futureGoals } from '../../data/content'

export default function FutureGoals() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <p className="pc-eyebrow">Future Goals</p>
        <h2 className="pc-heading">Looking ahead. Growing with care.</h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {futureGoals.map((goal) => (
            <article
              key={goal.num}
              className="rounded-2xl border border-black/8 bg-white p-6 shadow-sm"
            >
              <p className="text-2xl font-extrabold text-pc-green">{goal.num}</p>
              <h3 className="mt-4 text-lg font-bold text-pc-forest-text">
                {goal.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-pc-muted">
                {goal.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
