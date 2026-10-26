const LOGO_SRC = '/home/Pestcure%20logo%20new.png'

export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center ${className}`}>
      <img
        src={LOGO_SRC}
        alt="Pest Cure — Rest Assured"
        className="h-14 w-auto object-contain sm:h-16 lg:h-[4.5rem]"
      />
    </div>
  )
}
