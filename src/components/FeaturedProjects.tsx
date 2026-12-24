import { ArrowRight } from "lucide-react";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import Image from "next/image";

const filters = ["Newest", "Highest ROI", "Luxury", "Ready To Move", "Under construction"];

const projects = [
  {
    name: "Samsara Vilasa 2.0",
    location: "Sector 63, Gurgaon",
    price: "₹ 4.97 Cr*",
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
    price: "₹ 55 Lakhs*",
    type: "1 BHK residences",
    possession: "Dec 2026",
    score: "8.8",
    badge: "New Launch",
    image: "/images/projects/project-2.webp",
    logo: "/logos/project-cards/ace.png",
  },
  {
    name: "M3M Capital Gurgaon",
    location: "Sector 113, Gurugram",
    price: "₹ 2.93 Cr*",
    type: "2,4 BHK residences",
    possession: "Dec 2026",
    score: "8.6",
    badge: "Premium",
    image: "/images/projects/project-3.webp",
    logo: "/logos/project-cards/m3m.svg",
  },
  {
    name: "Emaar Urban Oasis",
    location: "Sector 71, Gurgaon",
    price: "₹ 4 Cr*",
    type: "3,4 BHK residences",
    possession: "Dec 2027",
    score: "8.5",
    badge: "High ROI",
    image: "/images/projects/project-4.webp",
    logo: "/logos/project-cards/m3m.svg",
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="py-14 lg:py-[100px]">
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            label="Feature Projects"
            title="Featured Project in Gurgaon"
            subtitle="Curated opportunities matching your search."
          />

          <div className="flex flex-wrap items-center gap-3 lg:pb-5">
            {filters.map((filter, index) => (
              <button
                key={filter}
                className={`h-[30px] rounded-[3px] border px-4 text-[11px] font-medium ${
                  index === 0
                    ? "border-primary bg-primary text-white"
                    : "border-line text-heading"
                }`}
              >
                {filter}
              </button>
            ))}
            <a
              href="#projects"
              className="ml-3 flex items-center gap-2 text-xs font-medium text-primary"
            >
              View All Projects <ArrowRight size={14} />
            </a>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-[25px] sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project, index) => (
            <article
              key={project.name}
              className="overflow-hidden rounded-[10px] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.12)]"
            >
              <div className="relative aspect-[2/1]">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  sizes="(min-width: 1024px) 256px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-2 rounded bg-white px-3 py-1 text-[9px] font-medium text-heading">
                  {project.badge}
                </span>
                <Image
                  src={project.logo}
                  alt=""
                  width={44}
                  height={22}
                  className="absolute bottom-0 left-4 h-[22px] w-auto rounded-t-sm bg-white p-0.5"
                />
              </div>

              <div className="p-4">
                <h3 className="font-medium text-heading">{project.name}</h3>
                <p className="mt-1 text-xs text-muted">{project.location}</p>
                <p className="mt-2 font-medium text-heading">
                  {project.price}{" "}
                  <span className="text-xs font-normal text-muted">Onwards</span>
                </p>
                <p className="mt-1 text-[10px] text-muted">{project.type}</p>
                <div className="mt-1 flex items-center justify-between">
                  <p className="text-[10px] text-muted">Possession: {project.possession}</p>
                  <span className="rounded-full border border-green-700 px-2 py-0.5 text-[7px] font-medium text-green-700">
                    Investment Score: {project.score}/10
                  </span>
                </div>
                <a
                  href="#projects"
                  className={`mt-3 flex h-8 items-center justify-between rounded-[3px] px-3 text-[11px] font-medium text-white ${
                    index === 0 ? "bg-primary" : "bg-[#9d9d9d]"
                  }`}
                >
                  View Details <ArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}