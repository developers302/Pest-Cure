/** Equal-size client logo tile — keeps small logos visually consistent */
export default function ClientLogo({
  src,
  name,
  className = '',
  imgClassName = '',
}) {
  return (
    <div
      className={`flex aspect-[5/3] items-center justify-center overflow-hidden rounded-2xl border border-black/5 bg-white p-3 shadow-sm sm:p-4 ${className}`}
      title={name}
    >
      <img
        src={src}
        alt={name || ''}
        className={`h-[72%] w-[88%] object-contain object-center ${imgClassName}`}
        loading="lazy"
      />
    </div>
  )
}
