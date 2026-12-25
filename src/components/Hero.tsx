import Image from "next/image";
import Container from "@/components/Container";
import PropertySearch from "@/components/PropertySearch";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-black text-white">
      <div className="absolute inset-y-0 right-0 w-full max-w-[1320px]">
        <Image
          src="/images/hero/hero-1.webp"
          alt="A family sitting together in their living room"
          fill
          preload
          sizes="100vw"
          className="object-cover object-top-right"
        />
        <div className="absolute inset-0 bg-black/55 lg:bg-transparent lg:bg-linear-to-r lg:from-black lg:from-10% lg:via-black/60 lg:via-45% lg:to-transparent xl:from-13% xl:via-black/8 xl:via-65%" />
      </div>

      <header className="relative mx-auto flex w-full max-w-[1280px] items-center justify-between px-5 pt-5 lg:pt-7">
        <Image
          src="/logos/investoxpert-white.svg"
          alt="InvestoXpert"
          width={143}
          height={60}
          className="h-11 w-auto lg:h-[60px]"
        />
        <a
          href="#contact"
          className="rounded-full bg-white px-6 py-3 text-sm font-medium text-ink lg:px-8 lg:py-6 lg:text-base"
        >
          Contact Us
        </a>
      </header>

      <Container className="relative pb-12 pt-12 lg:pb-[107px] lg:pt-[114px]">
        <p className="text-base font-medium uppercase leading-[1.6] tracking-[-0.005em] lg:text-[29px]">
          Trusted by 10,000+ property buyers
        </p>
        <h1 className="mt-1 font-bold lg:mt-5">
          <span className="block text-6xl leading-none tracking-[-0.01em] lg:text-[100px] lg:leading-[73px]">
            India&rsquo;s
          </span>
          <span className="mt-2 block text-xl leading-tight tracking-[-0.01em] lg:mt-[7px] lg:text-[32px] lg:leading-[39px]">
            <span className="text-primary">#1</span> Real Estate Partner
          </span>
        </h1>
        <p className="mt-5 max-w-[490px] text-base leading-[1.6] tracking-[-0.005em] lg:text-xl">
          We don&rsquo;t just help you find a property. From identifying high-potential
          opportunities to supporting you beyond the purchase, InvestoXpert brings the expertise
          needed to help you invest with confidence all across India.
        </p>

        <PropertySearch />
      </Container>
    </section>
  );
}
