import HeroSection from "../components/HeroSection";
import NutritionSection from "../components/NutritionSection";
import GuaranteeSection from "../components/GuaranteeSection";
import GutHealthSection from "../components/GutHealthSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <div className="space-y-16">
        <GuaranteeSection />
        <NutritionSection />
      </div>
      <GutHealthSection />
    </main>
  );
}
