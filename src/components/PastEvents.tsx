import { ArrowRight } from "lucide-react";
import EventsCarousel from "@/components/EventsCarousel";

export default function PastEvents() {
  return (
    <section className="py-14 lg:pb-[50px] lg:pt-[95px]">
      <div className="mx-auto flex w-full max-w-[1228px] flex-col gap-8 px-5 lg:flex-row lg:gap-[27px]">
        <div className="shrink-0 lg:w-[254px]">
          <p className="text-sm font-semibold leading-[21px] text-primary">PAST EVENTS</p>
          <h2 className="mt-2 text-[19.6px] font-semibold text-black">
            Meet, Learn &amp; Grow <br className="hidden lg:block" /> Together
          </h2>
          <p className="mt-2 text-[11.2px] font-light text-black">
            We bring homebuyers, investors, and experts together through events that help you learn,
            connect, and make better property decisions.
          </p>
          <a
            href="#"
            className="mt-[18px] inline-flex h-[34px] items-center gap-[14px] rounded bg-primary px-[9px] text-[11.5px] font-medium text-white"
          >
            View All Events <ArrowRight size={11} strokeWidth={2.5} />
          </a>
        </div>

        <EventsCarousel />
      </div>
    </section>
  );
}
