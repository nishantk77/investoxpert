import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Container from "@/components/Container";

export default function ConnectBanner() {
  return (
    <section className="bg-[#ebebeb]">
      <div className="relative mx-auto max-w-[1440px]">
        <Container className="pt-14 lg:pb-[134px] lg:pt-[99px]">
          <div className="lg:w-[55%] xl:w-[760px]">
            <h2 className="text-3xl font-medium leading-tight tracking-[-0.01em] text-[#111111] lg:text-[40px] lg:leading-[56px] xl:text-[56px] xl:leading-[80px]">
              Your Dream Home Is Just One Connection Away
            </h2>
            <p className="mt-4 leading-7 tracking-[-0.005em] text-[#111111] lg:mt-[27px] xl:text-xl xl:leading-[38px]">
              A personalized experience, expert guidance, and the right opportunities, all connected
              to help you invest with confidence.
            </p>
            <a
              href="#contact"
              className="mt-7 inline-flex h-14 items-center gap-[26px] rounded-md bg-primary px-3.5 text-lg font-medium text-white lg:text-[18.6px]"
            >
              Connect With Us Now <ArrowRight size={16} strokeWidth={2.5} />
            </a>
          </div>
        </Container>
        <Image
          src="/images/cta/family-reflection.webp"
          alt="A happy family holding a small model house"
          width={1102}
          height={764}
          sizes="(min-width: 1280px) 552px, (min-width: 1024px) 45vw, 100vw"
          className="mx-auto h-auto w-full max-w-[552px] lg:absolute lg:right-0 lg:top-1/2 lg:w-[45%] lg:-translate-y-1/2 xl:w-[552px]"
        />
      </div>
    </section>
  );
}
