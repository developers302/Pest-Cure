
import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
  ShoppingBag,
  UserRound,
  X,
  Menu,
  PhoneCall,
  ArrowUpRight,
  Mail,
} from 'lucide-react'

import Logo from './Logo'
import ServiceSearch from './ServiceSearch'
import ServicesMegaMenu from './ServicesMegaMenu'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import PlayStoreBadge from './PlayStoreBadge'
import { email, navLinks, phones } from '../data/content'

function isPageActive(link, isActive) {
  if (!isActive) return false

  if (link.label === 'Home' && link.href === '/home') return true
  if (link.href === '/about') return true
  if (link.label === 'Services' && link.href === '/services') return true
  if (link.label === 'All Services' && link.href === '/all-services') return true
  if (link.label === 'Product' && link.href === '/products') return true
  if (link.label === 'Contact' && link.href === '/contact') return true
  if (link.label === 'Reviews' && link.href === '/reviews') return true
  if (link.label === 'FAQs' && link.href === '/faqs') return true
  if (link.label === 'Blog' && link.href === '/blog') return true
  if (link.label === 'Clients' && link.href === '/clients') return true

  if (link.label === 'Certifications' && link.href === '/certificates') {
    return true
  }

  return false
}

export default function Header() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)

  const { user, logout } = useAuth()
  const { count } = useCart()

  const closeSidebar = () => {
    setSidebarOpen(false)
    setMobileServicesOpen(false)
  }

  // Smart scroll behaviour
  useEffect(() => {
    let lastY = window.scrollY

    const onScroll = () => {
      const y = window.scrollY

      if (sidebarOpen) {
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
  }, [sidebarOpen])

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : ''

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeSidebar()
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [sidebarOpen])

  return (
    <>
      {/* MAIN HEADER */}
      <header
        className={`sticky top-0 z-50 bg-white transition-transform duration-500 ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div className="border-b border-[#E7EEE8] bg-white shadow-[0_4px_20px_rgba(0,40,20,0.05)]">

          {/* HEADER CONTAINER */}
          <div className="mx-auto flex h-[84px] w-full max-w-[1600px] items-center gap-5 px-5 sm:px-7 lg:gap-7 lg:px-10 xl:px-12">

            {/* LOGO - LEFT */}
            <Link
              to="/"
              onClick={closeSidebar}
              className="flex shrink-0 items-center"
              aria-label="Pest Cure® gateway"
            >
              <Logo />
            </Link>

            {/* WIDER SEARCH BAR - ORIGINAL HEIGHT */}
            <div className="hidden min-w-0 flex-1 justify-center px-3 lg:flex lg:px-5">
  <ServiceSearch
    className="w-full max-w-[680px] [&_input]:!h-[25px]"
    compact
  />
</div>

            {/* RIGHT ACTIONS */}
            <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-4 xl:gap-5">

              {/* PHONE */}
              <a
                href={`tel:${phones[0].replace(/\s|-/g, '')}`}
                className="hidden items-center gap-2 whitespace-nowrap text-sm font-bold text-[#164C2D] transition hover:text-[#0B9B4A] xl:flex"
              >
                <PhoneCall size={19} strokeWidth={2} />
                {phones[0]}
              </a>

              {/* CART */}
              <Link
                to="/cart"
                onClick={closeSidebar}
                aria-label="Shopping cart"
                className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#E2EBE4] text-[#104C2B] transition duration-300 hover:border-[#0B6B3A] hover:bg-[#EFF7F0]"
              >
                <ShoppingBag size={24} strokeWidth={1.9} />

                {count > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-pc-green px-1 text-[10px] font-bold text-white">
                    {count}
                  </span>
                )}
              </Link>

              {/* LOGIN / ACCOUNT */}
              {user ? (
                <Link
                  to="/account"
                  onClick={closeSidebar}
                  className="hidden items-center gap-2 rounded-full bg-[#0B6B3A] px-5 py-3 text-sm font-bold text-white transition duration-300 hover:bg-[#073B24] sm:flex"
                >
                  <UserRound size={19} />
                  My Account
                </Link>
              ) : (
                <Link
                  to="/login"
                  onClick={closeSidebar}
                  className="hidden items-center gap-2 rounded-full bg-[#0B6B3A] px-5 py-3 text-sm font-bold text-white transition duration-300 hover:bg-[#073B24] sm:flex"
                >
                  <UserRound size={19} />
                  Login
                </Link>
              )}

              {/* MENU - RIGHT */}
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open menu"
                aria-expanded={sidebarOpen}
                className="group flex h-14 w-14 items-center justify-center rounded-full bg-[#073B24] text-white shadow-md transition-all duration-300 hover:scale-105 hover:bg-[#0B6B3A] hover:shadow-lg"
              >
                <Menu
                  size={28}
                  strokeWidth={2.2}
                  className="transition-transform duration-300 group-hover:scale-110"
                />
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* SIDEBAR OVERLAY */}
      <div
        onClick={closeSidebar}
        className={`fixed inset-0 z-[90] bg-[#061B10]/65 backdrop-blur-[3px] transition-opacity duration-500 ${
          sidebarOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
      />

      {/* RIGHT SLIDING SIDEBAR */}
      <aside
        className={`fixed right-0 top-0 z-[100] flex h-[100dvh] w-full max-w-[430px] flex-col bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!sidebarOpen}
      >

        {/* SIDEBAR HEADER */}
        <div className="flex items-center justify-between border-b border-[#E9F0EA] px-5 py-5 sm:px-7">

          <Link to="/" onClick={closeSidebar} aria-label="Pest Cure® gateway">
            <Logo />
          </Link>

          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close menu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F0F6F1] text-[#073B24] transition hover:rotate-90 hover:bg-[#0B6B3A] hover:text-white"
          >
            <X size={23} />
          </button>

        </div>

        {/* SIDEBAR BODY */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">

          {/* INTRO */}
          <div className="mb-6">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#0B9B4A]">
              Explore Pest Cure®
            </span>

            <h2 className="mt-2 text-3xl font-black tracking-tight text-[#123B25]">
              Discover
              <span className="text-[#0B9B4A]"> More</span>
            </h2>

            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Professional pest control solutions for healthier and safer spaces
            </p>
          </div>

          {/* MOBILE SEARCH */}
          <div className="mb-6 lg:hidden">
            <ServiceSearch
              className="w-full"
              onNavigate={closeSidebar}
            />
          </div>

          {/* NAVIGATION */}
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
              Main Navigation
            </span>
            <span className="ml-4 h-px flex-1 bg-[#E9F0EA]" />
          </div>

          <nav className="flex flex-col gap-1.5">

            {navLinks.map((link, index) => (
              <div
                key={link.label}
                className="animate-[sidebarItem_0.4s_ease_both]"
                style={{ animationDelay: `${index * 55}ms` }}
              >
                {link.label === 'Services' ? (
                  <ServicesMegaMenu
                    mobile
                    open={mobileServicesOpen}
                    onOpen={() => setMobileServicesOpen(true)}
                    onClose={() => setMobileServicesOpen(false)}
                    onNavigate={closeSidebar}
                  />
                ) : (
                  <NavLink
                    to={link.href}
                    onClick={closeSidebar}
                    className={({ isActive }) => `
                      group flex items-center justify-between rounded-xl px-4 py-3.5
                      text-[15px] font-bold transition-all duration-300
                      ${
                        isPageActive(link, isActive)
                          ? 'bg-[#EAF5EC] text-[#0B6B3A]'
                          : 'text-[#294A35] hover:bg-[#F1F7F2] hover:pl-5 hover:text-[#0B6B3A]'
                      }
                    `}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      size={17}
                      className="text-gray-400 transition group-hover:text-[#0B6B3A]"
                    />
                  </NavLink>
                )}
              </div>
            ))}

          </nav>

          {/* ACCOUNT */}
          <div className="mt-7 border-t border-[#E9F0EA] pt-6">

            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
              Your Account
            </span>

            {user ? (
              <div className="mt-3 flex flex-col gap-2">

                <Link
                  to="/account"
                  onClick={closeSidebar}
                  className="flex items-center gap-3 rounded-xl bg-[#F0F7F1] p-4 text-sm font-bold text-[#0B6B3A]"
                >
                  <UserRound size={19} />
                  My Account
                </Link>

                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    onClick={closeSidebar}
                    className="rounded-xl p-4 text-sm font-bold text-[#164C2D] hover:bg-[#F0F7F1]"
                  >
                    Admin Panel
                  </Link>
                )}

                <button
                  type="button"
                  onClick={() => {
                    logout()
                    closeSidebar()
                  }}
                  className="rounded-xl bg-[#073B24] p-3.5 text-left text-sm font-bold text-white hover:bg-[#0B6B3A]"
                >
                  Logout
                </button>

              </div>
            ) : (
              <div className="mt-3 flex flex-col gap-2">
                <Link
                  to="/login"
                  onClick={closeSidebar}
                  className="flex items-center gap-3 rounded-xl bg-[#0B6B3A] p-4 text-sm font-bold text-white hover:bg-[#073B24]"
                >
                  <UserRound size={19} />
                  Login
                </Link>

                <Link
                  to="/signup"
                  onClick={closeSidebar}
                  className="rounded-xl border border-[#0B6B3A]/20 p-4 text-sm font-bold text-[#0B6B3A] hover:bg-[#F0F7F1]"
                >
                  Create account
                </Link>
              </div>
            )}

          </div>

          <div className="mt-7">
            <PlayStoreBadge compact stacked />
          </div>

          {/* CONTACT CARD */}
          <div className="relative mt-7 overflow-hidden rounded-2xl bg-gradient-to-br from-[#073B24] to-[#0B7840] p-5 text-white">

            <span className="relative text-[10px] font-bold uppercase tracking-[0.2em] text-[#A8E5B8]">
              Need Help?
            </span>

            <h3 className="mt-2 text-xl font-extrabold">
              Let's protect your space
            </h3>

            <p className="mt-1 text-xs leading-relaxed text-white/75">
              Talk to our experts for professional pest control assistance
            </p>

            <a
              href={`tel:${phones[0].replace(/\s/g, '')}`}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-xs font-bold text-[#073B24] transition hover:bg-[#DDF5E3]"
            >
              <PhoneCall size={15} />
              Call Now
              <ArrowUpRight size={14} />
            </a>

          </div>

        </div>

        {/* SIDEBAR FOOTER */}
        <div className="border-t border-[#E9F0EA] bg-[#F8FBF8] px-5 py-4 sm:px-7">

          <a
            href={`mailto:${email}`}
            className="flex items-center gap-2 text-xs font-semibold text-[#526B59] hover:text-[#0B6B3A]"
          >
            <Mail size={15} />
            {email}
          </a>

          <div className="mt-2 flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-wide text-gray-400">
              Pest Cure® · SINCE 2001
            </span>

            <span className="text-[10px] font-bold text-[#0B6B3A]">
              PAN INDIA
            </span>
          </div>

        </div>

      </aside>

      <style>{`
        @keyframes sidebarItem {
          from {
            opacity: 0;
            transform: translateX(18px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          aside,
          aside * {
            animation: none !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </>
  )
}
