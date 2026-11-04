import { useEffect, useMemo, useState } from 'react'
import { api } from '../../lib/api'

export default function AdminOrders() {
  const [orders, setOrders] = useState([])
  const [status, setStatus] = useState('')
  const [payment, setPayment] = useState('')
  const [q, setQ] = useState('')

  const load = () => api('/orders').then((d) => setOrders(d.orders || []))
  useEffect(() => {
    load()
  }, [])

  const filtered = useMemo(() => {
    return orders.filter((o) => {
      if (status && o.orderStatus !== status) return false
      if (payment && o.paymentStatus !== payment) return false
      const s = q.trim().toLowerCase()
      if (!s) return true
      return (
        o.user?.name?.toLowerCase().includes(s) ||
        o.user?.email?.toLowerCase().includes(s) ||
        o._id?.toLowerCase().includes(s) ||
        o.items?.some((i) => i.name.toLowerCase().includes(s))
      )
    })
  }, [orders, status, payment, q])

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-pc-forest-text">Orders</h1>
          <p className="mt-1 text-sm text-pc-muted">
            {filtered.length} of {orders.length} orders
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name, email, product…"
            className="rounded-xl border border-black/10 bg-white px-3 py-2 text-sm"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="rounded-xl border border-black/10 bg-white px-3 py-2 text-sm"
          >
            <option value="">All order status</option>
            {['placed', 'confirmed', 'shipped', 'delivered', 'cancelled'].map(
              (s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ),
            )}
          </select>
          <select
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            className="rounded-xl border border-black/10 bg-white px-3 py-2 text-sm"
          >
            <option value="">All payment</option>
            {['pending', 'paid', 'failed'].map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        {filtered.map((o) => (
          <div
            key={o._id}
            className="rounded-2xl border border-black/5 bg-white p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-bold text-pc-forest-text">
                  ₹{o.total} · {o.paymentStatus} · {o.orderStatus}
                </p>
                <p className="text-sm text-pc-muted">
                  {o.user?.name} · {o.user?.email}
                </p>
                <p className="text-xs text-pc-muted">
                  Delivery ₹{o.deliveryCharge}
                  {o.shippingAddress?.pincode
                    ? ` · PIN ${o.shippingAddress.pincode}`
                    : ''}
                  {' · '}
                  {new Date(o.createdAt).toLocaleString()}
                </p>
              </div>
              <select
                value={o.orderStatus}
                onChange={async (e) => {
                  await api(`/orders/${o._id}/status`, {
                    method: 'PATCH',
                    body: JSON.stringify({ orderStatus: e.target.value }),
                  })
                  await load()
                }}
                className="rounded-xl border border-black/10 px-3 py-2 text-sm"
              >
                {['placed', 'confirmed', 'shipped', 'delivered', 'cancelled'].map(
                  (s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ),
                )}
              </select>
            </div>
            <ul className="mt-3 text-sm text-pc-body">
              {o.items.map((i, idx) => (
                <li key={idx}>
                  {i.name} × {i.quantity}
                </li>
              ))}
            </ul>
          </div>
        ))}
        {!filtered.length ? (
          <p className="text-pc-muted">No orders match your filters.</p>
        ) : null}
      </div>
    </div>
  )
}
