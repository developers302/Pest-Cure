import { User } from 'lucide-react'
import { teamRoles } from '../../data/content'

export default function OurTeam() {
  return (
    <section className="bg-pc-mint">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-pc-green">
          Our Team
        </p>
        <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-pc-forest-text sm:text-4xl">
          Skilled people, service-first
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {teamRoles.map((member) => (
            <article
              key={member.role}
              className="rounded-2xl bg-white px-6 py-8 text-center shadow-sm"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-pc-green/30 bg-pc-mint text-pc-green">
                <User className="h-9 w-9" strokeWidth={1.5} />
              </div>
              <h3 className="mt-5 font-bold text-pc-forest-text">{member.name}</h3>
              <p className="mt-1 text-sm text-pc-muted">{member.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
