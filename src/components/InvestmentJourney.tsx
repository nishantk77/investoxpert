import Image from "next/image";
import Container from "@/components/Container";

const steps = [
  {
    title: "Select Property",
    subtitle: "Find Your Perfect Match",
    text: "Browse verified properties and choose the one that fits your needs and budget.",
    image: "/images/journey/step-01-select-property.webp",
    icon: "/icons/step-01.svg",
  },
  {
    title: "Meet Our Expert",
    subtitle: "Guidance Every Step Of The Way",
    text: "Get expert advice to help you make the right decision with confidence.",
    image: "/images/journey/step-02-meet-expert.webp",
    icon: "/icons/step-02.svg",
  },
  {
    title: "Visit Property",
    subtitle: "See It For Yourself",
    text: "Schedule a visit and experience the property firsthand before making your choice.",
    image: "/images/journey/step-03-visit-property.webp",
    icon: "/icons/step-03.svg",
  },
  {
    title: "Loan Assistance",
    subtitle: "Easy Financing Options",
    text: "We help you find the right home loan with guidance throughout the process.",
    image: "/images/journey/step-04-loan-assistance.webp",
    icon: "/icons/step-04.svg",
  },
  {
    title: "Book Your Home",
    subtitle: "Make It Yours",
    text: "Complete the paperwork with our support and book your new home.",
    image: "/images/journey/step-05-book-home.webp",
    icon: "/icons/step-05.svg",
  },
  {
    title: "Customer Support",
    subtitle: "We’re Here for You",
    text: "Even after your purchase, we’re here to help with any questions or assistance you need.",
    image: "/images/journey/step-06-customer-support.webp",
    icon: "/icons/step-06.svg",
  },
];

export default function InvestmentJourney() {
  return (
    <section className="py-14 lg:pb-[60px] lg:pt-[100px]">
      <Container>
        <div className="relative overflow-hidden bg-[#00060e] text-white lg:h-[352px]">
          <div className="relative h-56 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2 xl:w-[581px]">
            <Image
              src="/images/journey/banner.webp"
              alt="An advisor explaining a project model to a couple"
              fill
              sizes="(min-width: 1024px) 581px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-r from-[#00060e] to-transparent to-15%" />
          </div>
          <div className="relative p-6 lg:px-[49px] lg:pt-[65px]">
            <p className="inline-block border-b border-primary pb-1 text-primary">
              OUR INVESTMENT JOURNEY
            </p>
            <h2 className="mt-4 text-3xl font-medium leading-tight lg:mt-[22px] lg:w-[470px] lg:text-[39px] lg:leading-[60px]">
              Buy Your Dream Home with Confidence
            </h2>
            <p className="mt-4 text-sm font-light leading-6 lg:mt-5 lg:w-[385px]">
              Finding the right home doesn&rsquo;t have to be complicated. Our team guides you from
              property search to home ownership.
            </p>
          </div>
        </div>

        <div className="mt-9 text-center">
          <p className="inline-block border-b border-primary pb-3 font-light text-heading">
            OUR COMMITMENT. YOUR GROWTH.
          </p>
          <p className="mx-auto mt-3.5 max-w-[410px] text-xs leading-5 text-heading">
            Our experts guide you through every stage with clear advice, honest support, and
            complete transparency.
          </p>
        </div>

        <div className="relative mx-auto mt-7 max-w-[1020px]">
          <div className="absolute bottom-20 left-1/2 top-0 hidden w-0.5 -translate-x-1/2 bg-heading lg:block" />

          <ol>
            {steps.map((step, index) => {
              const isLeft = index % 2 === 0;

              return (
                <li
                  key={step.title}
                  className={`relative mb-10 flex flex-col gap-5 last:mb-0 lg:justify-between ${
                    isLeft
                      ? "lg:mb-0 lg:flex-row lg:items-start"
                      : "lg:-mt-[74px] lg:mb-7 lg:flex-row-reverse lg:items-end"
                  }`}
                >
                  <div className="relative aspect-[450/222] overflow-hidden rounded-md lg:w-[450px]">
                    <Image
                      src={step.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 450px, 100vw"
                      className="object-cover"
                    />
                  </div>

                  <span
                    className={`absolute left-1/2 hidden size-2 -translate-x-1/2 rounded-full bg-heading lg:block ${
                      isLeft ? "top-8" : "bottom-20"
                    }`}
                  />

                  <div className="flex items-start gap-4 lg:h-[121px] lg:w-[450px]">
                    <Image
                      src={step.icon}
                      alt=""
                      width={121}
                      height={121}
                      className={`size-20 lg:size-[121px] ${isLeft ? "lg:order-last" : ""}`}
                    />
                    <p className="mt-2 text-[29px] leading-10 text-heading">0{index + 1}</p>
                    <div className="flex-1">
                      <h3 className="text-xl text-heading">{step.title}</h3>
                      <div className="mt-3 h-px w-6 bg-heading" />
                      <p className="mt-2.5 text-xs font-medium text-heading">{step.subtitle}</p>
                      <p className="mt-2 text-[11px] leading-[19px] text-heading">{step.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
