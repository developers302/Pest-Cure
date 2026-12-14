import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { api } from '../../lib/api'

const empty = {
  name: '',
  slug: '',
  shortDescription: '',
  description: '',
  price: '',
  compareAtPrice: '',
  category: 'General',
  image: '/home/eco-friendly-pest-control.png',
  stock: 50,
  isActive: true,
  features: '',
}

export default function AdminProductForm() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (!id) return
    api(`/products/${id}`)
      .then((d) => {
        const p = d.product
        setForm({
          name: p.name,
          slug: p.slug,
          shortDescription: p.shortDescription || '',
          description: p.description || '',
          price: p.price,
          compareAtPrice: p.compareAtPrice || '',
          category: p.category || 'General',
          image: p.image || '',
          stock: p.stock,
          isActive: p.isActive,
          features: (p.features || []).join('\n'),
        })
      })
      .catch((e) => setError(e.message))
  }, [id])

  const save = async (e) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        compareAtPrice: Number(form.compareAtPrice) || 0,
        stock: Number(form.stock) || 0,
        features: String(form.features)
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      }
      if (id) {
        await api(`/products/${id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        })
      } else {
        await api('/products', {
          method: 'POST',
          body: JSON.stringify(payload),
        })
      }
      navigate('/admin/products')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-pc-forest-text">
          {id ? 'Edit Product' : 'Add Product'}
        </h1>
        <Link
          to="/admin/products"
          className="rounded-full border border-black/10 px-4 py-2 text-sm font-semibold text-pc-forest-text hover:bg-white"
        >
          All products
        </Link>
      </div>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <form
        onSubmit={save}
        className="grid gap-3 rounded-2xl border border-black/5 bg-white p-5 sm:grid-cols-2"
      >
        {[
          ['name', 'Name', 'text'],
          ['slug', 'Slug (optional)', 'text'],
          ['category', 'Category', 'text'],
          ['price', 'Price', 'number'],
          ['compareAtPrice', 'Compare at price', 'number'],
          ['stock', 'Stock', 'number'],
          ['image', 'Image URL/path', 'text'],
        ].map(([key, label, type]) => (
          <label key={key} className="text-sm">
            <span className="font-semibold">{label}</span>
            <input
              type={type}
              inputMode={type === 'number' ? 'decimal' : undefined}
              value={form[key]}
              onChange={(e) =>
                setForm((f) => ({ ...f, [key]: e.target.value }))
              }
              className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2"
              required={key === 'name' || key === 'price'}
            />
          </label>
        ))}
        <label className="text-sm sm:col-span-2">
          <span className="font-semibold">Short description</span>
          <input
            value={form.shortDescription}
            onChange={(e) =>
              setForm((f) => ({ ...f, shortDescription: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2"
          />
        </label>
        <label className="text-sm sm:col-span-2">
          <span className="font-semibold">Description</span>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) =>
              setForm((f) => ({ ...f, description: e.target.value }))
            }
            className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2"
          />
        </label>
        <label className="text-sm sm:col-span-2">
          <span className="font-semibold">Features (one per line)</span>
          <textarea
            rows={3}
            value={form.features}
            onChange={(e) => setForm((f) => ({ ...f, features: e.target.value }))}
            className="mt-1 w-full rounded-xl border border-black/10 px-3 py-2"
          />
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input
            type="checkbox"
            checked={form.isActive}
            onChange={(e) =>
              setForm((f) => ({ ...f, isActive: e.target.checked }))
            }
          />
          Active
        </label>
        <div className="flex gap-2 sm:col-span-2">
          <button
            type="submit"
            disabled={busy}
            className="rounded-full bg-pc-green px-5 py-2.5 text-sm font-semibold text-white"
          >
            {busy ? 'Saving…' : id ? 'Update product' : 'Add product'}
          </button>
        </div>
      </form>
    </div>
  )
}
