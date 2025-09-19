import Image from "next/image";

export default function GutHealthSection() {
  return (
    <section className="w-full bg-white flex flex-col items-center py-20 gap-20">
      {/* First row */}
      <div className="max-w-[1170px] w-full flex flex-row items-center gap-8">
        {/* Image */}
        <div className="w-[570px] h-[480px] relative rounded-lg overflow-hidden">
          <Image
            src="/dog-eating.gif"
            alt="Dog gut health improvement"
            fill
            className="object-cover"
          />
        </div>

        {/* Text */}
        <div className="flex flex-col gap-4 w-[570px] pl-8">
          <h3 className="text-[40px] font-semibold leading-[120%] tracking-[0.25px] text-[#161723]">
            Improve overall gastrointestinal health for better nutrient absorption
          </h3>
          <p className="text-[16px] leading-[150%] tracking-[0.5px] text-[#424153]">
            Through rigorous scientific studies and consultations with veterinarians,
            we have created a breakthrough formula exclusively tailored to combat the
            health challenges prevalent in dogs. A staggering 91% of our customers
            have reported significant improvements in their dogs' health after
            incorporating our product into their diet.
          </p>
        </div>
      </div>

      {/* Second row (flipped) */}
      <div className="max-w-[1170px] w-full flex flex-row items-center gap-8">
        {/* Text */}
        <div className="flex flex-col gap-4 w-[570px] pr-8">
          <h3 className="text-[40px] font-semibold leading-[120%] tracking-[0.25px] text-[#161723]">
            Prebiotics nourish the beneficial gut bacteria, supporting digestive health
          </h3>
          <p className="text-[16px] leading-[150%] tracking-[0.5px] text-[#424153]">
            Our dog food formula contains carefully selected prebiotics that work in
            harmony with the gut microbiota, providing the necessary nutrients for the
            growth and maintenance of beneficial bacteria, ultimately supporting
            digestive health.
          </p>
        </div>

        {/* Image */}
        <div className="w-[570px] h-[480px] relative rounded-lg overflow-hidden">
          <Image
            src="/shutterstock_172507235.jpg"
            alt="Prebiotics supporting gut health"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}