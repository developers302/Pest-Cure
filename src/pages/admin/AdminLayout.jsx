
import { useState } from 'react'
import { Link, NavLink, Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  Star,
  HelpCircle,
  ShoppingBag,
  ClipboardList,
  Newspaper,
  Users,
  LogOut,
  ExternalLink,
  Menu,
  X,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react'

const links = [
  {
    to: '/admin',
    label: 'Dashboard',
    icon: LayoutDashboard,
    end: true,
    group: 'MAIN MENU',
  },
  {
    to: '/admin/products',
    label: 'All Products',
    icon: Package,
    end: true,
    group: 'CATALOGUE',
  },
  {
    to: '/admin/products/new',
    label: 'Add Product',
    icon: PlusCircle,
  },
  {
    to: '/admin/blogs',
    label: 'All Blogs',
    icon: Newspaper,
    end: true,
    group: 'CONTENT',
  },
  {
    to: '/admin/blogs/new',
    label: 'Add Blog',
    icon: PlusCircle,
  },
  {
    to: '/admin/reviews',
    label: 'Reviews',
    icon: Star,
    group: 'MANAGEMENT',
  },
  {
    to: '/admin/faqs',
    label: 'FAQs',
    icon: HelpCircle,
  },
  {
    to: '/admin/orders',
    label: 'Orders',
    icon: ShoppingBag,
  },
  {
    to: '/admin/submissions',
    label: 'Form Submissions',
    icon: ClipboardList,
  },
  {
    to: '/admin/admins',
    label: 'Admins',
    icon: Users,
    group: 'SETTINGS',
  },
]

export default function AdminLayout() {
  const { user, loading, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F8F3]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#00AD3A]/20 border-t-[#00AD3A]" />
          <p className="text-sm font-semibold text-[#06361D]">
            Loading Admin Panel...
          </p>
        </div>
      </div>
    )
  }

  if (!user) return <Navigate to="/login?next=/admin" replace />
  if (user.role !== 'admin') return <Navigate to="/products" replace />

  const currentPage =
    links.find((link) =>
      link.end
        ? location.pathname === link.to
        : location.pathname === link.to ||
          location.pathname.startsWith(`${link.to}/`)
    )?.label || 'Admin Panel'

  const closeMobileMenu = () => setMobileOpen(false)

  return (
    <div className="h-screen overflow-hidden bg-[#F4F8F3]">

      {/* Mobile Overlay */}
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={closeMobileMenu}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Fixed Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-[270px] flex-col overflow-hidden bg-gradient-to-b from-[#052C18] via-[#06361D] to-[#031F12] text-white shadow-2xl transition-transform duration-300 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >

        {/* Brand - Fixed */}
        <div className="flex h-[100px] shrink-0 items-center justify-between border-b border-white/10 px-6">
          <Link
            to="/admin"
            onClick={closeMobileMenu}
            className="flex items-center gap-3"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00AD3A] to-[#087D3C] shadow-lg shadow-green-950/40">
              <ShieldCheck size={27} strokeWidth={2.3} />
            </div>

            <div>
              <h2 className="text-xl font-extrabold tracking-wide">
                PESTCURE
              </h2>
              <p className="mt-0.5 text-[10px] font-bold tracking-[0.22em] text-[#7CE5A0]">
                ADMIN PANEL
              </p>
            </div>
          </Link>

          <button
            type="button"
            onClick={closeMobileMenu}
            className="rounded-lg p-2 text-white/70 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        {/* Admin Profile - Fixed */}
        <div className="mx-4 mt-5 flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#00AD3A] text-lg font-extrabold uppercase shadow-lg">
            {user.name?.charAt(0) || 'A'}
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold text-white">
              {user.name}
            </p>
            <div className="mt-1 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#45E879]" />
              <p className="text-[11px] font-medium text-white/55">
                Administrator
              </p>
            </div>
          </div>
        </div>

        {/* Navigation - Independently Scrollable */}
        <nav className="admin-sidebar-scroll min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-4 pb-5 pt-7">
          {links.map((link, index) => {
            const Icon = link.icon

            return (
              <div key={link.to}>
                {link.group && (
                  <p
                    className={`mb-3 px-3 text-[10px] font-extrabold tracking-[0.2em] text-white/35 ${
                      index === 0 ? '' : 'mt-6'
                    }`}
                  >
                    {link.group}
                  </p>
                )}

                <NavLink
                  to={link.to}
                  end={link.end}
                  onClick={closeMobileMenu}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 rounded-xl px-3.5 py-3.5 text-[13px] font-semibold transition-all duration-200 ${
                      isActive
                        ? 'bg-gradient-to-r from-[#00AD3A] to-[#087D3C] text-white shadow-lg shadow-black/20'
                        : 'text-white/65 hover:bg-white/[0.08] hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        size={19}
                        strokeWidth={isActive ? 2.5 : 2}
                        className={
                          isActive
                            ? 'text-white'
                            : 'text-white/55 transition group-hover:text-[#65E88F]'
                        }
                      />

                      <span className="min-w-0 flex-1">
                        {link.label}
                      </span>

                      {isActive && (
                        <ChevronRight size={17} className="shrink-0 text-white" />
                      )}
                    </>
                  )}
                </NavLink>
              </div>
            )
          })}
        </nav>

        {/* Sidebar Bottom - Fixed */}
        <div className="shrink-0 border-t border-white/10 bg-[#031F12]/80 p-4">
          <Link
            to="/home"
            className="mb-3 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-white/65 transition hover:bg-white/[0.08] hover:text-white"
          >
            <ExternalLink size={18} />
            <span className="flex-1">View Website</span>
            <ChevronRight size={16} />
          </Link>

          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-3 rounded-xl border border-red-400/15 bg-red-500/10 px-3 py-3.5 text-sm font-bold text-red-300 transition hover:border-red-400/30 hover:bg-red-500/20 hover:text-white"
          >
            <LogOut size={18} />
            Logout
          </button>

          <p className="mt-4 text-center text-[10px] font-medium tracking-wide text-white/25">
            PESTCURE ADMIN © 2026
          </p>
        </div>
      </aside>

      {/* Right Content Area */}
      <div className="flex h-screen min-w-0 flex-col overflow-hidden lg:pl-[270px]">

        {/* Fixed Header */}
        <header className="relative z-30 flex h-[76px] shrink-0 items-center justify-between border-b border-[#E4ECE3] bg-white/95 px-4 shadow-sm backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF8ED] text-[#087D3C] transition hover:bg-[#D9F3DF] lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-400">
                <span>Admin</span>
                <ChevronRight size={13} />
                <span className="truncate text-[#087D3C]">
                  {currentPage}
                </span>
              </div>

              <h1 className="mt-1 truncate text-base font-extrabold text-[#06361D] sm:text-lg">
                {currentPage}
              </h1>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-[#DCEBDD] bg-[#F4F8F3] px-3 py-2 sm:flex">
              <span className="h-2 w-2 rounded-full bg-[#00AD3A]" />
              <span className="text-[11px] font-bold text-[#087D3C]">
                Admin Active
              </span>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00AD3A] to-[#06361D] text-sm font-extrabold uppercase text-white shadow-md">
              {user.name?.charAt(0) || 'A'}
            </div>
          </div>
        </header>

        {/* Only Page Content Scrolls */}
        <main
          key={location.pathname}
          className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden"
        >
          <div className="min-h-full p-4 sm:p-6 lg:p-8">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Sidebar Scrollbar Styling */}
      <style>{`
        .admin-sidebar-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,0.22) transparent;
          overscroll-behavior: contain;
        }

        .admin-sidebar-scroll::-webkit-scrollbar {
          width: 5px;
        }

        .admin-sidebar-scroll::-webkit-scrollbar-track {
          background: transparent;
        }

        .admin-sidebar-scroll::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.22);
          border-radius: 20px;
        }

        .admin-sidebar-scroll::-webkit-scrollbar-thumb:hover {
          background: rgba(255,255,255,0.4);
        }
      `}</style>
    </div>
  )
}
