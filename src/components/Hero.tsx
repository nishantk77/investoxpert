import Image from "next/image";
import { ChevronDown, Search, Sparkles } from "lucide-react";
import Container from "@/components/Container";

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
        <div className="absolute inset-0 bg-black/55 lg:bg-transparent lg:bg-linear-to-r lg:from-black lg:from-10% lg:via-black/70 lg:via-35% lg:to-transparent lg:to-65%" />
      </div>

      <header className="relative mx-auto flex w-full max-w-[1280px] items-center justify-between px-5 pt-5 lg:pt-9">
        <Image
          src="/logos/investoxpert-white.svg"
          alt="InvestoXpert"
          width={143}
          height={60}
          className="h-11 w-auto lg:h-[60px]"
        />
        <a
          href="#contact"
          className="rounded-full bg-white px-6 py-3 text-sm font-medium text-heading lg:px-9 lg:py-6 lg:text-base"
        >
          Contact Us
        </a>
      </header>

      <Container className="relative pb-12 pt-12 lg:pb-[104px] lg:pt-[106px]">
        <p className="text-base font-medium uppercase leading-[1.6] lg:text-[29px]">
          Trusted by 10,000+ property buyers
        </p>
        <h1 className="mt-1 font-bold">
          <span className="block text-6xl leading-none lg:text-[100px]">India&rsquo;s</span>
          <span className="mt-2 block text-xl leading-tight lg:text-[30px]">
            <span className="text-primary">#1</span> Real Estate Partner
          </span>
        </h1>
        <p className="mt-6 max-w-[490px] text-base leading-[1.6] lg:text-xl">
          We don&rsquo;t just help you find a property. From identifying
          high-potential opportunities to supporting you beyond the purchase,
          InvestoXpert brings the expertise needed to help you invest with
          confidence all across India.
        </p>

        <div className="mt-10 lg:mt-[95px]">
          <div className="flex">
            <button className="h-12 flex-1 rounded-tl-lg bg-white/40 text-lg font-medium lg:h-[68px] lg:w-[158px] lg:flex-none lg:text-2xl">
              Buy
            </button>
            <button className="h-12 flex-1 bg-white/15 text-lg font-medium text-white/80 lg:h-[68px] lg:w-[158px] lg:flex-none lg:text-2xl">
              Rent
            </button>
            <button className="flex h-12 flex-1 items-center justify-center gap-2 rounded-tr-lg bg-white/15 text-lg font-medium text-white/80 lg:h-[68px] lg:w-[170px] lg:flex-none lg:text-2xl">
              AI <Sparkles size={22} />
            </button>
          </div>

          <div className="flex flex-col gap-5 rounded-b-lg bg-white p-5 text-heading lg:flex-row lg:items-center lg:gap-10 lg:rounded-tr-lg lg:px-8 lg:py-[42px]">
            <div className="border-b border-line pb-4 lg:w-[240px] lg:border-b-0 lg:border-r lg:pb-0 lg:pl-7">
              <p className="text-base text-body/70 lg:text-[22px]">Type</p>
              <button className="mt-1 flex items-center gap-3 text-xl lg:text-[26px]">
                Residential <ChevronDown size={26} />
              </button>
            </div>

            <div className="flex-1">
              <p className="text-base text-body/70 lg:text-[22px]">Where</p>
              <div className="mt-2 flex items-center gap-3 text-muted">
                <Search size={20} />
                <input
                  type="text"
                  placeholder="Search by location, project, builder, PIN code, or ask AI..."
                  className="w-full bg-transparent text-sm text-heading outline-none placeholder:text-muted"
                />
                <Sparkles size={18} />
              </div>
            </div>

            <a
              href="#projects"
              className="rounded-lg bg-primary px-6 py-4 text-center text-base font-medium text-white lg:px-[42px] lg:py-6 lg:text-xl"
            >
              Browse Properties
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}