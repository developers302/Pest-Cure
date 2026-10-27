const fieldClass =
  'w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-pc-forest-text outline-none transition placeholder:text-pc-muted focus:border-pc-green'

export default function ServiceEnquiryForm({ detail, serviceTitle }) {
  return (
    <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:p-7">
      <h3 className="text-xl font-extrabold text-pc-forest-text">
        {detail.formTitle}
      </h3>
      <p className="mt-1 text-sm text-pc-muted">
        Enquire about <span className="font-semibold">{serviceTitle}</span>
      </p>

      <form onSubmit={(e) => e.preventDefault()} className="mt-6 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-pc-forest-text">
            Full name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="Your name"
            className={fieldClass}
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-pc-forest-text">
            Phone <span className="text-red-500">*</span>
          </label>
          <input type="tel" required placeholder="+91" className={fieldClass} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-pc-forest-text">
            {detail.formMessageLabel} <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={4}
            required
            placeholder={detail.formMessagePlaceholder}
            className={`${fieldClass} resize-none`}
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-full bg-pc-green px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-pc-green-dark"
        >
          {detail.formButton}
        </button>
      </form>
    </div>
  )
}
