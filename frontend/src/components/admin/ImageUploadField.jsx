import { useState } from 'react'
import { uploadFile } from '../../lib/api'
import { mediaUrl } from '../../lib/media'

export default function ImageUploadField({
  label,
  value,
  onChange,
  hint = 'JPG, PNG, WEBP or GIF',
}) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const onFile = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setBusy(true)
    setError('')
    try {
      const url = await uploadFile(file)
      onChange(url)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="text-sm">
      <span className="font-semibold text-pc-forest-text">{label}</span>
      <div className="mt-1 overflow-hidden rounded-2xl border border-black/10 bg-[#F7F9F7]">
        {value ? (
          <img src={mediaUrl(value)} alt="" className="h-40 w-full object-cover" />
        ) : (
          <div className="flex h-40 items-center justify-center text-pc-muted">
            No image yet
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3 p-3">
          <label className="cursor-pointer rounded-full bg-pc-green px-4 py-2 text-xs font-semibold text-white">
            {busy ? 'Uploading…' : value ? 'Replace image' : 'Upload image'}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              disabled={busy}
              onChange={onFile}
            />
          </label>
          {value ? (
            <button
              type="button"
              className="text-xs font-semibold text-red-600"
              onClick={() => onChange('')}
            >
              Remove
            </button>
          ) : null}
          <span className="text-xs text-pc-muted">{hint}</span>
        </div>
      </div>
      {error ? <p className="mt-1 text-xs text-red-600">{error}</p> : null}
    </div>
  )
}
