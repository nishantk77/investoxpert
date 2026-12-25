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
        <div className="relative overflow-hidden bg-[#00060e] text-white lg:h-[353px]">
          <div className="relative h-56 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2 xl:w-[581px]">
            <Image
              src="/images/journey/banner.webp"
              alt="An advisor explaining a project model to a couple"
              fill
              sizes="(min-width: 1024px) 581px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="relative p-6 lg:px-[50px] lg:pt-[66px]">
            <p className="inline-block border-b border-primary pb-[3px] font-medium leading-[1.6] tracking-[-0.005em] text-primary">
              OUR INVESTMENT JOURNEY
            </p>
            <h2 className="mt-4 text-3xl font-medium leading-tight tracking-[-0.005em] lg:mt-[22px] lg:w-[470px] lg:text-4xl lg:leading-[60px] xl:text-[40px] xl:leading-[60px]">
              Buy Your Dream Home with Confidence
            </h2>
            <p className="mt-4 text-sm font-light leading-[1.7] tracking-[-0.005em] lg:mt-6 lg:w-[385px]">
              Finding the right home doesn&rsquo;t have to be complicated. Our team guides you from
              property search to home ownership.
            </p>
          </div>
        </div>

        <div className="mt-9 text-center tracking-[-0.005em] text-black">
          <p className="inline-block border-b border-primary pb-3 font-light">
            OUR COMMITMENT. YOUR GROWTH.
          </p>
          <p className="mx-auto mt-3 max-w-[410px] text-xs leading-[1.7]">
            Our experts guide you through every stage with clear advice, honest support, and
            complete transparency.
          </p>
        </div>

        <div className="relative mx-auto mt-[34px] max-w-[1022px] text-black xl:-left-2">
          <div className="absolute bottom-20 left-1/2 top-0 hidden w-0.5 -translate-x-1/2 bg-black lg:block" />

          <ol>
            {steps.map((step, index) => {
              const isLeft = index % 2 === 0;
              const isLast = index === steps.length - 1;

              return (
                <li
                  key={step.title}
                  className={`relative mb-10 flex flex-col gap-5 last:mb-0 lg:justify-between ${
                    isLeft
                      ? "lg:mb-0 lg:flex-row lg:items-start"
                      : "lg:-mt-[78px] lg:mb-[26px] lg:flex-row-reverse lg:items-end"
                  }`}
                >
                  <div className="relative aspect-[452/224] overflow-hidden rounded-md lg:w-[452px]">
                    <Image
                      src={step.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 452px, 100vw"
                      className="object-cover"
                    />
                  </div>

                  <span
                    className={`absolute left-1/2 hidden size-2 -translate-x-1/2 rounded-full bg-black lg:block ${
                      isLeft ? "top-9" : isLast ? "bottom-20" : "top-28"
                    }`}
                  />

                  <div
                    className={`flex items-start gap-3 tracking-[-0.005em] lg:h-[121px] lg:gap-0 ${
                      isLeft ? "lg:w-[452px] xl:-mr-[14px] xl:w-[480px]" : "lg:w-[452px]"
                    }`}
                  >
                    <Image
                      src={step.icon}
                      alt=""
                      width={121}
                      height={121}
                      className={`size-20 lg:size-[121px] ${isLeft ? "lg:order-last" : "lg:mr-2.5"}`}
                    />
                    <p className="text-[29px] leading-[1.6] lg:w-16 lg:text-[35px]">0{index + 1}</p>
                    <div className={`flex-1 ${isLeft ? "lg:pr-3" : ""}`}>
                      <h3 className="text-xl leading-[1.6] lg:text-[21px]">{step.title}</h3>
                      <div className="mt-2.5 h-px w-6 bg-black" />
                      <p className="mt-2 text-xs font-medium leading-[1.6]">{step.subtitle}</p>
                      <p className="mt-2.5 text-[11px] leading-[1.7]">{step.text}</p>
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
