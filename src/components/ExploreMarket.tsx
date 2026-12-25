import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

const cities = [
  { name: "Gurgaon", price: "16,500", image: "/images/cities/gurgaon.webp" },
  { name: "Noida", price: "6,250", image: "/images/cities/noida.webp" },
  { name: "Pune", price: "9,200", image: "/images/cities/pune.webp" },
  { name: "Mumbai", price: "27,000", image: "/images/cities/mumbai.webp" },
  { name: "Bangalore", price: "11,000", image: "/images/cities/bangalore.webp" },
];

export default function ExploreMarket() {
  return (
    <section className="border-b border-line py-14 lg:pb-[126px] lg:pt-[100px]">
      <Container>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            label="Explore Market"
            title="Fastest Growing Real Estate Markets in India"
          />
          <p className="font-light text-muted lg:w-[439px]">
            Explore high potential cities driving India&rsquo;s real estate growth and investment
            returns.
          </p>
        </div>

        <div className="mt-[26px] grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
          {cities.map((city) => (
            <article key={city.name} className="overflow-hidden rounded-[5px] bg-white shadow-card">
              <div className="relative aspect-[216/124]">
                <Image
                  src={city.image}
                  alt={`${city.name} city view`}
                  fill
                  sizes="(min-width: 1024px) 216px, (min-width: 640px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="px-4 pb-3 pt-[9px]">
                <h3 className="font-medium text-black">{city.name}</h3>
                <p className="mt-1.5 text-xs font-light leading-[18px] text-[#8d8d8d]">
                  Avg Price <span className="ml-1.5 font-medium text-black">₹ {city.price}/</span>{" "}
                  sq. ft.
                </p>
                <a
                  href="#projects"
                  className="mt-2 flex h-[31px] items-center justify-between rounded border border-line px-3 text-xs font-medium text-[#a4a4a4]"
                >
                  Explore {city.name} <ArrowRight size={14} strokeWidth={2.5} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
