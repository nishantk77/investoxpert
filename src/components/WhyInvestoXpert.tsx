import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Container from "@/components/Container";

const reasons = [
  {
    title: "Verified Network",
    text: "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
    icon: "/icons/why-shield.svg",
  },
  {
    title: "Strategic Advisory",
    text: "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
    icon: "/icons/why-rupee.svg",
  },
  {
    title: "Research-Led Insights",
    text: "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance.",
    icon: "/icons/why-trend.svg",
  },
  {
    title: "End-to-End Assistance",
    text: "From property selection to post-sales support, we stay with you throughout your investment journey.",
    icon: "/icons/why-handshake.svg",
  },
];

export default function WhyInvestoXpert() {
  return (
    <section className="bg-[#f4f2f1] py-14 lg:py-[100px]">
      <Container className="flex flex-col gap-8 lg:flex-row lg:justify-between">
        <div className="lg:w-[230px]">
          <p className="text-[11px] font-medium text-primary">WHY INVESTOXPERT</p>
          <h2 className="mt-2 text-[21px] font-medium leading-[30px] text-heading">
            Why Thousands Trust InvestoXpert
          </h2>
          <p className="mt-2 text-xs font-light leading-[18px] text-body">
            Backed by market expertise, trusted partnerships, and a client-first approach, we help
            investors make informed real estate decisions with confidence.
          </p>
          <a
            href="#"
            className="mt-2 flex items-center gap-3 text-[11px] font-medium text-heading"
          >
            Know more about us <ArrowRight size={14} className="text-primary" />
          </a>
        </div>

        <div className="grid gap-[17px] sm:grid-cols-2 lg:w-[764px] lg:grid-cols-4">
          {reasons.map((reason) => (
            <article
              key={reason.title}
              className="rounded-md bg-white pb-6 pl-4 pr-3 pt-[18px] shadow-[0_2px_4px_rgba(0,0,0,0.15)]"
            >
              <Image src={reason.icon} alt="" width={49} height={49} />
              <h3 className="mt-2 text-[12.5px] font-semibold text-heading">{reason.title}</h3>
              <p className="mt-2 text-xs font-light leading-[18px] text-body">{reason.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}