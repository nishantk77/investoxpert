import Image from "next/image";
import Container from "@/components/Container";
import { ChevronDown, Search, Sparkles } from "lucide-react";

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
        <div className="absolute inset-0 bg-linear-to-r from-black from-10% via-black/70 via-35% to-transparent to-65%" />
      </div>

      <header className="relative mx-auto flex w-full max-w-[1280px] items-center justify-between px-5 pt-9">
        <Image
          src="/logos/investoxpert-white.svg"
          alt="InvestoXpert"
          width={143}
          height={60}
        />
        <a
          href="#contact"
          className="rounded-full bg-white px-9 py-6 font-medium text-heading"
        >
          Contact Us
        </a>
      </header>




      <Container className="relative pb-[104px] pt-[106px]">
  <p className="text-[29px] font-medium uppercase leading-[1.6]">
    Trusted by 10,000+ property buyers
  </p>
  <h1 className="mt-1 font-bold">
    <span className="block text-[100px] leading-none">India&rsquo;s</span>
    <span className="mt-2 block text-[30px] leading-tight">
      <span className="text-primary">#1</span> Real Estate Partner
    </span>
  </h1>
  <p className="mt-6 max-w-[490px] text-xl leading-[1.6]">
    We don&rsquo;t just help you find a property. From identifying
    high-potential opportunities to supporting you beyond the purchase,
    InvestoXpert brings the expertise needed to help you invest with
    confidence all across India.
  </p>


  <div className="mt-[95px]">
  <div className="flex">
    <button className="h-[68px] w-[158px] rounded-tl-lg bg-white/40 text-2xl font-medium">
      Buy
    </button>
    <button className="h-[68px] w-[158px] bg-white/15 text-2xl font-medium text-white/80">
      Rent
    </button>
    <button className="flex h-[68px] w-[170px] items-center justify-center gap-2 rounded-tr-lg bg-white/15 text-2xl font-medium text-white/80">
      AI <Sparkles size={22} />
    </button>
  </div>

  <div className="flex items-center gap-10 rounded-lg rounded-tl-none bg-white px-8 py-[42px] text-heading">
    <div className="w-[240px] border-r border-line pl-7">
      <p className="text-[22px] text-body/70">Type</p>
      <button className="mt-1 flex items-center gap-3 text-[26px]">
        Residential <ChevronDown size={26} />
      </button>
    </div>

    <div className="flex-1">
      <p className="text-[22px] text-body/70">Where</p>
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
      className="rounded-lg bg-primary px-[42px] py-6 text-xl font-medium text-white"
    >
      Browse Properties
    </a>
  </div>
</div>  
</Container>
    </section>
  );
}