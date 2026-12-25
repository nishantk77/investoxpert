"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

const events = [
  {
    title: "MAPPIC 2025",
    city: "Delhi",
    attendees: "150+",
    image: "/images/events/mappic-2025.webp",
  },
  {
    title: "InvestoXpert Property Expo",
    city: "Noida",
    attendees: "350+",
    image: "/images/events/property-expo.webp",
  },
  {
    title: "Maha Property Day 2024",
    city: "Noida",
    attendees: "500+",
    image: "/images/events/maha-property-day-2024.webp",
  },
  {
    title: "Maha Property Day",
    city: "Noida",
    attendees: "500+",
    image: "/images/events/maha-property-day.webp",
  },
];

export default function EventsCarousel() {
  const [start, setStart] = useState(0);
  const cards = [...events.slice(start), ...events.slice(0, start)];

  function showNext() {
    setStart((start + 1) % events.length);
  }

  return (
    <div className="flex min-w-0 flex-1 items-center gap-[29px]">
      <div className="flex min-w-0 flex-1 snap-x gap-1.5 overflow-x-auto">
        {cards.map((event, index) => (
          <article
            key={event.title}
            className={`relative h-[194px] w-60 shrink-0 snap-start overflow-hidden rounded-[7px] text-white lg:w-auto lg:shrink lg:basis-0 ${
              index === 0 ? "lg:grow-[316]" : "lg:grow-[169]"
            }`}
          >
            <Image
              src={event.image}
              alt={event.title}
              fill
              sizes="(min-width: 1024px) 316px, 240px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent to-60%" />
            <div className="absolute inset-x-[11px] bottom-2 text-[11px] tracking-[-0.01em] lg:text-[8.2px]">
              <h3 className="max-w-[130px] text-balance font-bold uppercase leading-[14px] lg:max-w-20 lg:leading-[10.6px]">
                {event.title}
              </h3>
              <p className="mt-0.5 font-light">{event.city}</p>
              <p className="mt-1 flex items-center gap-1">
                <Image src="/icons/attendees.svg" alt="" width={11} height={11} />
                {event.attendees} Attendees
              </p>
            </div>
          </article>
        ))}
      </div>

      <button
        onClick={showNext}
        aria-label="Next event"
        className="hidden size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary/90 text-white xl:flex"
      >
        <ArrowRight size={24} strokeWidth={1.5} />
      </button>
    </div>
  );
}
