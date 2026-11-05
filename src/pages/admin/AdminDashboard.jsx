
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Package,
  ShoppingBag,
  ClipboardList,
  Star,
  HelpCircle,
  ArrowUpRight,
  LayoutDashboard,
  Sparkles,
} from 'lucide-react'
import { api } from '../../lib/api'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    products: 0,
    reviews: 0,
    faqs: 0,
    orders: 0,
    submissions: 0,
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    Promise.all([
      api('/products?all=1'),
      api('/reviews?all=1'),
      api('/faqs?all=1'),
      api('/orders'),
      (sessionStorage.getItem('pc_submission_token')
        ? api('/submissions', {
            headers: {
              'X-Submission-Token': sessionStorage.getItem('pc_submission_token'),
            },
          })
        : Promise.resolve({ submissions: null })
      ).catch(() => ({ submissions: null })),
    ])
      .then(([p, r, f, o, s]) => {
        if (!active) return

        setStats({
          products: p.products?.length || 0,
          reviews: r.reviews?.length || 0,
          faqs: f.faqs?.length || 0,
          orders: o.orders?.length || 0,
          submissions: s.submissions ? s.submissions.length : 'PIN',
        })
      })
      .catch((error) => {
        console.error('Dashboard stats error:', error)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const cards = [
    {
      label: 'Total Products',
      value: stats.products,
      to: '/admin/products',
      icon: Package,
      color: 'from-emerald-500 to-green-700',
      light: 'bg-emerald-50',
      description: 'Manage your product catalogue',
    },
    {
      label: 'Total Orders',
      value: stats.orders,
      to: '/admin/orders',
      icon: ShoppingBag,
      color: 'from-blue-500 to-indigo-600',
      light: 'bg-blue-50',
      description: 'View and manage customer orders',
    },
    {
      label: 'Submissions',
      value: stats.submissions,
      to: '/admin/submissions',
      icon: ClipboardList,
      color: 'from-orange-400 to-orange-600',
      light: 'bg-orange-50',
      description: 'Customer enquiries and requests',
    },
    {
      label: 'Customer Reviews',
      value: stats.reviews,
      to: '/admin/reviews',
      icon: Star,
      color: 'from-amber-400 to-yellow-600',
      light: 'bg-amber-50',
      description: 'Manage customer feedback',
    },
    {
      label: 'FAQs',
      value: stats.faqs,
      to: '/admin/faqs',
      icon: HelpCircle,
      color: 'from-violet-500 to-purple-700',
      light: 'bg-violet-50',
      description: 'Manage frequently asked questions',
    },
  ]

  return (
    <div className="min-h-full space-y-8 rounded-3xl bg-[#F4F8F3] px-4 pb-6 pt-2 sm:px-6 sm:pb-6 sm:pt-3 lg:px-8 lg:pb-4 lg:pt-0">

      {/* Welcome Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#06361D] via-[#087D3C] to-[#00AD3A] p-6 text-white shadow-lg sm:p-8">
        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/10" />
        <div className="absolute -bottom-28 right-36 h-64 w-64 rounded-full border-[30px] border-white/10" />

        <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-white/90">
              <Sparkles size={14} />
              ADMIN CONTROL PANEL
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Dashboard Overview
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-white/80 sm:text-base">
              Welcome back! Manage your products, orders, customer
              enquiries.
            </p>
          </div>

          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-inner backdrop-blur-sm">
            <LayoutDashboard size={32} />
          </div>
        </div>
      </div>

      {/* Section Heading */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00AD3A]">
            Your Business
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#06361D]">
            Quick Statistics
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            A quick look at your website activity.
          </p>
        </div>

        <div className="rounded-xl border border-[#00AD3A]/15 bg-white px-4 py-2 text-xs font-semibold text-[#087D3C] shadow-sm">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#00AD3A]" />
          Live Dashboard
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon

          return (
            <Link
              key={card.label}
              to={card.to}
              className="group relative overflow-hidden rounded-2xl border border-[#E6EEE5] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#00AD3A]/40 hover:shadow-xl hover:shadow-green-900/5 sm:p-6"
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#F4F8F3] transition-transform duration-500 group-hover:scale-150" />

              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-500">
                    {card.label}
                  </p>

                  <p className="mt-4 text-4xl font-extrabold tracking-tight text-[#06361D]">
                    {loading ? (
                      <span className="inline-block h-10 w-14 animate-pulse rounded-lg bg-gray-100" />
                    ) : (
                      card.value
                    )}
                  </p>
                </div>

                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.color} text-white shadow-lg transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110`}
                >
                  <Icon size={23} strokeWidth={2.2} />
                </div>
              </div>

              <div className="relative z-10 mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                <p className="text-xs text-gray-400">
                  {card.description}
                </p>

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F0F8F0] text-[#087D3C] transition-all duration-300 group-hover:bg-[#00AD3A] group-hover:text-white">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Bottom Information */}
      <div className="rounded-2xl border border-[#DCEBDD] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF8ED] text-[#087D3C]">
            <Sparkles size={21} />
          </div>

          <div>
            <h3 className="font-bold text-[#06361D]">
              Manage Everything in One Place
            </h3>
            <p className="mt-1 text-sm leading-6 text-gray-500">
              Select any statistics card above to quickly access and
              manage that section of your website.
            </p>
          </div>
        </div>
      </div>

    </div>
  )
}
