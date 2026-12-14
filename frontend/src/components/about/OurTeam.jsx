import { User } from 'lucide-react'
import { teamRoles } from '../../data/content'

export default function OurTeam() {
  return (
    <section className="bg-pc-mint">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
        <p className="pc-eyebrow">Our Team</p>
        <h2 className="pc-heading">A Collective Spirit of Excellence.</h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {teamRoles.map((member) => (
            <article
              key={`${member.name}-${member.role}`}
              className="rounded-2xl bg-white px-5 py-7 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              {member.photo ? (
                <div className="mx-auto h-24 w-24 overflow-hidden rounded-full border-2 border-pc-green/30 bg-pc-mint shadow-sm">
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-2 border-pc-green/30 bg-pc-mint text-pc-green">
                  <User className="h-10 w-10" strokeWidth={1.5} />
                </div>
              )}
              <h3 className="mt-4 text-sm font-bold text-pc-forest-text sm:text-base">
                {member.name}
              </h3>
              <p className="mt-1 text-xs leading-snug text-pc-muted sm:text-sm">
                {member.role}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
