import { ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import EventsCarousel from "@/components/EventsCarousel";

export default function PastEvents() {
  return (
    <section className="py-14 lg:pb-[50px] lg:pt-[100px]">
      <Container className="flex flex-col gap-8 lg:flex-row lg:gap-[27px]">
        <div className="shrink-0 lg:w-[253px]">
          <p className="text-sm font-medium text-primary">PAST EVENTS</p>
          <h2 className="mt-1 text-xl font-semibold leading-[29px] text-heading">
            Meet, Learn &amp; Grow <br className="hidden lg:block" /> Together
          </h2>
          <p className="mt-2 text-[11px] leading-[17px] text-body">
            We bring homebuyers, investors, and experts together through events that help you learn,
            connect, and make better property decisions.
          </p>
          <a
            href="#"
            className="mt-3.5 inline-flex h-[35px] items-center gap-4 rounded-[5px] bg-primary px-2.5 text-xs font-medium text-white"
          >
            View All Events <ArrowRight size={12} />
          </a>
        </div>

        <EventsCarousel />
      </Container>
    </section>
  );
}
