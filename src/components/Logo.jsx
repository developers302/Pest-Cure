export default function Logo({ className = '', light = false }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img
        src="/home/logo.png"
        alt="Pest Cure"
        className={`h-12 w-auto object-contain sm:h-14 ${
          light ? 'brightness-0 invert' : ''
        }`}
      />
    </div>
  )
}
