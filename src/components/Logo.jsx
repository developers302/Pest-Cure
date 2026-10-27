const LOGO_SRC = '/home/Pestcure%20logo%20new.png'

export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center ${className}`}>
      <img
        src={LOGO_SRC}
        alt="Pest Cure — Rest Assured"
        className="h-16 w-auto object-contain sm:h-[4.25rem] lg:h-[4.75rem]"
      />
    </div>
  )
}
