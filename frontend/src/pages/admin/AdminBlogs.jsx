import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { api } from '../../lib/api'
import { mediaUrl } from '../../lib/media'

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState([])
  const [error, setError] = useState('')

  const load = () => api('/blogs?all=1').then((d) => setBlogs(d.blogs || []))

  useEffect(() => {
    load().catch((e) => setError(e.message))
  }, [])

  const remove = async (id) => {
    if (!confirm('Delete this blog?')) return
    await api(`/blogs/${id}`, { method: 'DELETE' })
    await load()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-pc-forest-text">All Blogs</h1>
          <p className="mt-1 text-sm text-pc-muted">
            Published posts use the same layout as the public blog.
          </p>
        </div>
        <Link
          to="/admin/blogs/new"
          className="inline-flex items-center gap-2 rounded-full bg-pc-green px-5 py-2.5 text-sm font-semibold text-white hover:bg-pc-green-dark"
        >
          <Plus className="h-4 w-4" /> Add blog
        </Link>
      </div>
      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {blogs.map((post) => (
          <article
            key={post._id}
            className="overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm"
          >
            <div className="aspect-[16/10] bg-pc-mint">
              {post.image ? (
                <img src={mediaUrl(post.image)} alt="" className="h-full w-full object-cover" />
              ) : null}
            </div>
            <div className="p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-pc-green">
                {post.categoryLabel}
                {post.featured ? ' · Featured' : ''}
                {!post.isPublished ? ' · Draft' : ''}
              </p>
              <h2 className="mt-1 text-lg font-extrabold text-pc-forest-text">
                {post.title}
              </h2>
              <p className="mt-1 line-clamp-2 text-sm text-pc-muted">{post.excerpt}</p>
              <p className="mt-2 text-xs text-pc-muted">
                {post.date} · {post.readTime}
              </p>
              <div className="mt-4 flex gap-2">
                <Link
                  to={`/admin/blogs/${post._id}/edit`}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-pc-forest-deep px-3 py-2 text-xs font-bold text-white"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit
                </Link>
                <button
                  type="button"
                  onClick={() => remove(post._id)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-red-200 px-3 py-2 text-xs font-bold text-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {!blogs.length && !error ? (
        <p className="rounded-2xl border border-dashed border-black/10 bg-white px-6 py-10 text-center text-pc-muted">
          No blogs yet.
        </p>
      ) : null}
    </div>
  )
}
