import Container from "@/components/Container";
import MediaCard from "@/components/MediaCard";
import SectionHeading from "@/components/SectionHeading";

const awards = [
  {
    badge: "Award",
    title: "Excellent Iconic Real Estate Consultancy",
    text: "Awarded at ET Now Business Conclave & Awards",
    source: "Economic Times",
    image: "/images/awards/iconic-consultancy.webp",
  },
  {
    badge: "Award",
    title: "Excellence in Real Estate Consultancy (2025)",
    text: "Awarded in ET Leadership Excellence Awards (North)",
    source: "Media Coverage",
    image: "/images/awards/excellence-2025.webp",
  },
  {
    badge: "Award",
    title: "Emerging Proptech Brand of the Year",
    text: "Awarded at ET Young Industry Leaders Awards 2025",
    source: "Economic Times",
    image: "/images/awards/emerging-proptech.webp",
  },
  {
    badge: "Media Coverage",
    title: "Excellence in Real Estate Advisory Services (2024)",
    text: "Awarded in Times Realty & Infrastructure Conclave",
    source: "",
    image: "/images/awards/advisory-2024.webp",
  },
];

export default function Awards() {
  return (
    <section className="bg-[#eff4f7] py-14 lg:pb-7 lg:pt-[100px]">
      <Container>
        <SectionHeading
          label="AWARD & RECOGNITION"
          title="A Decade of Trust. A Legacy of Excellence."
          subtitle="Our achievements are a reflection of the trust of our clients, the strength of our partnerships, and our commitment to raising industry standards."
          labelStyle="text-[15.6px] tracking-[-0.01em]"
          titleStyle="mt-2.5 text-[25.7px] tracking-[-0.01em]"
        />

        <div className="mt-[11px] grid gap-x-9 gap-y-10 lg:grid-cols-2">
          {awards.map((award) => (
            <MediaCard
              key={award.title}
              image={award.image}
              badge={award.badge}
              title={award.title}
              text={award.text}
            >
              <span className="text-[11px] font-medium text-[#111111]">{award.source}</span>
            </MediaCard>
          ))}
        </div>

        <a
          href="#"
          className="mt-9 flex h-[34px] items-center justify-center rounded-[5px] bg-primary text-[11.5px] font-medium text-white shadow-soft"
        >
          Click Here To View All
        </a>
      </Container>
    </section>
  );
}
