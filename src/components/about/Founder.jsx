export default function Founder() {
  return (
    <section className="w-full bg-pc-forest-deep py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          {/* Founder Image */}
          <div className="p-2 sm:p-4">
            <div className="mx-auto max-w-[340px] overflow-hidden rounded-xl sm:max-w-[400px] lg:max-w-[460px]">
              <img
                src="/founder.jpeg"
                alt="Founder Ranjan A. Sapraa"
                className="aspect-[4/3] w-full object-cover object-center sm:aspect-[5/4] lg:aspect-[4/5]"
              />
            </div>
          </div>

          {/* Founder Content */}
          <div className="flex flex-col justify-center px-2 pb-4 text-white sm:px-4 lg:px-8 lg:py-10">
            <p className="pc-eyebrow-light">Founder</p>

            <h2 className="pc-heading-light">Ranjan A Sapraa</h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-white/90 sm:text-lg">
              <p className="text-justify">
                
                Every great journey begins with a simple belief. For Pest Cure,
                it was the belief that pest control deserved more than a quick
                fix—it deserved professionalism, accountability, and a
                commitment to protecting the spaces people call their own.
              </p>

              <p className="text-justify">
                Driven by the vision of our founder, Ranjan A Sapraa, we have
                grown into a PAN-India operation supported by a team of over 80
                dedicated professionals. With more than two decades of
                industry experience, Ranjan has built Pest Cure on the values
                of customer care, continuous innovation, and lasting
                relationships.
              </p>

              <p className="text-justify">
                Today, every home we protect and every business we serve
                reflects our commitment to excellence. As we continue to grow,
                our mission remains unchanged: to deliver dependable pest
                control solutions that let people live and work with greater
                confidence, comfort, and peace of mind.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}