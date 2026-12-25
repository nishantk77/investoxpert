"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import MediaCard from "@/components/MediaCard";

const insights = [
  {
    title: "Regional Plan 2041: A New Era for NCR",
    text: "Featured by United News of India...",
    image: "/images/insights/regional-plan-2041.webp",
    source: "United News of India",
    logo: "/logos/media/uni.png",
  },
  {
    title: "What Really Determines Real Estate Returns Today",
    text: "Why infrastructure-led growth is becoming the biggest driver of long-term real estate wealth creation.",
    image: "/images/insights/real-estate-returns.webp",
    source: "Outlook",
    logo: "/logos/media/outlook.png",
  },
  {
    title: "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%",
    text: "Analyzing how the Jewar Airport corridor has transformed Yamuna Expressway into one of NCR’s fastest-growing investment.",
    image: "/images/insights/jewar-airport.webp",
    source: "News18",
    logo: "/logos/media/news18.png",
  },
  {
    title: "North Chennai’s New Momentum",
    text: "Exploring the transformation of North Chennai from an industrial hub to an emerging residential destination.",
    image: "/images/insights/north-chennai.webp",
    source: "Times Property",
    logo: "/logos/media/times-property.png",
  },
];

export default function InsightsCarousel() {
  const [start, setStart] = useState(0);
  const cards = [...insights.slice(start), ...insights.slice(0, start)];

  function showNext() {
    setStart((start + 1) % insights.length);
  }

  function showPrevious() {
    setStart((start - 1 + insights.length) % insights.length);
  }

  return (
    <div className="relative mt-5">
      <div className="grid gap-x-9 gap-y-10 lg:grid-cols-2">
        {cards.map((card, index) => (
          <div key={card.title} className={index === 0 ? "" : "hidden lg:block"}>
            <MediaCard
              faded
              image={card.image}
              badge="Market Insights"
              title={card.title}
              text={card.text}
            >
              <Image
                src={card.logo}
                alt={card.source}
                width={96}
                height={8}
                className="h-2 w-auto"
              />
            </MediaCard>
          </div>
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-4 xl:mt-0">
        <button
          onClick={showPrevious}
          aria-label="Previous insights"
          className="flex size-10 items-center justify-center rounded-full bg-primary/90 text-white xl:absolute xl:-left-[50px] xl:top-1/2 xl:-translate-y-1/2"
        >
          <ArrowLeft size={24} strokeWidth={1.5} />
        </button>
        <button
          onClick={showNext}
          aria-label="Next insights"
          className="flex size-10 items-center justify-center rounded-full bg-primary/90 text-white xl:absolute xl:-right-[50px] xl:top-1/2 xl:-translate-y-1/2"
        >
          <ArrowRight size={24} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
