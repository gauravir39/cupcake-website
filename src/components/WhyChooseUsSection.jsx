const HIGHLIGHTS = [
  {
    number: '01',
    title: 'Made to Share & Celebrate',
    text: 'Ready-made cakes in 500 g, 1 kg and 2 kg with optional short personalised messages, plus cupcake and donut boxes of 4, 6 or 12.',
  },
  {
    number: '02',
    title: 'Clear Eggless Options',
    text: 'Thoughtful dietary choices clearly labelled as you browse so every table feels welcomed.',
  },
  {
    number: '03',
    title: 'Effortless Guest Ordering',
    text: 'Skip account sign-up and select your preferred delivery date and time right at checkout.',
  },
]

export default function WhyChooseUsSection() {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="bg-blush/35 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Layered Editorial Baking & Frosting Photography */}
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-cocoa/12 bg-white p-2 shadow-[var(--shadow-bakery-soft)]">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-cream">
                <img
                  src="/images/hero-poster.jpg"
                  alt="Piping soft vanilla buttercream frosting onto a freshly baked cupcake"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="relative z-10 ml-auto -mt-12 w-3/4 max-w-[340px] overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[var(--shadow-bakery)] sm:-mt-16 sm:w-2/3">
              <div className="aspect-[16/10] w-full overflow-hidden bg-cream">
                <img
                  src="/images/prep-chocolate-glaze.jpg"
                  alt="Pouring glossy chocolate glaze over a golden brioche donut"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Typography & Principles */}
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full border border-rose bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-cocoa">
              The Little Whisk
            </span>

            <h2
              id="why-choose-us-heading"
              className="mt-3 font-serif text-3xl font-medium tracking-[-0.015em] text-cocoa sm:text-4xl"
            >
              Why Choose Us
            </h2>

            <p className="mt-3 font-serif text-xl italic text-cocoa/90 sm:text-2xl">
              &ldquo;Happiness in every bite.&rdquo;
            </p>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-cocoa/85 sm:text-base">
              Warm, joyful, and thoughtfully prepared—our bakery brings together
              ready-made celebration cakes, frosted cupcakes, and everyday
              patisserie treats designed to delight from the very first glance.
            </p>

            <div className="mt-8 divide-y divide-cocoa/15 border-y border-cocoa/15">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.number}
                  className="flex items-start gap-5 py-4 sm:py-5"
                >
                  <span className="font-serif text-xl font-semibold text-cocoa/70 tabular-nums shrink-0 sm:text-2xl">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-medium text-cocoa sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-cocoa/85">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
