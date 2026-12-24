import Hero from "@/components/Hero";
import TrustedDevelopers from "@/components/TrustedDevelopers";
import FeaturedProjects from "@/components/FeaturedProjects";
import ExploreMarket from "@/components/ExploreMarket";
import MarketIntelligence from "@/components/MarketIntelligence";
import Awards from "@/components/Awards";
import ConsultationBanner from "@/components/ConsultationBanner";
import WhyInvestoXpert from "@/components/WhyInvestoXpert";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustedDevelopers />
      <FeaturedProjects />
      <ExploreMarket />
      <MarketIntelligence />
      <Awards />
      <ConsultationBanner />
      <WhyInvestoXpert />
    </main>
  );
}