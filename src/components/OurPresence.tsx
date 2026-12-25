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

const contacts = [
  { icon: "/icons/clock.svg", text: "Mon - Fri: 9:30 AM - 6:30 PM" },
  { icon: "/icons/phone.svg", text: "+91 98800 83870" },
  { icon: "/icons/mail.svg", text: "info@investoxpert.com" },
];

const stats = [
  {
    icon: "/icons/stat-building.svg",
    iconSize: "w-[49px]",
    value: "8",
    label: "Experience Centres",
    note: "Across India’s key markets",
  },
  {
    icon: "/icons/stat-people.svg",
    iconSize: "w-[53px]",
    value: "200+",
    label: "Investment Advisors",
    note: "Certified real estate experts",
  },
  {
    icon: "/icons/value-commitment.svg",
    iconSize: "w-[42px] invert",
    value: "5,000+",
    label: "Client Meetings",
    note: "Successful consultations",
  },
  {
    icon: "/icons/pin.svg",
    iconSize: "w-[49px] invert xl:-ml-2",
    value: "",
    label: "Pan India Presence",
    note: "Strong footprint. Local expertise. National reach.",
  },
];

export default function OurPresence() {
  return (
    <section className="py-14 lg:py-[150px]">
      <Container>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:px-[13px]">
          <SectionHeading label="OUR PRESENCE" title="Across Cities. United by Expertise." />
          <p className="text-xs font-light leading-[18px] text-black/50 lg:w-[560px] xl:w-[645px]">
            Our growing presence across India allows us to deliver local market insights and
            personalized support wherever your real estate journey takes you.
          </p>
        </div>

        <div className="mt-[26px] flex snap-x gap-3 overflow-x-auto pb-7 sm:grid sm:grid-cols-2 sm:gap-y-7 sm:overflow-visible sm:pb-[22px] lg:grid-cols-4">
          {offices.map((office) => (
            <article
              key={office.city}
              className="w-[271px] shrink-0 snap-start overflow-hidden rounded-[10px] bg-white shadow-card sm:w-auto"
            >
              <div className="relative aspect-[271/159]">
                <Image
                  src={office.image}
                  alt={`${office.city} office location`}
                  fill
                  sizes="(min-width: 1024px) 271px, (min-width: 640px) 50vw, 271px"
                  className="object-cover"
                />
                <span className="absolute left-[9px] top-[9px] rounded-[5px] bg-primary px-[15px] py-2 font-label text-[11.5px] font-bold leading-[14px] text-white">
                  {office.badge}
                </span>
              </div>

              <div className="px-[9px] pb-[10px] pt-[9px]">
                <h3 className="text-[17.7px] font-medium text-body">{office.city}</h3>

                <div className="mt-3.5 text-[11px] leading-[15px] text-black/50 lg:text-[8.9px] lg:leading-[13px]">
                  <div className="min-h-[46px] lg:min-h-[41px]">
                    <p className="flex items-center gap-[15px]">
                      <Image src="/icons/pin.svg" alt="" width={12} height={12} />
                      <span className="max-w-[219px]">{office.address}</span>
                    </p>
                  </div>
                  <ul className="space-y-[15px]">
                    {contacts.map((contact) => (
                      <li key={contact.text} className="flex items-center gap-[15px]">
                        <Image src={contact.icon} alt="" width={12} height={12} />
                        {contact.text}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-[17px] flex gap-2 text-[10px] font-medium lg:text-[8.9px]">
                  <a
                    href="#contact"
                    className="flex h-8 flex-1 items-center justify-center gap-1 rounded-sm border border-[#dedede] text-black xl:w-[115px] xl:flex-none"
                  >
                    View On Maps
                    <Image src="/icons/pin.svg" alt="" width={12} height={12} />
                  </a>
                  <a
                    href="#contact"
                    className="flex h-8 flex-1 items-center justify-center rounded-sm bg-primary text-white xl:w-[125px] xl:flex-none"
                  >
                    Book Appointment
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <ul className="grid gap-6 rounded-2xl bg-linear-to-r from-[#1a0309] via-[#7f0f2a] to-[#190409] p-6 text-white sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:px-0 lg:pb-[31px] lg:pt-[23px] xl:grid-cols-[284px_271px_261px_304px]">
          {stats.map((stat) => (
            <li
              key={stat.label}
              className="flex items-center gap-5 lg:border-l lg:pl-4 lg:first:border-0 xl:gap-7 xl:pl-[27px] xl:first:pl-11"
            >
              <span className="flex w-[53px] shrink-0 justify-center xl:w-auto">
                <Image
                  src={stat.icon}
                  alt=""
                  width={49}
                  height={47}
                  className={`h-auto ${stat.iconSize}`}
                />
              </span>
              <div>
                {stat.value && <p className="text-[29.2px] leading-[44px]">{stat.value}</p>}
                <p className="text-[13.2px] leading-5">{stat.label}</p>
                <p className="text-[10.7px] leading-4">{stat.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
