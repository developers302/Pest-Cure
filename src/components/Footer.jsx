
import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaGoogle,
} from 'react-icons/fa'

import Logo from './Logo'
import PlayStoreBadge from './PlayStoreBadge'
import {
  addresses,
  dummy,
  exploreLinks,
  footerMoreLinks,
  footerServices,
  socialLinks,
} from '../data/content'

// Social Media Icons
const iconMap = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  LinkedIn: FaLinkedinIn,
  YouTube: FaYoutube,
  Google: FaGoogle,
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden text-white">

      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={dummy.footerTeam}
          alt=""
          className="h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-pc-forest/80" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-8">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand Section */}
          <div>
            <Link to="/" className="inline-flex rounded-xl bg-white/95 px-3 py-2">
              <Logo className="[&_img]:h-14 [&_img]:sm:h-16 [&_img]:lg:h-16" />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/85">
              Professional, Eco-Friendly Pest Control. Delhi NCR — PAN INDIA
              Presence — Since 2001
            </p>

            {/* Social Media */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {socialLinks.map((item) => {
                const Icon = iconMap[item.label]

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    title={item.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-pc-forest"
                  >
                    {Icon ? (
                      <Icon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                    ) : (
                      '↗'
                    )}
                  </a>
                )
              })}
            </div>
          </div>

          {/* Explore Section */}
          <div>
            <p className="text-sm font-bold">Explore</p>

            <ul className="mt-4 space-y-2">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-sm text-white/85 transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Help Section */}
          <div>
            <p className="text-sm font-bold">Services</p>

            <ul className="mt-4 space-y-2">
              {footerServices
                .filter(
                  (link) =>
                    ![
                      'Anti-Termite Treatment',
                      'Rat Management',
                    ].includes(link.label)
                )
                .map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-white/85 transition-colors duration-300 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
            </ul>

            <p className="mt-6 text-sm font-bold">Important Links</p>

            <ul className="mt-4 space-y-2">
              {footerMoreLinks
                .filter((link) => link.label !== 'FAQs')
                .map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-white/85 transition-colors duration-300 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Quick Locations */}
          <div>
            <p className="text-sm font-bold">Quick Locations</p>

            <div className="mt-4 space-y-5">
              {addresses.map((loc) => (
                <div key={loc.title}>

                  <p className="inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-pc-green" />
                    {loc.title}
                  </p>

                  <ul className="mt-1.5 space-y-0.5 pl-5">
                    {loc.lines.map((line) => (
                      <li
                        key={line}
                        className="text-sm leading-relaxed text-white/80"
                      >
                        {line}
                      </li>
                    ))}
                  </ul>

                </div>
              ))}
            </div>
          </div>

        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-white/25 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/80">
            © Pestcure. All rights reserved.
          </p>
          <PlayStoreBadge light compact />
        </div>

      </div>
    </footer>
  )
}
