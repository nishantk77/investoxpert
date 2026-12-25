import Image from "next/image";
import Container from "@/components/Container";

const developers = [
  { name: "Palm Olympia", src: "/logos/developers/palm-olympia.svg", width: 88, height: 45 },
  { name: "M3M", src: "/logos/developers/m3m.svg", width: 67, height: 33 },
  { name: "Lodha", src: "/logos/developers/lodha.svg", width: 92, height: 15 },
  { name: "DLF", src: "/logos/developers/dlf.svg", width: 84, height: 30 },
  { name: "Sobha", src: "/logos/developers/sobha.svg", width: 91, height: 33 },
  { name: "Omaxe", src: "/logos/developers/omaxe.svg", width: 106, height: 31 },
  { name: "Emaar", src: "/logos/developers/emaar.svg", width: 64, height: 25 },
];

export default function TrustedDevelopers() {
  return (
    <section className="flex items-center bg-soft py-9 lg:h-[120px] lg:py-0">
      <Container className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 lg:flex-nowrap lg:justify-between lg:gap-3">
        <p className="w-full border-heading py-0.5 text-center font-label text-xs font-semibold uppercase leading-[18px] text-heading lg:w-auto lg:shrink-0 lg:border-r lg:pr-6 lg:text-left xl:pr-[42px]">
          Our trusted <br className="hidden lg:block" /> developers
        </p>

        {developers.map((dev) => (
          <Image
            key={dev.name}
            src={dev.src}
            alt={dev.name}
            width={dev.width}
            height={dev.height}
          />
        ))}

        <a
          href="#projects"
          className="flex h-[41px] shrink-0 items-center rounded-md border border-heading px-3.5 font-label text-xs font-medium text-heading"
        >
          &amp; 50+ More
        </a>
      </Container>
    </section>
  );
}
