"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How does InvestoXpert help me choose the right property?",
    answer:
      "Our advisors first understand your budget, goals and preferred location. Then they shortlist verified projects and help you compare them.",
  },
  {
    question: "Do you charge any fees for consultation?",
    answer: "No, the consultation is free. You can schedule one from this page.",
  },
  {
    question: "Can I get expert guidance for NRI investments?",
    answer:
      "Yes. Share your requirements and an advisor will guide you through the options and the next steps over a call.",
  },
  {
    question: "How do I schedule a site visit or consultation?",
    answer:
      "Use the Schedule a Free Consultation button or call us, and our team will confirm a date and time with you.",
  },
  {
    question: "What documents are required to book a property?",
    answer:
      "Usually a PAN card, identity proof, address proof and photographs. The exact list depends on the project, so our team will share it before booking.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <ul className="divide-y divide-line">
      {faqs.map((faq, index) => {
        const isOpen = index === openIndex;
        const Icon = isOpen ? Minus : Plus;

        return (
          <li key={faq.question}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 py-2.5 text-left font-light text-black lg:py-[5px]"
            >
              {faq.question}
              <Icon size={12} strokeWidth={3} className="shrink-0 text-primary" />
            </button>
            <p hidden={!isOpen} className="pb-3 pr-7 text-sm font-light leading-6 text-body">
              {faq.answer}
            </p>
          </li>
        );
      })}
    </ul>
  );
}
