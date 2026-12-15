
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
            <p className="text-base font-extrabold tracking-wide text-white sm:text-lg">
              Explore
            </p>

            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-base font-medium text-white/90 transition-colors duration-300 hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Section */}
          <div>
            <p className="text-base font-extrabold tracking-wide text-white sm:text-lg">
              Services
            </p>

            <ul className="mt-4 space-y-2.5">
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
                      className="text-base font-medium text-white/90 transition-colors duration-300 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Quick Links + App download */}
          <div>
            <p className="text-base font-extrabold tracking-wide text-white sm:text-lg">
              Quick Links
            </p>

            <ul className="mt-4 space-y-2.5">
              {footerMoreLinks
                .filter((link) => link.label !== 'FAQs')
                .map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-base font-medium text-white/90 transition-colors duration-300 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
            </ul>

            <div className="mt-8">
              <p className="text-base font-extrabold tracking-wide text-white sm:text-lg">
                Download Our App
              </p>
              <p className="mt-2 text-sm text-white/75">
                Book services and shop products on the go.
              </p>
              <div className="mt-4">
                <PlayStoreBadge light large showCopy={false} />
              </div>
            </div>
          </div>

        </div>

        <div className="mt-8 border-t border-white/25 pt-6">
          <p className="text-sm text-white/80 sm:text-[15px]">
            © Pestcure. All rights reserved.{' '}
            <span className="text-white/50">·</span> Design and developed by{' '}
            <a
              href="https://theinsynccircle.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline decoration-white/40 underline-offset-2 transition hover:decoration-white"
            >
              TIC
            </a>
          </p>
        </div>

      </div>
    </footer>
  )
}
