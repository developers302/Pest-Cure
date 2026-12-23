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
                
              For Ranjan A Sapraa, founder of Pest Cure®, leadership is an expression of vision, curiosity, and the courage to explore beyond convention. With over two decades of industry experience, he brings together business acumen, global exposure, and an enduring commitment to continuous evolution. 
              </p>

              <p className="text-justify">
              Having travelled across more than 55 countries, Ranjan draws inspiration from diverse cultures and perspectives. A former theater artist with 27 stage performances, he has also represented three brands across OTT platforms and appeared in a Bollywood film. A discerning observer, active listener, and natural networker, he continues exploring AI and pursuing his passion for pistol shooting. 
              </p>

              <p className="text-justify">
              His diverse experiences inform the vision with which he leads Pest Cure®, a PAN-India organization of over 100 professionals. Under his leadership, the company has evolved across three specialized business units, serving residential, commercial, industrial, and government sectors, while exploring opportunities in international markets with an unwavering commitment to excellence. 
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}