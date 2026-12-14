import { playStoreQr, playStoreUrl } from '../data/content'

export default function PlayStoreBadge({
  className = '',
  compact = false,
  light = false,
}) {
  return (
    <a
      href={playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-3 rounded-2xl border p-3 transition ${
        light
          ? 'border-white/25 bg-white/10 hover:bg-white/15'
          : 'border-black/10 bg-white hover:border-pc-green/40 hover:shadow-md'
      } ${className}`}
      aria-label="Download PestCure® app on Google Play"
    >
      <img
        src={playStoreQr}
        alt="Play Store QR code"
        className={`rounded-lg bg-white object-contain ${compact ? 'h-14 w-14' : 'h-16 w-16'}`}
        loading="lazy"
      />
      <div className="min-w-0 text-left">
        <p
          className={`text-[11px] font-semibold uppercase tracking-wide ${
            light ? 'text-white/70' : 'text-pc-muted'
          }`}
        >
          Get The App
        </p>
        <p
          className={`text-sm font-extrabold ${
            light ? 'text-white' : 'text-pc-forest-text'
          }`}
        >
          Google Play Store
        </p>
        <p
          className={`mt-0.5 text-xs ${
            light ? 'text-white/75' : 'text-pc-muted'
          }`}
        >
          Scan Or Tap To Download
        </p>
      </div>
    </a>
  )
}
