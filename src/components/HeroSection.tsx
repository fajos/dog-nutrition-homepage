import Image from "next/image";

export default function FeaturesSection() {
  return (
    <section className="w-full bg-white flex flex-col items-center py-20 gap-12">
      {/* Heading */}
      <h2 className="max-w-xl text-center text-[40px] font-semibold leading-[120%] tracking-[0.25px] text-[#161723]">
        What makes us different makes them stronger
      </h2>

      {/* 3-column layout (responsive: stacked on small screens) */}
      <div className="max-w-[1170px] w-full flex flex-col md:flex-row items-center justify-between gap-8 px-4">
        {/* Left column */}
        <div className="flex flex-col gap-20 w-full md:w-[370px]">
          {/* Feature 1 */}
          <div className="flex gap-6 items-start">
            <div className="w-[60px] h-[60px] rounded-full bg-[#DCF9CA] flex items-center justify-center">
              <img src="/food.svg" alt="Food Icon" className="w-8 h-8" />
            </div>
            <div className="flex flex-col gap-2 w-full max-w-[286px]">
              <h3 className="text-[19px] font-semibold tracking-[0.5px] text-[#161723]">
                Real Food
              </h3>
              <p className="text-[16px] leading-[150%] text-[#424153]">
                Wholesome recipes for dogs with real meat and veggies.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex gap-6 items-start">
            <div className="w-[60px] h-[60px] rounded-full bg-[#F8F0D6] flex items-center justify-center">
              <img src="/bowl.svg" alt="Bowl Icon" className="w-8 h-8" />
            </div>
            <div className="flex flex-col gap-2 w-full max-w-[286px]">
              <h3 className="text-[19px] font-semibold tracking-[0.5px] text-[#161723]">
                Premium Ingredient
              </h3>
              <p className="text-[16px] leading-[150%] text-[#424153]">
                Elevating pet care with unmatched safety and quality.
              </p>
            </div>
          </div>
        </div>

        {/* Middle image (masked left-half + full right image + divider + knob) */}
        <div className="relative w-full md:w-[370px] h-[370px] flex-shrink-0 bg-white overflow-hidden rounded-lg">
          {/* Right image (background, fills the whole box) */}
          <div className="absolute inset-0">
            <Image
              src="/kibble.png"
              alt="Comparison right"
              fill
              className="object-cover rotate-180"
              priority
            />
          </div>

          {/* Left half mask (shows left 185px portion of the left image) */}
          <div className="absolute left-0 top-0 w-[185px] h-full overflow-hidden">
            <div className="relative w-[370px] h-full">
              <Image
                src="/hero-dog.png"
                alt="Comparison left"
                width={370}
                height={370}
                className="object-cover rotate-180"
              />
            </div>
          </div>

          {/* Vertical divider centered on the seam */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-[#EE6F4B]" />

          {/* Knob / circle centered at the seam */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[22px] h-[22px] bg-white rounded-full border-2 border-[#EE6F4B]
                      flex items-center justify-center"
            aria-hidden
          >
            {/* small double-triangle arrows (SVG) */}
            <svg width="12" height="6" viewBox="0 0 12 6" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <polygon points="0,3 4,0 4,6" fill="#EE6F4B" />
              <polygon points="12,3 8,0 8,6" fill="#EE6F4B" />
            </svg>
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-20 w-full md:w-[370px]">
          {/* Feature 3 */}
          <div className="flex gap-6 items-start">
            <div className="w-[60px] h-[60px] rounded-full bg-[#C8F2E7] flex items-center justify-center">
              <img src="/pet-food.svg" alt="Pet Food Icon" className="w-8 h-8" />
            </div>
            <div className="flex flex-col gap-2 w-full max-w-[286px]">
              <h3 className="text-[19px] font-semibold tracking-[0.5px] text-[#161723]">
                Made Fresh
              </h3>
              <p className="text-[16px] leading-[150%] text-[#424153]">
                We prioritize maintaining the integrity of whole foods and nutrition.
              </p>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="flex gap-6 items-start">
            <div className="w-[60px] h-[60px] rounded-full bg-[#F7CABD] flex items-center justify-center">
              <img src="/vet.svg" alt="Vet Icon" className="w-8 h-8" />
            </div>
            <div className="flex flex-col gap-2 w-full max-w-[286px]">
              <h3 className="text-[19px] font-semibold tracking-[0.5px] text-[#161723]">
                Vet Approved
              </h3>
              <p className="text-[16px] leading-[150%] text-[#424153]">
                We raise the bar for dog nutrition, surpassing industry expectations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}