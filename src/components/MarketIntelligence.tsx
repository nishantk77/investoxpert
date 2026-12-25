import Container from "@/components/Container";
import InsightsCarousel from "@/components/InsightsCarousel";
import SectionHeading from "@/components/SectionHeading";

export default function MarketIntelligence() {
  return (
    <section className="py-14 lg:pb-40 lg:pt-[100px]">
      <Container>
        <SectionHeading
          label="MARKET INTELLIGENCE"
          title="Insights That Move Markets"
          subtitle="Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate."
        />
        <InsightsCarousel />
      </Container>
    </section>
  );
}
