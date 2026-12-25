import Image from "next/image";
import Container from "@/components/Container";

export default function ConsultationBanner() {
  return (
    <section className="relative flex min-h-[420px] items-center bg-black text-white lg:min-h-[466px]">
      <Image
        src="/images/banners/consultation-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <Container className="relative lg:pl-[115px] lg:pt-[9px]">
        <p className="text-lg uppercase text-white/85 lg:text-[26px]">Your journey starts here</p>
        <h2 className="mt-3 text-3xl font-medium lg:mt-2.5 lg:text-[38px]">
          Schedule a Free Consultation
        </h2>
        <p className="mt-3 max-w-[575px] text-xs leading-5 text-white/90 lg:text-[11px]">
          A home is more than just a place, it&rsquo;s where your story begins. We&rsquo;re here to
          listen, guide, and make your dream home a reality, step by step.
        </p>
        <a
          href="#contact"
          className="mt-10 inline-block rounded-[5px] bg-primary px-3 py-2 text-[10px] font-semibold lg:mt-[43px] lg:px-[11px] lg:py-[7px] lg:text-[9px]"
        >
          Contact Us
        </a>
      </Container>
    </section>
  );
}
