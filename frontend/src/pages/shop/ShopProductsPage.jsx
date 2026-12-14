import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Search, ShoppingBag } from 'lucide-react'
import { api } from '../../lib/api'
import { useCart } from '../../context/CartContext'

export default function ShopProductsPage() {
  const [products, setProducts] = useState([])
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('newest')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [addedId, setAddedId] = useState(null)
  const { addItem } = useCart()

  useEffect(() => {
    let alive = true
    setLoading(true)
    api(`/products${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`)
      .then((data) => {
        if (alive) setProducts(data.products || [])
      })
      .catch((err) => alive && setError(err.message))
      .finally(() => alive && setLoading(false))
    return () => {
      alive = false
    }
  }, [q])

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category || 'General'))
    return ['all', ...Array.from(set).sort()]
  }, [products])

  const visible = useMemo(() => {
    let list = [...products]
    if (category !== 'all') {
      list = list.filter((p) => (p.category || 'General') === category)
    }
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [products, category, sort])

  const onAdd = (p) => {
    addItem(p, 1)
    setAddedId(p._id)
    setTimeout(() => setAddedId((id) => (id === p._id ? null : id)), 1800)
  }

  return (
    <div className="bg-[#F7F9F7]">
      <section className="bg-pc-forest-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 text-center sm:px-6 lg:px-8">
          <p className="pc-eyebrow-light">Shop</p>
          <h1 className="pc-heading-light mt-2">Our Products</h1>
          <p className="mx-auto mt-3 max-w-2xl text-white/85">
            Professional pest-care products for homes and businesses.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-pc-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products…"
              className="w-full rounded-full border border-black/10 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-pc-green"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm outline-none focus:border-pc-green"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c === 'all' ? 'All categories' : c}
                </option>
              ))}
            </select>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm outline-none focus:border-pc-green"
            >
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name A–Z</option>
            </select>
            <Link
              to="/cart"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-pc-green px-5 py-2.5 text-sm font-semibold text-white hover:bg-pc-green-dark"
            >
              <ShoppingBag className="h-4 w-4" /> View cart
            </Link>
          </div>
        </div>

        {error ? (
          <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}. Is the backend running on port 5000?
          </p>
        ) : null}

        {loading ? (
          <p className="text-pc-muted">Loading products…</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((p) => {
              const added = addedId === p._id
              return (
                <article
                  key={p._id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm"
                >
                  <Link
                    to={`/products/${p.slug}`}
                    className="aspect-[4/3] bg-pc-mint"
                  >
                    <img
                      src={p.image || '/home/eco-friendly-pest-control.png'}
                      alt={p.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-pc-green">
                      {p.category}
                    </p>
                    <Link
                      to={`/products/${p.slug}`}
                      className="mt-1 text-lg font-extrabold text-pc-forest-text hover:text-pc-green"
                    >
                      {p.name}
                    </Link>
                    <p className="mt-1 line-clamp-2 text-sm text-pc-muted">
                      {p.shortDescription || p.description}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                      <p className="text-lg font-extrabold text-pc-green">
                        ₹{p.price}
                        {p.compareAtPrice > p.price ? (
                          <span className="ml-2 text-sm font-medium text-pc-muted line-through">
                            ₹{p.compareAtPrice}
                          </span>
                        ) : null}
                      </p>
                      <button
                        type="button"
                        onClick={() => onAdd(p)}
                        className={`inline-flex min-w-[96px] items-center justify-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-white transition duration-300 ${
                          added
                            ? 'bg-pc-green scale-105'
                            : 'bg-pc-forest-deep hover:bg-pc-green'
                        }`}
                      >
                        {added ? (
                          <>
                            <Check className="h-3.5 w-3.5" /> Added
                          </>
                        ) : (
                          'Add to cart'
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {!loading && !visible.length && !error ? (
          <p className="text-center text-pc-muted">No products found.</p>
        ) : null}
      </section>
    </div>
  )
}
