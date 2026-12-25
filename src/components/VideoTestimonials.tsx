import { Play } from "lucide-react";
import Image from "next/image";
import Container from "@/components/Container";

const stories = [
  {
    name: "Vikram Mehta",
    city: "Mumbai",
    image: "/images/testimonials/thumb-vikram-mehta.webp",
  },
  {
    name: "Rahul Sharma",
    city: "Gurugram",
    image: "/images/testimonials/thumb-rahul-sharma.webp",
  },
  {
    name: "Rajeev Mehta",
    city: "Pune",
    image: "/images/testimonials/thumb-rajeev-mehta.webp",
  },
];

function PlayCircle({ className }: { className: string }) {
  return (
    <span
      className={`flex items-center justify-center rounded-full border border-white/50 bg-white/30 ${className}`}
    >
      <Play className="size-2/5 fill-white" />
    </span>
  );
}

export default function VideoTestimonials() {
  return (
    <section className="bg-[#0a1310] py-14 text-white lg:py-[124px]">
      <Container className="flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-6 xl:gap-[34px]">
        <div className="tracking-[-0.01em] lg:w-[201px] lg:shrink-0 lg:pt-0.5 xl:mr-[41px]">
          <p className="text-[17.9px]">VIDEO TESTIMONIALS</p>
          <h2 className="text-[31.9px] leading-[45px] tracking-[-0.01em]">
            Their Stories <br className="hidden lg:block" /> Say It Best
          </h2>
          <p className="mt-[22px] text-sm font-medium leading-[21px]">
            Hear from the families and investors who trusted us with one of life&rsquo;s most
            important decisions.
          </p>
          <button className="mt-6 flex items-center gap-[15px] font-medium">
            <PlayCircle className="size-[42px] opacity-60" /> Watch All Stories
          </button>
        </div>

        <div className="lg:w-[528px]">
          <figure className="overflow-hidden rounded-lg border border-white/50">
            <div className="relative aspect-[528/252]">
              <Image
                src="/images/testimonials/main-rahul-nisha.webp"
                alt="Rahul and Nisha Malhotra with their child"
                fill
                sizes="(min-width: 1024px) 528px, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/50" />
              <PlayCircle className="absolute inset-0 m-auto size-[69px]" />
            </div>
            <blockquote className="px-5 pt-2.5 text-xs font-medium leading-[18px] tracking-[-0.01em] lg:px-[34px]">
              &ldquo;Buying a home seemed difficult at first, but the InvestoXpert team made
              everything easy to understand. They guided us at every step and helped us make the
              right decision without any pressure.&rdquo;
            </blockquote>
            <figcaption className="px-5 pb-[18px] pt-[11px] text-xs leading-3 tracking-[-0.01em] lg:px-[34px]">
              <span className="block font-bold">— Rahul &amp; Nisha Malhotra,</span>
              <span className="italic">Homebuyers, Noida</span>
            </figcaption>
          </figure>
          <div className="mt-2 flex justify-center gap-3">
            {[1, 2, 3, 4].map((dot) => (
              <span key={dot} className="size-2 rounded-full bg-white/90" />
            ))}
          </div>
        </div>

        <ul className="flex flex-col gap-[15px] lg:w-[282px]">
          {stories.map((story) => (
            <li
              key={story.name}
              className="flex items-center gap-[13px] overflow-hidden rounded border border-white/20"
            >
              <div className="relative h-24 w-[98px] shrink-0">
                <Image
                  src={story.image}
                  alt={story.name}
                  fill
                  sizes="98px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/60" />
                <PlayCircle className="absolute bottom-1 right-0.5 size-8" />
              </div>
              <div className="tracking-[-0.01em]">
                <h3 className="text-sm font-bold leading-[21px]">{story.name}</h3>
                <p className="text-[10.6px] leading-[25px]">
                  InvestoXpert in <span className="text-primary">{story.city}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
