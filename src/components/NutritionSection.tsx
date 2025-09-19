"use client";

export default function NutritionSection() {
  return (
    <section className="w-full bg-[#F8F8F8] flex justify-center items-center py-20">
      <div className="flex flex-row gap-8 max-w-[1170px] w-full items-stretch">
        {/* Left Column - Text */}
        <div className="flex flex-col gap-12 w-[570px] justify-between">
          {/* Heading + Paragraph */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[40px] font-semibold leading-[120%] text-[#161723]">
              Nutrition is the foundation for longer, healthier lives in dogs.
            </h2>
            <p className="text-base text-[#424153] leading-[150%]">
              Invest in your dog's future with our scientifically formulated
              superfood-powered supplements. Give them the nutrition they deserve
              and watch them thrive with vitality, energy, and the joy of a longer,
              healthier life.
            </p>
          </div>

          {/* Key Points */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[19px] font-semibold text-[#161723]">
              Key Points:
            </h3>
            <div className="flex flex-col gap-4">
              {/* Item 1 */}
              <div className="flex items-center gap-12">
                <span className="text-[33px] font-bold text-[#EE6F4B]">97%</span>
                <p className="text-[#424153]">
                  Dogs choose our dog food over leading brands because of its
                  real functional ingredients and delicious flavor.
                </p>
              </div>
              <div className="w-full border-b border-[#E3E3E8]" />

              {/* Item 2 */}
              <div className="flex items-center gap-12">
                <span className="text-[33px] font-bold text-[#EE6F4B]">84%</span>
                <p className="text-[#424153]">
                  Our dog food provides superior nutrition and a patented probiotic
                  for optimal nutrient absorption.
                </p>
              </div>
              <div className="w-full border-b border-[#E3E3E8]" />

              {/* Item 3 */}
              <div className="flex items-center gap-12">
                <span className="text-[33px] font-bold text-[#EE6F4B]">92%</span>
                <p className="text-[#424153]">
                  Our dog food's high protein and fat digestibility contribute to
                  ideal stool quality.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <button className="bg-[#EE6F4B] text-white px-10 py-3 rounded-md font-semibold">
            Give your furry friend the gift of wholesome nutrition
          </button>
        </div>

        {/* Right Column - Image */}
        <div className="w-[570px] rounded-[10px] overflow-hidden flex">
          <img
            src="/dog-happy.png"
            alt="Dog Nutrition"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}