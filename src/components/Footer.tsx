import Image from "next/image";

const quickLinks = [
  { label: "Home", href: "#" },
  { label: "Careers", href: "#" },
  { label: "About Us", href: "#" },
  { label: "Contact Us", href: "#contact" },
];

const resources = [
  { label: "Privacy Policy", href: "#" },
  { label: "Blog", href: "#" },
];

type LinkColumnProps = {
  title: string;
  links: { label: string; href: string }[];
};

function LinkColumn({ title, links }: LinkColumnProps) {
  return (
    <nav aria-label={title}>
      <h2 className="text-lg font-semibold">{title}</h2>
      <ul className="mt-3 space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <a href={link.href} className="hover:underline">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer() {
  return (
    <footer id="contact" className="bg-black text-white">
      <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-x-6 gap-y-10 px-5 py-16 lg:grid-cols-[386fr_380fr_291fr_223fr] lg:gap-0 lg:pb-[152px] lg:pt-[154px]">
        <div className="col-span-2 sm:col-span-1">
          <Image src="/logos/investoxpert-white.svg" alt="InvestoXpert" width={143} height={60} />
          <p className="mt-6 max-w-[350px] lg:mt-[33px] lg:pr-4">
            InvestoXpert is one of the fastest growing companies in real estate arena offering
            comprehensive real estate solutions to fulfill myriad requirements of customers.
          </p>
        </div>

        <address className="col-span-2 space-y-3 not-italic sm:col-span-1">
          <h2 className="text-lg font-semibold">Contact Us</h2>
          <p className="max-w-[320px] lg:pr-4">
            C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301 (U.P)
          </p>
          <p>
            CALL US:{" "}
            <a href="tel:+919880083870" className="hover:underline">
              9880083870
            </a>
          </p>
          <p>
            MAIL US:{" "}
            <a href="mailto:info@investoxpert.com" className="hover:underline">
              info@investoxpert.com
            </a>
          </p>
        </address>

        <LinkColumn title="Quick Links" links={quickLinks} />
        <LinkColumn title="Resources" links={resources} />
      </div>
    </footer>
  );
}
