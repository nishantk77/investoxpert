import Image from "next/image";
import Container from "@/components/Container";

const values = [
  {
    title: "INTEGRITY",
    text: "We believe every relationship begins with trust. That’s why transparency guides every recommendation we make.",
    icon: "/icons/value-integrity.svg",
  },
  {
    title: "ACCOUNTABILITY",
    text: "We take responsibility for outcomes, approaching every challenge with initiative, and a solutions-first mindset.",
    icon: "/icons/value-accountability.svg",
  },
  {
    title: "CLIENT COMMITMENT",
    text: "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind.",
    icon: "/icons/value-commitment.svg",
  },
  {
    title: "EXCELLENCE",
    text: "We continuously raise our standards and strive for exceptional execution in everything we do.",
    icon: "/icons/value-excellence.svg",
  },
];

export default function WhatWeStandFor() {
  return (
    <section className="py-14 lg:pb-[54px] lg:pt-[60px]">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:justify-between lg:pl-[13px] lg:pr-[22px]">
          <div className="lg:pt-2.5">
            <h2 className="text-3xl font-medium tracking-[-0.005em] text-black lg:text-[43.8px] lg:leading-[52px]">
              What We Stand For
            </h2>
            <div className="mt-2 h-[3px] w-[50px] bg-[#8e8e8e]" />
            <p className="mt-[19px] max-w-[430px] text-[16.6px] font-medium leading-[1.6] tracking-[-0.005em] text-black/50">
              Guiding every interaction, every relationship, every outcome.
            </p>
          </div>
          <Image
            src="/images/team/team.webp"
            alt="The InvestoXpert team waving in a garden"
            width={1236}
            height={946}
            sizes="(min-width: 1280px) 618px, (min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full lg:w-1/2 xl:w-[618px]"
          />
        </div>

        <ul className="relative mx-3 -mt-10 grid grid-cols-2 gap-y-8 rounded-[10px] bg-[#fefdfb] py-[27px] shadow-soft lg:ml-0 lg:mr-12 lg:-mt-[70px] lg:grid-cols-4">
          {values.map((value) => (
            <li
              key={value.title}
              className="flex flex-col items-center border-black/40 px-3 pb-[17px] pt-[15px] text-center even:border-l lg:border-l lg:first:border-l-0"
            >
              <Image
                src={value.icon}
                alt=""
                width={58}
                height={58}
                className="size-[58px] object-none"
              />
              <h3 className="mt-4 text-sm font-medium leading-6 tracking-[-0.005em] text-black sm:text-base">
                {value.title}
              </h3>
              <p className="mt-[15px] max-w-[200px] text-xs font-light leading-[19px] tracking-[-0.005em] text-black">
                {value.text}
              </p>
              <div className="mt-[15px] h-[3px] w-[50px] bg-[#8e8e8e]" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
