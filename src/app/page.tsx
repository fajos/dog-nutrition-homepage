import HeroSection from "../components/HeroSection";
import NutritionSection from "../components/NutritionSection";
import GutHealthSection from "../components/GutHealthSection";
import GuaranteeSection from "../components/GuaranteeSection";

export default function Home() {
  return (
    <main className="flex flex-col space-y-5">
      <HeroSection />
      <div className="space-y-16">
        <GuaranteeSection />
        <NutritionSection />
      </div>
      <GutHealthSection />
    </main>
  );
}
