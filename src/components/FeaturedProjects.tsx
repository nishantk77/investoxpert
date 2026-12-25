import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

const filters = ["Newest", "Highest ROI", "Luxury", "Ready To Move", "Under construction"];

const projects = [
  {
    name: "Samsara Vilasa 2.0",
    location: "Sector 63, Gurgaon",
    price: "4.97 Cr*",
    type: "3,4 BHK",
    possession: "Dec 2027",
    score: "9.2",
    badge: "Luxury",
    image: "/images/projects/project-1.webp",
    logo: "/logos/project-cards/adani.png",
  },
  {
    name: "Ace The Nest Noida",
    location: "Sector 22A, Greater Noida",
    price: "55 Lakhs*",
    type: "1 BHK residences",
    possession: "Dec 2026",
    score: "9.5",
    badge: "New Launch",
    image: "/images/projects/project-2.webp",
    logo: "/logos/project-cards/ace-nest.png",
  },
  {
    name: "M3M Capital Gurgaon",
    location: "Sector 113, Gurugram",
    price: "2.93 Cr*",
    type: "2,4 BHK residences",
    possession: "Dec 2026",
    score: "9.8",
    badge: "Premium",
    image: "/images/projects/project-3.webp",
    logo: "/logos/project-cards/m3m.svg",
  },
  {
    name: "Emaar Urban Oasis",
    location: "Sector 71, Gurgaon",
    price: "4 Cr*",
    type: "3,4 BHK residences",
    possession: "Dec 2027",
    score: "9.5",
    badge: "High ROI",
    image: "/images/projects/project-4.webp",
    logo: "/logos/project-cards/m3m.svg",
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-14 lg:py-[100px]">
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <SectionHeading
              label="Feature Projects"
              title={
                <>
                  Featured Project in Gurgaon
                  <span className="ml-2 inline-block border-x-[9px] border-t-[12px] border-x-transparent border-t-primary" />
                </>
              }
              labelStyle="text-[15.4px]"
              titleStyle="text-xl leading-[1.5] sm:text-[24.4px]"
            />
            <p className="mt-[3px] font-label text-[11.5px] font-medium leading-[14px] text-muted">
              Curated opportunities matching your search.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 whitespace-nowrap lg:flex-nowrap lg:gap-2 xl:gap-[21px]">
            {filters.map((filter, index) => (
              <button
                key={filter}
                className={`h-[31px] rounded-[3px] border px-[15px] font-label text-[11px] font-medium lg:text-[9.1px] ${
                  index === 0 ? "border-primary bg-primary text-white" : "border-line text-heading"
                }`}
              >
                {filter}
              </button>
            ))}
            <a
              href="#projects"
              className="flex items-center gap-[15px] text-[12.2px] font-medium text-primary"
            >
              View All Projects <ArrowRight size={14} strokeWidth={2.5} />
            </a>
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-[25px] sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className="overflow-hidden rounded-[10px] bg-white shadow-card"
            >
              <div className="relative aspect-[261/126]">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="(min-width: 1024px) 262px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-b from-black/60 to-transparent to-36%" />
                <span className="absolute left-4 top-2 rounded-[5px] bg-white px-3 py-1.5 font-label text-[9.1px] font-medium leading-[11px] text-[#4d402d]">
                  {project.badge}
                </span>
                <Image
                  src={project.logo}
                  alt=""
                  width={47}
                  height={23}
                  className="absolute bottom-0 left-4 rounded-t"
                />
              </div>

              <div className="px-4 pb-[11px] pt-[7px] font-label font-medium text-[#a0a1a1]">
                <h3 className="font-sans text-base text-body">{project.name}</h3>
                <p className="mt-[7px] font-sans text-xs leading-[18px]">{project.location}</p>
                <p className="mt-1.5 text-base leading-[19px] text-body">
                  <span className="font-sans">₹</span> {project.price}{" "}
                  <span className="text-xs leading-none text-[#a0a1a1]">Onwards</span>
                </p>
                <p className="mt-2 text-[10px] leading-3">{project.type}</p>
                <div className="mt-[7px] flex items-center justify-between whitespace-nowrap text-[10px] leading-4">
                  <p>Possession: {project.possession}</p>
                  <span
                    className={`rounded-full px-[11px] font-sans text-[8px] text-[#198838] lg:px-1.5 lg:text-[6px] xl:px-[11px] ${
                      index === 1 ? "bg-[#f3f3df]" : "ring-1 ring-inset ring-[#198838]"
                    }`}
                  >
                    Increment Score : {project.score}/10
                  </span>
                </div>
                <a
                  href="#projects"
                  className={`mt-[7px] flex h-[31px] items-center justify-between rounded-sm px-3.5 font-sans text-[10.2px] text-white ${
                    index === 0 ? "bg-primary" : "bg-[#9c9c9c]"
                  }`}
                >
                  View Details <ArrowRight size={14} strokeWidth={2.5} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
