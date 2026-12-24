import Hero from "@/components/Hero";
import TrustedDevelopers from "@/components/TrustedDevelopers";
import FeaturedProjects from "@/components/FeaturedProjects";
import ExploreMarket from "@/components/ExploreMarket";
import MarketIntelligence from "@/components/MarketIntelligence";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustedDevelopers />
      <FeaturedProjects />
      <ExploreMarket />
      <MarketIntelligence />
    </main>
  );
}