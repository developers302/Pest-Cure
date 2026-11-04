import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { api } from '../../lib/api'

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [error, setError] = useState('')
  const [q, setQ] = useState('')

  const load = () =>
    api('/products?all=1').then((d) => setProducts(d.products || []))

  useEffect(() => {
    load().catch((e) => setError(e.message))
  }, [])

  const remove = async (id) => {
    if (!confirm('Delete this product?')) return
    await api(`/products/${id}`, { method: 'DELETE' })
    await load()
  }

  const filtered = products.filter((p) => {
    const s = q.trim().toLowerCase()
    if (!s) return true
    return (
      p.name.toLowerCase().includes(s) ||
      (p.category || '').toLowerCase().includes(s)
    )
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-pc-forest-text">
          All Products
        </h1>
        <Link
          to="/admin/products/new"
          className="inline-flex items-center gap-2 rounded-full bg-pc-green px-5 py-2.5 text-sm font-semibold text-white hover:bg-pc-green-dark"
        >
          <Plus className="h-4 w-4" /> Add product
        </Link>
      </div>

      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search products…"
        className="w-full max-w-md rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm outline-none focus:border-pc-green"
      />

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((p) => (
          <article
            key={p._id}
            className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm"
          >
            <div className="aspect-[16/10] bg-pc-mint">
              <img
                src={p.image || '/home/eco-friendly-pest-control.png'}
                alt={p.name}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-pc-green">
                {p.category}
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-pc-forest-text">
                {p.name}
              </h2>
              <p className="mt-1 text-sm text-pc-muted line-clamp-2">
                {p.shortDescription || p.description}
              </p>
              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="font-extrabold text-pc-green">
                  ₹{p.price}
                  <span className="ml-2 text-xs font-medium text-pc-muted">
                    Stock {p.stock} · {p.isActive ? 'Active' : 'Hidden'}
                  </span>
                </p>
              </div>
              <div className="mt-4 flex gap-2">
                <Link
                  to={`/admin/products/${p._id}/edit`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-pc-forest-deep px-3 py-2 text-xs font-bold text-white hover:bg-pc-green"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </Link>
                <button
                  type="button"
                  onClick={() => remove(p._id)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-red-200 px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {!filtered.length ? (
        <p className="rounded-2xl border border-dashed border-black/10 bg-white px-6 py-10 text-center text-pc-muted">
          No products yet.{' '}
          <Link to="/admin/products/new" className="font-semibold text-pc-green">
            Add your first product
          </Link>
        </p>
      ) : null}
    </div>
  )
}
