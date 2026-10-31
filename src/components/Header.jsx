
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

import Logo from './Logo'
import ServiceSearch from './ServiceSearch'
import ServicesMegaMenu from './ServicesMegaMenu'

import { email, navLinks, phones } from '../data/content'

function isPageActive(link, isActive) {
  if (!isActive) return false

  if (link.href === '/about') return true
  if (link.label === 'Services' && link.href === '/services') return true
  // if (link.label === 'Product' && link.href === '/products') return true
  if (link.label === 'Contact' && link.href === '/contact') return true
  if (link.label === 'Blog' && link.href === '/blog') return true
  if (link.label === 'Clients' && link.href === '/clients') return true

  if (link.label === 'Certifications' && link.href === '/certificates') {
    return true
  }

  return false
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)

  // Close menus
  const closeAll = () => {
    setOpen(false)
    setMegaOpen(false)
    setMobileServicesOpen(false)
  }

  // Header Scroll Behaviour
  useEffect(() => {
    let lastY = window.scrollY

    const onScroll = () => {
      const y = window.scrollY

      if (open || megaOpen) {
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

    window.addEventListener('scroll', onScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
    }
  }, [open, megaOpen])

  // Close mobile submenu when mobile menu closes
  useEffect(() => {
    if (!open) {
      setMobileServicesOpen(false)
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 transition-transform duration-300 ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {/* Top Contact Bar */}
      <div className="bg-pc-forest-deep text-xs text-white sm:text-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <p className="font-medium tracking-wide">
            {phones[0]}
            <span className="mx-1 opacity-60">|</span>
            {phones[1]}
          </p>

          <a
            href={`mailto:${email}`}
            className="hidden font-medium hover:underline sm:inline"
          >
            {email}
          </a>
        </div>
      </div>

      {/* Main Navigation */}
      <div
        className="relative border-b border-black/5 bg-white"
        onMouseLeave={() => setMegaOpen(false)}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:gap-4 lg:px-8">

          {/* Logo */}
          <Link
            to="/home"
            className="shrink-0"
            onClick={closeAll}
          >
            <div className="origin-left scale-110">
              <Logo />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 xl:gap-8 lg:flex">
            {navLinks.map((link) =>
              link.label === 'Services' ? (
                <ServicesMegaMenu
                  key={link.label}
                  open={megaOpen}
                  onOpen={() => setMegaOpen(true)}
                  onClose={() => setMegaOpen(false)}
                  onNavigate={closeAll}
                />
              ) : (
                <NavLink
                  key={link.label}
                  to={link.href}
                  onClick={closeAll}
                  className={({ isActive }) =>
                    `whitespace-nowrap text-[17px] font-bold transition hover:text-pc-green ${
                      isPageActive(link, isActive)
                        ? 'text-pc-green'
                        : 'text-pc-dark/80'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ),
            )}
          </nav>

          {/* Search + Call Button + Mobile Toggle */}
          <div className="flex shrink-0 items-center justify-end gap-2 sm:gap-3">
            <ServiceSearch
              className="hidden w-[200px] md:block lg:w-[240px]"
              compact
            />

            <a
              href={`tel:${phones[0].replace(/\s/g, '')}`}
              className="hidden shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-pc-green px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-pc-green-dark sm:inline-flex"
            >
              CALL NOW
            </a>

            <button
              type="button"
              className="inline-flex rounded-lg p-2 text-pc-forest-text transition hover:bg-pc-mint lg:hidden"
              onClick={() => {
                setOpen((v) => !v)
                setMegaOpen(false)
              }}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu */}
        {megaOpen ? (
          <div
            className="absolute inset-x-0 top-full z-[60] hidden pt-0 lg:block"
            onMouseEnter={() => setMegaOpen(true)}
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <ServicesMegaMenu
                panel
                onClose={() => setMegaOpen(false)}
                onNavigate={closeAll}
              />
            </div>
          </div>
        ) : null}

        {/* Mobile Navigation */}
        {open ? (
          <div className="max-h-[min(80vh,720px)] overflow-y-auto border-t border-black/5 px-4 py-4 lg:hidden">
            <ServiceSearch
              className="mb-4 w-full"
              onNavigate={closeAll}
            />

            <nav className="flex flex-col gap-2">
              {navLinks.map((link) =>
                link.label === 'Services' ? (
                  <ServicesMegaMenu
                    key={link.label}
                    mobile
                    open={mobileServicesOpen}
                    onOpen={() => setMobileServicesOpen(true)}
                    onClose={() => setMobileServicesOpen(false)}
                    onNavigate={closeAll}
                  />
                ) : (
                  <NavLink
                    key={link.label}
                    to={link.href}
                    onClick={closeAll}
                    className={({ isActive }) =>
                      `rounded-lg px-3 py-2.5 text-base font-bold transition hover:bg-pc-mint ${
                        isPageActive(link, isActive)
                          ? 'text-pc-green'
                          : 'text-pc-dark'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ),
              )}

              {/* Mobile Call Button */}
              <a
                href={`tel:${phones[0].replace(/\s/g, '')}`}
                onClick={closeAll}
                className="mt-2 inline-flex justify-center whitespace-nowrap rounded-full bg-pc-green px-6 py-3 text-base font-semibold text-white transition hover:bg-pc-green-dark"
              >
                CALL NOW
              </a>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  )
}
