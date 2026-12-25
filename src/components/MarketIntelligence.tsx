import Container from "@/components/Container";
import InsightsCarousel from "@/components/InsightsCarousel";
import SectionHeading from "@/components/SectionHeading";

export default function MarketIntelligence() {
  return (
    <section className="py-14 lg:pb-[158px] lg:pt-[100px]">
      <Container>
        <SectionHeading
          label="MARKET INTELLIGENCE"
          title="Insights That Move Markets"
          subtitle="Stay ahead with expert perspectives, industry developments, and market analysis shaping the future of real estate."
          labelStyle="text-[17.4px]"
          titleStyle="mt-[11px] text-[21.8px]"
        />
        <InsightsCarousel />
      </Container>
    </section>
  );
}
