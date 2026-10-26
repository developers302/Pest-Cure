import { Link } from 'react-router-dom'
import Logo from './Logo'
import { dummy, exploreLinks } from '../data/content'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden text-white">
      <div className="absolute inset-0">
        <img
          src={dummy.footerTeam}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-pc-forest/80" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <Logo light />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/85">
              Professional, Eco-Friendly Pest Control. Delhi NCR — PAN INDIA
              Presence — Since 2001
            </p>
          </div>

          <div className="lg:justify-self-end">
            <p className="text-sm font-bold">Explore Pestcure</p>
            <ul className="mt-4 space-y-2">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-white/85 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-white/25 pt-6">
          <p className="text-sm text-white/80">
            © Pestcure. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
