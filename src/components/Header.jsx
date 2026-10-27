import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import { email, navLinks, phones } from '../data/content'

function isPageActive(link, isActive) {
  if (!isActive) return false
  if (link.href === '/about') return true
  if (link.label === 'Services' && link.href === '/services') return true
  if (link.label === 'Product' && link.href === '/products') return true
  if (link.label === 'Contact' && link.href === '/contact') return true
  if (link.label === 'Blog' && link.href === '/blog') return true
  return false
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY

    const onScroll = () => {
      const y = window.scrollY
      if (open) {
        setHidden(false)
        lastY = y
        return
      }
      if (y < 40) {
        setHidden(false)
      } else if (y > lastY + 6) {
        setHidden(true)
      } else if (y < lastY - 6) {
        setHidden(false)
      }
      lastY = y
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 transition-transform duration-300 ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="bg-pc-forest-deep text-xs text-white sm:text-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <p className="font-medium tracking-wide">
            {phones[0]} <span className="mx-1 opacity-60">|</span> {phones[1]}
          </p>
          <a
            href={`mailto:${email}`}
            className="hidden font-medium hover:underline sm:inline"
          >
            {email}
          </a>
        </div>
      </div>

      <div className="border-b border-black/5 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
          <Link to="/home" className="shrink-0" onClick={() => setOpen(false)}>
            <Logo />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.label}
                to={link.href}
                className={({ isActive }) =>
                  `text-[15px] font-medium transition hover:text-pc-green ${
                    isPageActive(link, isActive)
                      ? 'font-bold text-pc-green'
                      : 'text-pc-dark/80'
                  }`
                }
              >
                {({ isActive }) =>
                  isPageActive(link, isActive) && link.href === '/about'
                    ? link.label.toUpperCase()
                    : link.label
                }
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${phones[0].replace(/\s/g, '')}`}
              className="hidden rounded-full bg-pc-green px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-pc-green-dark sm:inline-flex"
            >
              Call now
            </a>
            <button
              type="button"
              className="inline-flex rounded-lg p-2 text-pc-forest-text lg:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="border-t border-black/5 px-4 py-4 lg:hidden">
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-2 py-2 text-sm font-medium hover:bg-pc-mint ${
                      isPageActive(link, isActive)
                        ? 'font-bold text-pc-green'
                        : 'text-pc-dark'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <a
                href={`tel:${phones[0].replace(/\s/g, '')}`}
                className="mt-1 inline-flex justify-center rounded-full bg-pc-green px-6 py-2.5 text-sm font-semibold text-white"
              >
                Call now
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
