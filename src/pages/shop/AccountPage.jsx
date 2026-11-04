
import { useEffect, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import {
  UserRound,
  Mail,
  ShieldCheck,
  LogOut,
  Package,
  ShoppingBag,
  Clock3,
  CreditCard,
  ArrowRight,
  CalendarDays,
  CircleCheck,
  Truck,
  ClipboardList,
  LayoutDashboard,
} from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'

export default function AccountPage() {
  const { user, loading, logout } = useAuth()
  const [orders, setOrders] = useState([])
  const [error, setError] = useState('')
  const [ordersLoading, setOrdersLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      setOrdersLoading(false)
      return
    }

    setOrdersLoading(true)
    api('/orders/mine')
      .then((d) => setOrders(d.orders || []))
      .catch((e) => setError(e.message || 'Unable to load orders.'))
      .finally(() => setOrdersLoading(false))
  }, [user])

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#F7F9F7]">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#DCEBDD] border-t-[#00AD3A]" />
      </div>
    )
  }

  if (!user) return <Navigate to="/login?next=/account" replace />

  const totalOrders = orders.length
  const pendingOrders = orders.filter(
    (o) => !['delivered', 'cancelled', 'completed'].includes(
      String(o.orderStatus || '').toLowerCase()
    )
  ).length
  const completedOrders = orders.filter(
    (o) => ['delivered', 'completed'].includes(
      String(o.orderStatus || '').toLowerCase()
    )
  ).length

  const getStatusStyle = (status) => {
    const value = String(status || 'pending').toLowerCase()

    if (['delivered', 'completed', 'paid'].includes(value)) {
      return 'bg-green-50 text-green-700 border-green-200'
    }

    if (['cancelled', 'failed', 'rejected'].includes(value)) {
      return 'bg-red-50 text-red-600 border-red-200'
    }

    if (['shipped', 'processing', 'confirmed'].includes(value)) {
      return 'bg-blue-50 text-blue-700 border-blue-200'
    }

    return 'bg-amber-50 text-amber-700 border-amber-200'
  }

  const formatDate = (date) => {
    if (!date) return 'Date unavailable'

    const parsed = new Date(date)
    if (Number.isNaN(parsed.getTime())) return 'Date unavailable'

    return parsed.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="min-h-screen bg-[#F5F8F4]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">

        {/* Page Heading */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#00AD3A]">
            <span className="h-2 w-2 rounded-full bg-[#00AD3A]" />
            CUSTOMER PORTAL
          </div>

          <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#06361D] sm:text-4xl">
                My Account
              </h1>
              <p className="mt-2 text-sm text-[#6B7D70] sm:text-base">
                Manage your profile and keep track of your orders.
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-[#00AD3A] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-green-900/10 transition hover:-translate-y-0.5 hover:bg-[#008F30]"
            >
              <ShoppingBag size={17} />
              Continue Shopping
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Profile Card */}
        <section className="relative mb-8 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#06361D] via-[#087D3C] to-[#00AD3A] p-6 text-white shadow-xl shadow-green-950/10 sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-28 h-72 w-72 rounded-full border-[35px] border-white/[0.07]" />
          <div className="pointer-events-none absolute -bottom-28 right-36 h-64 w-64 rounded-full bg-white/[0.06]" />

          <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-2xl font-extrabold shadow-inner sm:h-20 sm:w-20 sm:text-3xl">
                {user?.name?.trim()?.charAt(0)?.toUpperCase() || 'U'}
              </div>

              <div className="min-w-0">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]">
                    My Profile
                  </span>
                  {user?.role === 'admin' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wide">
                      <ShieldCheck size={12} />
                      Admin
                    </span>
                  )}
                </div>

                <h2 className="truncate text-2xl font-extrabold sm:text-3xl">
                  Welcome, {user?.name || 'Customer'}!
                </h2>

                <p className="mt-1 flex items-center gap-2 break-all text-sm text-white/75">
                  <Mail size={15} className="shrink-0" />
                  {user?.email}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              {user?.role === 'admin' && (
                <Link
                  to="/admin"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  <LayoutDashboard size={17} />
                  Admin Panel
                </Link>
              )}

              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#075C2D] shadow-lg transition hover:-translate-y-0.5 hover:bg-green-50"
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          </div>

          <div className="relative mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/20 pt-5 text-xs font-medium text-white/75">
            <span className="flex items-center gap-2">
              <UserRound size={14} />
              Customer Account
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck size={14} />
              Secure Account
            </span>
          </div>
        </section>

        {/* Order Statistics */}
        <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E8EEE7] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#718074]">Total Orders</p>
                <h3 className="mt-2 text-3xl font-extrabold text-[#06361D]">
                  {totalOrders}
                </h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-[#00AD3A]">
                <Package size={23} />
              </div>
            </div>
            <p className="mt-3 text-xs text-[#8B998E]">All your placed orders</p>
          </div>

          <div className="rounded-2xl border border-[#E8EEE7] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#718074]">In Progress</p>
                <h3 className="mt-2 text-3xl font-extrabold text-[#06361D]">
                  {pendingOrders}
                </h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                <Truck size={23} />
              </div>
            </div>
            <p className="mt-3 text-xs text-[#8B998E]">Orders being processed</p>
          </div>

          <div className="rounded-2xl border border-[#E8EEE7] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#718074]">Completed</p>
                <h3 className="mt-2 text-3xl font-extrabold text-[#06361D]">
                  {completedOrders}
                </h3>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                <CircleCheck size={23} />
              </div>
            </div>
            <p className="mt-3 text-xs text-[#8B998E]">Successfully completed orders</p>
          </div>
        </div>

        {/* Orders Section */}
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E5F5E9] text-[#008F30]">
                  <ClipboardList size={21} />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#06361D] sm:text-2xl">
                    My Orders
                  </h2>
                  <p className="mt-0.5 text-xs text-[#829087]">
                    Your recent purchases and payment details
                  </p>
                </div>
              </div>
            </div>

            <span className="rounded-full border border-[#DCEBDD] bg-white px-4 py-2 text-xs font-bold text-[#087D3C]">
              {totalOrders} {totalOrders === 1 ? 'Order' : 'Orders'}
            </span>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-red-100 bg-red-50 px-5 py-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {ordersLoading ? (
            <div className="rounded-2xl border border-[#E8EEE7] bg-white px-6 py-14 text-center">
              <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#DCEBDD] border-t-[#00AD3A]" />
              <p className="mt-4 text-sm font-medium text-[#718074]">
                Loading your orders...
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((o) => (
                <article
                  key={o._id}
                  className="overflow-hidden rounded-2xl border border-[#E8EEE7] bg-white shadow-sm transition hover:border-[#B9DCC0] hover:shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EDF1EC] bg-[#FBFCFA] px-5 py-4 sm:px-6">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#91A096]">
                        Order Amount
                      </p>
                      <h3 className="mt-1 text-xl font-extrabold text-[#06361D]">
                        ₹{Number(o.total || 0).toLocaleString('en-IN')}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`rounded-full border px-3 py-1.5 text-[11px] font-bold capitalize ${getStatusStyle(o.orderStatus)}`}>
                        {o.orderStatus || 'Pending'}
                      </span>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs text-[#718074]">
                        <CalendarDays size={15} className="text-[#00AD3A]" />
                        {formatDate(o.createdAt)}
                      </div>

                      <p className="text-xs font-semibold text-[#91A096]">
                        Order ID: <span className="text-[#526257]">{o._id}</span>
                      </p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
                      <div>
                        <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#8A988D]">
                          Items Ordered
                        </p>

                        <ul className="space-y-2">
                          {(o.items || []).map((i, idx) => (
                            <li
                              key={idx}
                              className="flex items-center justify-between gap-3 text-sm"
                            >
                              <span className="flex min-w-0 items-center gap-2 font-semibold text-[#304637]">
                                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EFF7EF] text-[#00AD3A]">
                                  <Package size={14} />
                                </span>
                                <span className="truncate">{i.name}</span>
                              </span>
                              <span className="shrink-0 rounded-lg bg-[#F5F8F4] px-2.5 py-1 text-xs font-bold text-[#526257]">
                                × {i.quantity}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EDF1EC] pt-4 md:min-w-[190px] md:flex-col md:items-end md:border-l md:border-t-0 md:pl-5 md:pt-0">
                        <div>
                          <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#91A096]">
                            Payment Status
                          </p>
                          <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold capitalize ${getStatusStyle(o.paymentStatus)}`}>
                            <CreditCard size={13} />
                            {o.paymentStatus || 'Pending'}
                          </span>
                        </div>

                        {o.paymentStatus === 'pending' && (
                          <Link
                            to={`/pay/${o._id}`}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00AD3A] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-green-900/10 transition hover:bg-[#008F30]"
                          >
                            Complete Payment
                            <ArrowRight size={15} />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              {!orders.length && !error && (
                <div className="rounded-[24px] border border-dashed border-[#CFE2D1] bg-white px-6 py-14 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF6EC] text-[#00AD3A]">
                    <ShoppingBag size={29} />
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-[#06361D]">
                    No Orders Yet
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#829087]">
                    You haven't placed any orders yet. Explore our products and find what you need.
                  </p>

                  <Link
                    to="/products"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#00AD3A] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-green-900/10 transition hover:-translate-y-0.5 hover:bg-[#008F30]"
                  >
                    Explore Products
                    <ArrowRight size={16} />
                  </Link>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Bottom Support Strip */}
        <div className="mt-10 flex flex-col justify-between gap-3 rounded-2xl border border-[#DCEBDD] bg-[#ECF6ED] p-5 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#00AD3A]">
              <Clock3 size={20} />
            </div>
            <div>
              <p className="text-sm font-extrabold text-[#06361D]">
                Need help with your order?
              </p>
              <p className="mt-0.5 text-xs text-[#718074]">
                Our team is here to assist you.
              </p>
            </div>
          </div>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#087D3C] transition hover:text-[#00AD3A]"
          >
            Contact Us
            <ArrowRight size={16} />
          </Link>
        </div>

      </div>
    </div>
  )
}
