import { ArrowRight, Calendar, Phone } from "lucide-react";
import Image from "next/image";
import FaqAccordion from "@/components/FaqAccordion";

const wrapper =
  "mx-auto max-w-[1440px] px-5 xl:px-20 min-[90rem]:pl-[120px] min-[90rem]:pr-[102px]";

export default function FaqSection() {
  return (
    <section className="pb-14 lg:pb-[51px]">
      <div className="relative">
        <div className={`${wrapper} pb-10 pt-14 lg:min-h-[483px] lg:pb-6 lg:pt-[45px]`}>
          <div className="lg:w-[545px] xl:w-[628px] min-[90rem]:w-[665px]">
            <p className="flex items-center gap-[11px] text-sm font-medium text-primary">
              <span className="h-px w-[25px] bg-primary" />
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-tight text-heading lg:mt-[31px] lg:text-4xl lg:leading-[60px] xl:text-[42px] xl:leading-[60px] min-[90rem]:text-5xl min-[90rem]:leading-[60px]">
              Every Great Investment
              <span className="block">
                Starts With <span className="text-[#de202a]">A Conversation</span>
              </span>
            </h2>
            <p className="mt-4 max-w-[640px] font-light leading-[30px] text-heading lg:mt-[29px]">
              Whether you&rsquo;re buying your first home or expanding your portfolio, connect with
              our advisors to discover opportunities aligned with your goals.
            </p>
            <div className="mt-8 flex flex-wrap gap-[15px] text-xs font-medium text-white lg:mt-10">
              <a
                href="#contact"
                className="flex h-[50px] items-center gap-4 rounded bg-primary px-[27px]"
              >
                <Calendar size={16} /> SCHEDULE A FREE CONSULTATION <ArrowRight size={16} />
              </a>
              <a
                href="tel:+919880083870"
                className="flex h-[50px] items-center gap-[17px] rounded bg-[#7e7e7e] px-[30px]"
              >
                <Phone size={17} fill="currentColor" /> TALK TO AN INVESTMENT ADVISOR
              </a>
            </div>
          </div>
        </div>

        <div className="relative h-64 bg-black sm:h-96 lg:absolute lg:inset-y-0 lg:left-[calc(50%+83px)] lg:right-0 lg:h-auto">
          <Image
            src="/images/faq/conversation.webp"
            alt="Advisors talking to investors around a table"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <div className={`${wrapper} mt-8 lg:mt-0`}>
        <div className="flex flex-col gap-6 bg-[#faf8f9] p-5 lg:flex-row lg:items-center lg:py-[19px] lg:pl-[27px] lg:pr-12">
          <div className="flex items-center gap-5 lg:gap-[30px]">
            <span
              aria-hidden="true"
              className="flex size-20 shrink-0 items-center justify-center rounded-full border-[3px] border-primary bg-[#fddee4] text-[64px] leading-none text-primary lg:size-[101px] lg:text-[84px]"
            >
              ?
            </span>
            <div className="lg:w-[254px]">
              <h3 className="text-[19px] font-medium text-heading">Still have questions?</h3>
              <p className="mt-2 text-xs leading-[23px] text-body">
                Explore Answers To Some Of The Most Common Queries From Investors Like You.
              </p>
              <a
                href="#"
                className="mt-[18px] flex items-center gap-4 text-[12.5px] font-medium text-primary"
              >
                VIEW ALL FAQs <ArrowRight size={14} />
              </a>
            </div>
          </div>
          <div className="border-t border-[#e0dedf] pt-4 lg:flex-1 lg:border-l lg:border-t-0 lg:pl-[30px] lg:pt-0">
            <FaqAccordion />
          </div>
        </div>
      </div>
    </section>
  );
}
