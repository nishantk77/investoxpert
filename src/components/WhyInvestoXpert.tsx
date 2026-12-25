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
    <section className="bg-[#f3f2f0] py-14 lg:py-[100px]">
      <Container className="flex flex-col gap-8 lg:flex-row lg:justify-between">
        <div className="lg:w-[230px]">
          <p className="text-[11.7px] font-medium text-primary">WHY INVESTOXPERT</p>
          <h2 className="mt-2 text-[20.8px] font-medium text-heading">
            Why Thousands Trust InvestoXpert
          </h2>
          <p className="mt-2 text-xs font-light leading-[18px] text-heading">
            Backed by market expertise, trusted partnerships, and a client-first approach, we help
            investors make informed real estate decisions with confidence.
          </p>
          <a
            href="#"
            className="mt-3 flex items-center gap-2.5 text-[10.6px] font-medium text-black"
          >
            Know more about us <ArrowRight size={14} strokeWidth={2.5} className="text-primary" />
          </a>
        </div>

        <div className="grid gap-[18px] sm:grid-cols-2 lg:w-[764px] lg:grid-cols-4">
          {reasons.map((reason) => (
            <article
              key={reason.title}
              className="rounded-md bg-white pb-6 pl-[18px] pr-3.5 pt-5 text-[#111111] shadow-soft"
            >
              <Image src={reason.icon} alt="" width={49} height={49} />
              <h3 className="mt-[7px] text-[12.5px] font-semibold tracking-[-0.01em]">
                {reason.title}
              </h3>
              <p className="mt-[9px] text-xs font-light leading-[18px] tracking-[-0.01em]">
                {reason.text}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
