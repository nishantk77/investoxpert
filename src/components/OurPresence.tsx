import { Building2, Clock, Handshake, Mail, MapPin, Phone, Users } from "lucide-react";
import Image from "next/image";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";

const offices = [
  {
    city: "Noida HQ",
    badge: "Head Office",
    address: "3rd Floor, Riana Aurelia, Plot 93-94, Sector 136, Noida, Uttar Pradesh 201305",
    image: "/images/offices/noida.webp",
  },
  {
    city: "Gurgaon",
    badge: "Experience Centre",
    address: "912-915, 9th Floor, JMD Megapolis, Sohna Road, Sector 48, Gurugram, Haryana 122018",
    image: "/images/offices/gurgaon.webp",
  },
  {
    city: "Dubai",
    badge: "Experience Centre",
    address:
      "2107, Conrad Business Towers, Next to World Trade Center Metro Station, Sheikh Zayed Road, Dubai, UAE",
    image: "/images/offices/dubai.webp",
  },
  {
    city: "Mumbai (Thane West)",
    badge: "Experience Centre",
    address:
      "B-804, 8th Floor, B-Wing, Lodha Supremus, Kolshet Road, Thane (West), Mumbai, Maharashtra 400607",
    image: "/images/offices/mumbai.webp",
  },
  {
    city: "Pune",
    badge: "Head Office",
    address: "Floor 8, Office 810 & 811, Nyati Emporious, Baner, Pune, Maharashtra 411045",
    image: "/images/offices/pune.webp",
  },
  {
    city: "Bangalore",
    badge: "Head Office",
    address: "307, Joy Life, 1st & 2nd Floor, 3rd Block, HRBR Layout, Bengaluru, Karnataka 560043",
    image: "/images/offices/bangalore.webp",
  },
  {
    city: "Hyderabad",
    badge: "Head Office",
    address:
      "Manjeera Trinity Corporate, #206, JNTU-HITECH City Road, KPHB 3rd Phase, Kukatpally, Telangana 500072",
    image: "/images/offices/hyderabad.webp",
  },
  {
    city: "Kolkata",
    badge: "Head Office",
    address:
      "Mani Casadona, Unit No. 5WS2E, 5th Floor, Plot No. IIF/04, Action Area II-F, Newtown, Kolkata, West Bengal 700156",
    image: "/images/offices/kolkata.webp",
  },
];

const stats = [
  { icon: Building2, value: "8", label: "Experience Centres", note: "Across India’s key markets" },
  {
    icon: Users,
    value: "200+",
    label: "Investment Advisors",
    note: "Certified real estate experts",
  },
  { icon: Handshake, value: "5,000+", label: "Client Meetings", note: "Successful consultations" },
  {
    icon: MapPin,
    value: "",
    label: "Pan India Presence",
    note: "Strong footprint. Local expertise. National reach.",
  },
];

export default function OurPresence() {
  return (
    <section className="py-14 lg:py-[150px]">
      <Container>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading small label="OUR PRESENCE" title="Across Cities. United by Expertise." />
          <p className="text-xs font-light leading-[18px] text-body/70 lg:w-[660px]">
            Our growing presence across India allows us to deliver local market insights and
            personalized support wherever your real estate journey takes you.
          </p>
        </div>

        <div className="mt-6 flex snap-x gap-[11px] overflow-x-auto pb-7 sm:grid sm:grid-cols-2 sm:gap-y-7 sm:overflow-visible lg:grid-cols-4">
          {offices.map((office) => (
            <article
              key={office.city}
              className="w-[272px] shrink-0 snap-start overflow-hidden rounded-[10px] bg-white shadow-[0_6px_12px_rgba(0,0,0,0.2)] sm:w-auto"
            >
              <div className="relative aspect-[272/161]">
                <Image
                  src={office.image}
                  alt={`${office.city} office location`}
                  fill
                  sizes="(min-width: 1024px) 272px, (min-width: 640px) 50vw, 272px"
                  className="object-cover"
                />
                <span className="absolute left-2.5 top-2.5 rounded-[5px] bg-primary px-4 py-1.5 text-[11px] font-semibold text-white">
                  {office.badge}
                </span>
              </div>

              <div className="px-2.5 pb-2.5 pt-2">
                <h3 className="text-lg font-medium text-heading">{office.city}</h3>
                <ul className="mt-1.5 text-[11px] leading-[15px] text-body/70 lg:text-[9px] lg:leading-[13px]">
                  <li className="flex min-h-10 items-center gap-3">
                    <MapPin size={14} className="shrink-0 fill-heading text-white" />
                    {office.address}
                  </li>
                  <li className="flex h-7 items-center gap-3">
                    <Clock size={14} className="shrink-0 fill-heading text-white" />
                    Mon - Fri: 9:30 AM - 6:30 PM
                  </li>
                  <li className="flex h-7 items-center gap-3">
                    <Phone size={14} className="shrink-0 fill-heading text-white" />
                    +91 98800 83870
                  </li>
                  <li className="flex h-7 items-center gap-3">
                    <Mail size={14} className="shrink-0 text-heading" />
                    info@investoxpert.com
                  </li>
                </ul>
                <div className="mt-2 flex gap-2 text-[10px]">
                  <a
                    href="#contact"
                    className="flex h-8 flex-1 items-center justify-center gap-1 rounded-sm border border-line font-medium text-heading"
                  >
                    View On Maps <MapPin size={12} className="fill-heading text-white" />
                  </a>
                  <a
                    href="#contact"
                    className="flex h-8 flex-1 items-center justify-center rounded-sm bg-primary text-white"
                  >
                    Book Appointment
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <ul className="grid gap-6 rounded-2xl bg-linear-to-r from-[#1a0309] via-[#7f0f2a] to-[#190409] p-6 text-white sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:px-0">
          {stats.map((stat) => (
            <li
              key={stat.label}
              className="flex items-center gap-5 lg:border-l lg:border-white/70 lg:py-1 lg:pl-9 lg:first:border-0"
            >
              <stat.icon size={44} strokeWidth={1.5} className="shrink-0" />
              <div>
                {stat.value && <p className="text-3xl font-light">{stat.value}</p>}
                <p className="text-sm">{stat.label}</p>
                <p className="text-[11px] font-light">{stat.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
