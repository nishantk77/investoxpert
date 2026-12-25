import Hero from "@/components/Hero";
import TrustedDevelopers from "@/components/TrustedDevelopers";
import FeaturedProjects from "@/components/FeaturedProjects";
import ExploreMarket from "@/components/ExploreMarket";
import MarketIntelligence from "@/components/MarketIntelligence";
import Awards from "@/components/Awards";
import ConsultationBanner from "@/components/ConsultationBanner";
import WhyInvestoXpert from "@/components/WhyInvestoXpert";
import OurPresence from "@/components/OurPresence";
import VideoTestimonials from "@/components/VideoTestimonials";
import PastEvents from "@/components/PastEvents";
import InvestmentJourney from "@/components/InvestmentJourney";
import WhatWeStandFor from "@/components/WhatWeStandFor";
import ConnectBanner from "@/components/ConnectBanner";
import FaqSection from "@/components/FaqSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <main>
        <Hero />
        <TrustedDevelopers />
        <FeaturedProjects />
        <ExploreMarket />
        <MarketIntelligence />
        <Awards />
        <ConsultationBanner />
        <WhyInvestoXpert />
        <OurPresence />
        <VideoTestimonials />
        <PastEvents />
        <InvestmentJourney />
        <WhatWeStandFor />
        <ConnectBanner />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
